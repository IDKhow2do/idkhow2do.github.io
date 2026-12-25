#!/usr/bin/env python3
"""
[INPUT]: 依赖 ego-browser（ego lite 登录态）读 X 收藏页，Pillow 压缩封面，Worker PUT 上传 R2（无口令时退回 npx wrangler）
[OUTPUT]: 提供 CLI：collect / covers / publish / all / ratings，增量写 topic-portal/data/x_feed.json 与 x-bookmarks 页内联数据（含收藏日 savedAt），拉五星打分到本机缓存；导出 compress / put_cover / upload_token / BUCKET / COVER_ORIGIN 等给 relay.py
[POS]: 在 tools/x-feed 中是 X 收藏的入口；relay.py 复用这里的 compress 与常量；worker/ 负责对外出封面，页面经 coverUrl 引用
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md

用法（仓库根目录）：
  python3 tools/x-feed/sync.py all            # 增量采集 → 封面 → 写入页面
  python3 tools/x-feed/sync.py collect --max 400 --stop-after-known 8
  python3 tools/x-feed/sync.py covers
  python3 tools/x-feed/sync.py publish
  python3 tools/x-feed/sync.py ratings        # 拉五星打分到 ~/.cache/x-feed/ratings.json（推荐引擎输入）
"""
from __future__ import annotations

import argparse
import datetime as dt
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import threading
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

# ============================================================
# 常量与路径
# ============================================================
ROOT = Path(__file__).resolve().parents[2]
PAGE = ROOT / "topic-portal/x-bookmarks/index.html"
LEDGER = ROOT / "topic-portal/data/x_feed.json"
LEGACY = ROOT / "topic-portal/data/bookmarks.json"
CACHE = Path.home() / ".cache/x-feed"

COVER_ORIGIN = "https://topic-portal-covers.a1486266477.workers.dev"
RATING_TOKEN_FILE = Path.home() / ".config/x-feed/rating-token"  # 打分口令只在本机，不进仓库
RATINGS_CACHE = CACHE / "ratings.json"  # 私人打分不写进公开仓库
BUCKET = "topic-portal-covers"
COVER_MAX = (960, 1600)  # 只缩不放：卡片宽 960 足够视网膜屏，长图高度封顶
COVER_QUALITY = 75
UPLOAD_WORKERS = 4
SPACE_NAME = "x bookmarks sync"
BOOKMARKS_URL = "https://x.com/i/bookmarks"  # 现会跳到 /i/history 的 Bookmarks 标签
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko)"
UPLOAD_TOKEN_FILE = Path.home() / ".config/x-feed/upload-token"  # 本机副本，600 权限；CI 用环境变量 COVER_UPLOAD_TOKEN
OWN_MARK = "收藏原文摘录"  # 本工具写入的卡片标记；人工整理后改掉 evidence 即脱离同步
PUBLISHED_RE = re.compile(r'(<script type="application/json" id="published-collection">)(.*?)(</script>)', re.S)
STATUS_RE = re.compile(r"/status/(\d+)")


def now_iso() -> str:
    return dt.datetime.now(dt.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def log(msg: str) -> None:
    print(f"[x-feed] {msg}", flush=True)


# ============================================================
# 台账读写
# ============================================================
def load_ledger() -> dict:
    if LEDGER.exists():
        return json.loads(LEDGER.read_text())
    return {"version": 1, "source": "x-bookmarks", "updated_at": None, "items": []}


def save_ledger(ledger: dict) -> None:
    ledger["updated_at"] = now_iso()
    LEDGER.write_text(json.dumps(ledger, ensure_ascii=False, indent=2) + "\n")


def read_published() -> tuple[str, dict]:
    html = PAGE.read_text()
    m = PUBLISHED_RE.search(html)
    if not m:
        sys.exit("x-bookmarks 页里找不到 published-collection")
    return html, json.loads(m.group(2))


def known_post_ids(ledger: dict) -> set[str]:
    """已有内容：本台账 + 页面已发布 + 旧 bookmarks.json，增量采集遇到它们就停。"""
    ids = {it["post_id"] for it in ledger["items"]}
    _, published = read_published()
    ids |= {m.group(1) for it in published["items"] if (m := STATUS_RE.search(it.get("url", "")))}
    if LEGACY.exists():
        ids |= {str(b["post_id"]) for b in json.loads(LEGACY.read_text()) if b.get("post_id")}
    return ids


# ============================================================
# collect：在 ego lite 里滚动收藏页
# ============================================================
COLLECT_JS = r"""
const fs = await import("node:fs/promises");
const CFG = __CFG__;
const entry = (await listTaskSpaces()).find((s) => s.name === CFG.space);
const task = !entry ? await createTaskSpace(CFG.space)
  : entry.ownership === "user" ? await claimTaskSpace(CFG.space)
  : entry.ownership === "agentDelegatedToUser" ? await takeOverTaskSpace(CFG.space)
  : await useTaskSpace(CFG.space);
const page = task.page("p1");
// X 的子资源加载慢时 goto 会超时，但 DOM 已可读；是否可采集以帖子出现为准
await page.goto(CFG.url).catch((e) => { if (!String(e).includes("PageNavigationTimeoutError")) throw e; });
await page.waitForSelector("article", { timeout: 30000 });
// 首屏媒体是懒加载的，等首批图片出现再取，避免封面丢失
await page.waitForFunction(() => document.querySelector('article img[src*="pbs.twimg.com/media"], article video, article [data-testid="videoPlayer"]'), undefined, { timeout: 6000 }).catch(() => {});

const extract = () => [...document.querySelectorAll("article")].map((a) => {
  const timeA = a.querySelector('a[href*="/status/"] time')?.closest("a");
  const m = (timeA?.getAttribute("href") || "").match(/^\/([^/]+)\/status\/(\d+)/);
  if (!m) return null;
  const media = [...a.querySelectorAll('img[src*="pbs.twimg.com/"], video[poster]')]
    .map((e) => e.getAttribute("src") || e.getAttribute("poster"))
    .filter((u) => u && /pbs\.twimg\.com\/(media|amplify_video_thumb|ext_tw_video_thumb|tweet_video_thumb)\//.test(u));
  const cardA = a.querySelector('[data-testid="card.wrapper"] a[href]');
  return {
    post_id: m[2], author_handle: m[1],
    author_name: a.querySelector('[data-testid="User-Name"] span')?.textContent || "",
    posted_at: timeA.querySelector("time")?.getAttribute("datetime") || null,
    text: a.querySelector('[data-testid="tweetText"]')?.innerText || "",
    text_truncated: !!a.querySelector('[data-testid="tweet-text-show-more-link"]'),
    media: [...new Set(media)],
    has_video: !!a.querySelector('video, [data-testid="videoPlayer"]'),
    card_url: cardA?.getAttribute("href") || null,
    card_image: a.querySelector('[data-testid="card.wrapper"] img')?.getAttribute("src") || null,
  };
}).filter(Boolean);

const known = new Set(CFG.known);
const seen = new Map();
let knownRun = 0, stale = 0, stop = "end";
outer: for (let i = 0; i < CFG.maxScrolls; i++) {
  const before = seen.size;
  for (const r of await page.evaluate(extract)) {
    const prev = seen.get(r.post_id);
    if (prev) {  // 滚动中再次看到：补上后加载出来的媒体和正文
      prev.media = [...new Set([...prev.media, ...r.media])];
      prev.has_video ||= r.has_video;
      prev.card_image ||= r.card_image; prev.card_url ||= r.card_url;
      if (r.text.length > prev.text.length) prev.text = r.text;
      continue;
    }
    seen.set(r.post_id, { ...r, rank: seen.size });
    knownRun = known.has(r.post_id) ? knownRun + 1 : 0;
    if (knownRun >= CFG.stopAfterKnown) { stop = "known"; break outer; }
    if (seen.size >= CFG.max) { stop = "max"; break outer; }
  }
  stale = seen.size === before ? stale + 1 : 0;
  if (stale >= 4) break;
  const h = await page.evaluate(() => { window.scrollBy(0, window.innerHeight * 0.9); return document.body.scrollHeight; });
  await page.waitForFunction((h) => document.body.scrollHeight > h, h, { timeout: 2500 }).catch(() => {});
}
await fs.writeFile(CFG.out, JSON.stringify({ stop, rows: [...seen.values()] }));
console.log(`collected ${seen.size}, stop=${stop}`);
"""

FINISH_JS = r"""
const task = await useTaskSpace(__NAME__);
await task.finish({ keep: [] });
"""


def run_ego(js: str, timeout: int) -> None:
    res = subprocess.run(["ego-browser", "nodejs"], input=js, text=True, capture_output=True, timeout=timeout)
    out = (res.stdout + res.stderr).strip()
    if out:
        log(out.splitlines()[-2] if len(out.splitlines()) > 1 else out)
    if res.returncode != 0:
        sys.exit(f"ego-browser 失败：\n{out[-2000:]}")


RICH_FIELDS = ("media", "has_video", "card_url", "card_image", "text", "text_truncated", "author_name", "posted_at")


def collect(max_items: int, stop_after_known: int, refresh: bool = False) -> None:
    ledger = load_ledger()
    known = known_post_ids(ledger)
    if refresh:  # 重扫：本台账条目不触发停止，只靠页面与旧台账判断边界
        known -= {it["post_id"] for it in ledger["items"]}
    CACHE.mkdir(parents=True, exist_ok=True)
    out = CACHE / "last_collect.json"
    cfg = {"space": SPACE_NAME, "url": BOOKMARKS_URL, "known": sorted(known), "max": max_items,
           "stopAfterKnown": stop_after_known, "maxScrolls": max_items, "out": str(out)}
    log(f"已知 {len(known)} 条，开始滚动（上限 {max_items}，连续 {stop_after_known} 条已知即停）")
    started = dt.datetime.now()
    try:
        run_ego(COLLECT_JS.replace("__CFG__", json.dumps(cfg)), timeout=1800)
    finally:
        run_ego(FINISH_JS.replace("__NAME__", json.dumps(SPACE_NAME)), timeout=60)
    result = json.loads(out.read_text())
    rows = result["rows"]

    by_id = {it["post_id"]: it for it in ledger["items"]}
    stamp, added = now_iso(), 0
    # X 不给收藏时间：收藏一定发生在上次同步之后、本次发现之前。首轮回填没有下界，不标收藏日
    prev_run = ledger.get("last_run_at")
    for r in rows:
        if r["post_id"] in known and r["post_id"] not in by_id:
            continue  # 页面或旧台账已有，不重复收
        cur = by_id.get(r["post_id"])
        if cur:  # 刷新同步字段；新抓到的媒体更全时补上，不动人工整理过的内容
            cur.update(last_seen_at=stamp, rank=r["rank"])
            if len(r["media"]) > len(cur.get("media", [])) or len(r["text"]) > len(cur.get("text", "")):
                cur.update({k: r[k] for k in RICH_FIELDS})
                if cur.get("cover_none") and (r["media"] or r["card_image"]):
                    cur["cover_none"] = False
            continue
        item = {**r, "url": f"https://x.com/{r['author_handle']}/status/{r['post_id']}",
                "first_seen_at": stamp, "last_seen_at": stamp, "cover_key": None, "cover_source": None}
        if prev_run:
            item["saved_after"] = prev_run
        ledger["items"].append(item)
        by_id[r["post_id"]] = item
        added += 1
    ledger["items"].sort(key=lambda it: (it.get("rank", 1e9), it["post_id"]))
    ledger["last_run_at"] = stamp
    save_ledger(ledger)
    secs = (dt.datetime.now() - started).total_seconds()
    log(f"滚到 {len(rows)} 条，停止原因 {result['stop']}；新增 {added} 条；耗时 {secs:.0f}s")


# ============================================================
# covers：挑图 → 压缩 webp → 传 R2
# ============================================================
def pick_cover(it: dict) -> str | None:
    for u in it.get("media", []):
        if "pbs.twimg.com/media/" in u:  # 换成大图
            return re.sub(r"name=[^&]+", "name=large", u) if "name=" in u else u + ("&" if "?" in u else "?") + "name=large"
        return u  # 视频缩略图本身就是原尺寸
    return it.get("card_image")


def compress(raw: bytes) -> bytes:
    from PIL import Image  # 延迟导入：collect/publish 不需要 Pillow

    im = Image.open(io.BytesIO(raw))
    if im.mode in ("RGBA", "LA", "P"):  # 透明底垫白，避免转 RGB 后变黑
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, "white")
        bg.paste(im, mask=im.getchannel("A"))
        im = bg
    im = im.convert("RGB")
    im.thumbnail(COVER_MAX, Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "WEBP", quality=COVER_QUALITY, method=6)
    return buf.getvalue()


def upload_token() -> str | None:
    token = os.environ.get("COVER_UPLOAD_TOKEN", "").strip()
    if not token and UPLOAD_TOKEN_FILE.exists():
        token = UPLOAD_TOKEN_FILE.read_text().strip()
    return token or None


def put_cover(key: str, data: bytes, token: str) -> str | None:
    """经 Worker PUT 上传一张 webp；成功返回 None，失败返回原因。"""
    req = urllib.request.Request(f"{COVER_ORIGIN}/{key}", data=data, method="PUT", headers={
        "Authorization": f"Bearer {token}", "Content-Type": "image/webp", "User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=60) as res:
            return None if res.status == 201 else f"HTTP {res.status}"
    except Exception as e:
        return f"{type(e).__name__}: {str(e)[:120]}"


# 多个 npx wrangler 同时跑会争抢 npx 缓存目录（rename 冲突），退回 wrangler 时一次只跑一个
_WRANGLER_LOCK = threading.Lock()


def upload(key: str, data: bytes) -> None:
    token = upload_token()
    if token:
        err = put_cover(key, data, token)
        if err:
            raise RuntimeError(err)
        return
    with _WRANGLER_LOCK, tempfile.NamedTemporaryFile(suffix=".webp") as f:
        f.write(data)
        f.flush()
        res = subprocess.run(
            ["npx", "--yes", "wrangler@latest", "r2", "object", "put", f"{BUCKET}/{key}",
             "--file", f.name, "--content-type", "image/webp", "--remote"],
            capture_output=True, text=True, timeout=180, cwd=tempfile.gettempdir())
        if res.returncode != 0:
            raise RuntimeError(res.stderr[-500:] or res.stdout[-500:])


def process_cover(it: dict) -> tuple[str, str | None, str]:
    src = pick_cover(it)
    if not src:
        return it["post_id"], None, "无图"
    try:
        req = urllib.request.Request(src, headers={"User-Agent": UA})
        raw = urllib.request.urlopen(req, timeout=30).read()
        data = compress(raw)
        key = f"covers/x/{it['post_id']}.webp"
        upload(key, data)
        it["cover_source"] = src
        return it["post_id"], key, f"{len(raw) // 1024}KB→{len(data) // 1024}KB"
    except Exception as e:  # 单条失败不拖垮整批，下次重跑会补
        return it["post_id"], None, f"失败：{str(e)[:120]}"


def covers() -> None:
    ledger = load_ledger()
    todo = [it for it in ledger["items"] if not it.get("cover_key") and not it.get("cover_none")]
    log(f"待处理封面 {len(todo)} 条")
    by_id = {it["post_id"]: it for it in ledger["items"]}
    ok = none = fail = 0
    with ThreadPoolExecutor(UPLOAD_WORKERS) as pool:
        for pid, key, note in pool.map(process_cover, todo):
            if key:
                by_id[pid]["cover_key"] = key
                ok += 1
            elif note == "无图":
                by_id[pid]["cover_none"] = True
                none += 1
            else:
                fail += 1
                log(f"{pid} {note}")
    save_ledger(ledger)
    log(f"封面完成：上传 {ok}，无图 {none}，失败 {fail}")


# ============================================================
# publish：把台账新条目写进 x-bookmarks 页内联数据
# ============================================================
def to_card(it: dict) -> dict:
    text = re.sub(r"https?://\S+", "", it.get("text") or "")
    text = re.sub(r"\n?(@\w{1,15})\n\s*", r" \1 ", text).strip()  # X 的 innerText 会把 @提及 拆成单独一行
    lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
    kind = "视频" if it.get("has_video") else ("图片" if it.get("media") else "")
    title = lines[0] if lines else f"@{it['author_handle']} 的{kind}帖子"
    rest = lines[1:]
    while len(title) < 16 and rest:  # 首行太短（如“Wow”）时接上下一行
        title += " " + rest.pop(0)
    title = re.sub(r"\s+", " ", title).strip()[:120]
    summary = re.sub(r"\s+", " ", " ".join(rest)).strip()[:280]
    card = {
        "url": it["url"], "title": title, "date": (it.get("posted_at") or "")[:10],
        "category": "待读", "author": f"@{it['author_handle']}", "score": None,
        "summary": summary, "evidence": OWN_MARK + "，待整理" + ("（正文被截断）" if it.get("text_truncated") else ""),
    }
    if it.get("saved_after"):  # 收藏日 = 本次发现日（上海时区），误差不超过一个同步间隔
        seen = dt.datetime.fromisoformat(it["first_seen_at"].replace("Z", "+00:00"))
        card["savedAt"] = (seen + dt.timedelta(hours=8)).strftime("%Y-%m-%d")
    if it.get("cover_key"):
        card.update(coverUrl=f"{COVER_ORIGIN}/{it['cover_key']}", coverAlt=f"@{it['author_handle']} 帖子配图",
                    coverSource=it["url"])
    return card


def publish() -> None:
    ledger = load_ledger()
    html, published = read_published()
    pos = {m.group(1): i for i, it in enumerate(published["items"]) if (m := STATUS_RE.search(it.get("url", "")))}
    mine = {it["post_id"] for it in ledger["items"]}
    added = updated = 0
    for it in ledger["items"]:
        card = to_card(it)
        if it["post_id"] in pos:
            i = pos[it["post_id"]]
            old = published["items"][i]
            if old.get("evidence", "").startswith(OWN_MARK) and old != card:  # 只重建本工具写的卡片
                published["items"][i] = card
                updated += 1
            continue
        published["items"].append(card)
        added += 1
    body = json.dumps(published, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    m = PUBLISHED_RE.search(html)
    PAGE.write_text(html[: m.start(2)] + body + html[m.end(2):])
    log(f"页面写入：新增 {added}，更新 {updated}，台账 {len(mine)} 条，页面共 {len(published['items'])} 条")


# ============================================================
# 打分：从 Worker（D1）拉全部五星打分，供推荐引擎读取
# ============================================================
def ratings() -> None:
    if not RATING_TOKEN_FILE.exists():
        sys.exit(f"缺少打分口令：{RATING_TOKEN_FILE}")
    token = RATING_TOKEN_FILE.read_text().strip()
    req = urllib.request.Request(f"{COVER_ORIGIN}/ratings", headers={"User-Agent": UA, "Authorization": f"Bearer {token}"})
    with urllib.request.urlopen(req, timeout=30) as res:
        items = json.load(res)["items"]
    CACHE.mkdir(parents=True, exist_ok=True)
    RATINGS_CACHE.write_text(json.dumps({"fetched_at": now_iso(), "items": items}, ensure_ascii=False, indent=2))
    dist = {n: sum(1 for i in items if i["stars"] == n) for n in range(5, 0, -1)}
    log(f"打分 {len(items)} 条 → {RATINGS_CACHE}；分布 " + " ".join(f"{n}★{c}" for n, c in dist.items()))


# CLI
# ============================================================
def main() -> None:
    ap = argparse.ArgumentParser(description="X 收藏增量同步到 topic-portal")
    sub = ap.add_subparsers(dest="cmd", required=True)
    for name in ("collect", "all"):
        p = sub.add_parser(name)
        p.add_argument("--max", type=int, default=400, help="单次最多滚到多少条")
        p.add_argument("--stop-after-known", type=int, default=8, help="连续遇到多少条已有内容就停")
        p.add_argument("--refresh", action="store_true", help="重扫台账已有条目，补抓漏掉的媒体")
    sub.add_parser("covers")
    sub.add_parser("publish")
    sub.add_parser("ratings")
    a = ap.parse_args()
    if a.cmd == "ratings":
        return ratings()
    if a.cmd in ("collect", "all"):
        collect(a.max, a.stop_after_known, a.refresh)
    if a.cmd in ("covers", "all"):
        covers()
    if a.cmd in ("publish", "all"):
        publish()


if __name__ == "__main__":
    main()
