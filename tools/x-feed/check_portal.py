#!/usr/bin/env python3
"""
[INPUT]: 依赖 topic-portal/data/*.json、x-bookmarks/index.html、inbox/ 的当前内容；Pillow（可选，量 inbox 图尺寸）
[OUTPUT]: CLI `check_portal.py`：违反 AGENTS.md / COVERS.md 的硬规则时退出码 1，软问题只警告。硬规则含跨文件去重、归档字段、Fable 5.2 冻结、shell 变量花括号
[POS]: 在 tools/x-feed 中负责门户写入门禁：所有写入方推送前跑一遍，GitHub Action 也跑同一个
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
"""
from __future__ import annotations

import base64
import hashlib
import json
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit

ROOT = Path(__file__).resolve().parents[2]
PORTAL = ROOT / "topic-portal"
TOPIC_CATEGORIES = {"AI", "半导体", "科技产品", "社会生活", "其他"}
INBOX_MAX_BYTES = 400 * 1024
INBOX_MAX_EDGE = 1600
DAY = re.compile(r"^\d{4}-\d{2}-\d{2}$")
# 跟踪参数不影响内容，去重时去掉
# 聚合站只当线索，条目链接必须写原始出处（AGENTS.md 第 3 节）
AGGREGATORS = ("xfeed.ai", "xbangdan.com")
TRACKING = re.compile(r"^(utm_\w+|ref|ref_src|s|t|spm|from|share_\w+|si|fbclid|gclid)$", re.I)

errors: list[str] = []
warnings: list[str] = []
# 只拦新增或改过的条目；历史条目的旧问题不阻塞推送。CI 里用 PORTAL_CHECK_BASE 指定 PR 基线或推送前的提交
BASE_REF = __import__("os").environ.get("PORTAL_CHECK_BASE") or "origin/master"


def base_items(rel: str, key: str) -> set[str] | None:
    """基线版本里的条目（序列化后比较），取不到基线时返回空集＝全量检查。"""
    res = subprocess.run(["git", "show", f"{BASE_REF}:topic-portal/{rel}"], cwd=ROOT, capture_output=True, text=True)
    if res.returncode != 0:  # 取不到基线（如首次推送）：不做逐条检查，只做整体检查
        warnings.append(f"取不到基线 {BASE_REF}，跳过 {rel} 的逐条检查")
        return None
    try:
        data = json.loads(res.stdout)
    except ValueError:
        return set()
    return {json.dumps(x, sort_keys=True, ensure_ascii=False) for x in data.get(key, [])}


def changed(items: list, rel: str, key: str):
    old = base_items(rel, key)
    if old is None:
        return
    for i, x in enumerate(items):
        if json.dumps(x, sort_keys=True, ensure_ascii=False) not in old:
            yield i, x


def iso(value) -> datetime | None:
    if not isinstance(value, str):
        return None
    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None


def canon(url) -> str:
    """去重键：X 帖子归一为 x:<id>；其余去协议、www、末尾斜杠、跟踪参数和 #hash。"""
    if not isinstance(url, str) or not url.strip():
        return ""
    u = urlsplit(url.strip())
    host = u.netloc.lower().removeprefix("www.")
    if host in {"x.com", "twitter.com", "mobile.twitter.com"}:
        m = re.match(r"^/(?:[^/]+|i/web)/status/(\d+)", u.path)
        if m:
            return "x:" + m.group(1)
    query = urlencode([(k, v) for k, v in parse_qsl(u.query) if not TRACKING.match(k)])
    return f"{host}{u.path.rstrip('/')}" + (f"?{query}" if query else "")


def check_archive(where: str, it: dict) -> None:
    """归档只标记不删除：archived 为真时必须写归档时间和原因。"""
    if not it.get("archived"):
        return
    if not iso(it.get("archivedAt")):
        errors.append(f"{where}: archived 为真时要写 archivedAt（ISO 时间）")
    if not str(it.get("archiveReason", "")).strip():
        errors.append(f"{where}: archived 为真时要写 archiveReason（一句话说明为什么过时）")


def load(rel: str):
    try:
        return json.loads((PORTAL / rel).read_text())
    except Exception as e:  # 解析失败是硬错误，后面的检查跳过这个文件
        errors.append(f"{rel}: JSON 解析失败 {e}")
        return None


# ============================================================
# 选题与视觉条目
# ============================================================
def check_topics(rel: str, key: str, strict_category: bool, need_image: bool = False) -> None:
    data = load(rel)
    if data is None:
        return
    items = data[key]
    # 基线里已有的链接：用来区分「新条目」和「改了的旧条目」
    old_urls = {canon(json.loads(x).get("record", json.loads(x)).get("url")) for x in (base_items(rel, key) or ())}
    latest = max((t for x in items if (t := iso(x.get("record", x).get("collectedAt")))), default=None)
    for i, raw in changed(items, rel, key):
        it = raw.get("record", raw)
        where = f"{rel}[{i}] {str(it.get('title', ''))[:24]}"
        for field in ("url", "title", "category", "collectedAt"):
            if not it.get(field):
                errors.append(f"{where}: 缺 {field}")
        if strict_category and it.get("category") and it["category"] not in TOPIC_CATEGORIES:
            errors.append(f"{where}: category「{it['category']}」不在 {sorted(TOPIC_CATEGORIES)}")
        if it.get("collectedAt") and not iso(it["collectedAt"]):
            errors.append(f"{where}: collectedAt 不是 ISO 时间")
        pub = it.get("publishedAt")
        if pub and not DAY.match(str(pub)[:10]):
            errors.append(f"{where}: publishedAt 应为 YYYY-MM-DD")
        if not pub:
            warnings.append(f"{where}: 缺 publishedAt（查不到请在 caveat 说明）")
        # 卡片没图只剩文字，读着累：新条目必须带图，实在没有写 noImageReason；旧条目只提醒
        if need_image and not it.get("archived") and not (it.get("imageUrl") or it.get("previewUrl") or it.get("noImageReason")):
            msg = f"{where}: 缺 imageUrl（用原文配图或 og:image；实在没有写 noImageReason）"
            (warnings if canon(it.get("url")) in old_urls else errors).append(msg)
        check_archive(where, it)
    top = iso(data.get("updatedAt"))
    if latest and (top is None or top < latest):
        errors.append(f"{rel}: 顶层 updatedAt 早于最新条目 collectedAt，写入后要同步更新")


def check_visuals() -> None:
    data = load("data/visual_items.json")
    if data is None:
        return
    for i, it in changed(data.get("items", []), "data/visual_items.json", "items"):
        where = f"visual_items[{i}] {str(it.get('title', ''))[:24]}"
        for field in ("title", "source", "collectedAt"):
            if not it.get(field):
                errors.append(f"{where}: 缺 {field}")
        if it.get("collectedAt") and not iso(it["collectedAt"]):
            errors.append(f"{where}: collectedAt 不是 ISO 时间")
        check_archive(where, it)


# ============================================================
# 去重：Muse、Dots 各找各的来源，同一内容只能收一次
# ============================================================
# (文件, 条目数组键, 链接字段)；pending 的条目可能包在 record 里
SOURCES = [
    ("data/news_topics.json", "topics", "url"),
    ("data/pending.json", "items", "url"),
    ("data/visual_items.json", "items", "source"),
    ("data/fable52_videos.json", "items", "source"),
]


def bigrams(text: str) -> set[str]:
    t = re.sub(r"[\s\W_]+", "", str(text).lower())
    return {t[i:i + 2] for i in range(len(t) - 1)}


def similar(a: set[str], b: set[str]) -> float:
    return len(a & b) / len(a | b) if a and b else 0.0


def check_duplicates() -> None:
    """同链接：报错，除非新条目用 sourceReuse 说明是同一来源的另一个角度。
    不同链接但标题很像：警告，多半是同一件事的不同报道，写入方必须人工确认。"""
    index: dict[str, list[str]] = {}
    fresh: list[tuple[str, str, dict]] = []
    titles: list[tuple[str, set[str]]] = []
    for rel, key, field in SOURCES:
        data = load(rel)
        if data is None:
            continue
        items = data.get(key, [])
        new = {i for i, _ in changed(items, rel, key)}
        for i, raw in enumerate(items):
            it = raw.get("record", raw)
            k = canon(it.get(field))
            if not k:
                continue
            label = f"{rel}[{i}]「{str(it.get('title', ''))[:20]}」"
            index.setdefault(k, []).append(label)
            titles.append((label, bigrams(it.get("title", ""))))
            if i in new:
                fresh.append((k, label, it))
    xb = bookmark_keys()
    for k, label, it in fresh:
        if k.split("/", 1)[0] in AGGREGATORS:
            errors.append(f"{label} 链接指向聚合站 {k.split('/', 1)[0]}：改写成 X 原帖或原始出处")
        others = [o for o in index[k] if o != label]
        if others and not str(it.get("sourceReuse", "")).strip():
            errors.append(f"{label} 重复：同一链接已在 {others[0]}。补充原条目；确是同一来源的另一个角度，写 sourceReuse 说明")
        elif not others and k in xb:
            warnings.append(f"{label} 已在 X 收藏里，确认是否值得重复收录")
        mine = bigrams(it.get("title", ""))
        near = [o for o, b in titles if o != label and similar(mine, b) >= 0.45]
        if near:
            warnings.append(f"{label} 标题与 {near[0]} 很像，确认不是同一件事")


def bookmark_keys() -> set[str]:
    html = (PORTAL / "x-bookmarks/index.html").read_text()
    m = re.search(r'<script type="application/json" id="published-collection">(.*?)</script>', html, re.S)
    try:
        return {canon(it.get("url")) for it in json.loads(m.group(1))["items"]} if m else set()
    except ValueError:
        return set()


def check_frozen() -> None:
    """Fable 5.2 专题已归档：不再新增或修改条目。"""
    data = load("data/fable52_videos.json")
    if data is None:
        return
    for i, it in changed(data.get("items", []), "data/fable52_videos.json", "items"):
        errors.append(f"fable52_videos[{i}]「{str(it.get('title', ''))[:20]}」：Fable 5.2 专题已归档，新内容写进 visual_items.json")


# ============================================================
# 图片：仓库不存图（COVERS.md）
# ============================================================
def check_images() -> None:
    for d in ("covers", "data/covers"):
        files = [f for f in (PORTAL / d).glob("*") if f.is_file()] if (PORTAL / d).is_dir() else []
        if files:
            errors.append(f"topic-portal/{d}/ 有 {len(files)} 个文件：图片只写原图地址或放 inbox/（见 COVERS.md）")
    inbox = PORTAL / "inbox"
    for f in sorted(inbox.glob("*")) if inbox.is_dir() else []:
        if f.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
            errors.append(f"inbox/{f.name}: 只收 jpg/png/webp")
            continue
        if f.stat().st_size > INBOX_MAX_BYTES:
            errors.append(f"inbox/{f.name}: {f.stat().st_size // 1024}KB，超过 400KB")
        try:
            from PIL import Image
            with Image.open(f) as im:
                if max(im.size) > INBOX_MAX_EDGE:
                    errors.append(f"inbox/{f.name}: 长边 {max(im.size)}px，超过 {INBOX_MAX_EDGE}px")
        except ImportError:
            pass


# ============================================================
# X 收藏页：内联数据、无 base64 图、CSP 哈希
# ============================================================
def check_bookmarks_page() -> None:
    html = (PORTAL / "x-bookmarks/index.html").read_text()
    m = re.search(r'(<script type="application/json" id="published-collection">)(.*?)(</script>)', html, re.S)
    if not m:
        errors.append("x-bookmarks: 找不到 published-collection")
        return
    try:
        items = json.loads(m.group(2))["items"]
    except Exception as e:
        errors.append(f"x-bookmarks: 内联 JSON 解析失败 {e}")
        return
    for i, it in enumerate(items):
        where = f"x-bookmarks[{i}] {str(it.get('title', ''))[:24]}"
        for field in ("url", "title", "date", "category"):
            if not it.get(field):
                errors.append(f"{where}: 缺 {field}")
        if str(it.get("coverData", "")).startswith("data:"):
            errors.append(f"{where}: 不写 base64 封面，改用 coverUrl（见 COVERS.md）")
        if it.get("date") and not DAY.match(it["date"]):
            errors.append(f"{where}: date 应为原帖发布日 YYYY-MM-DD")
    csp = re.search(r'Content-Security-Policy" content="([^"]+)"', html)
    digest = lambda body: "sha256-" + base64.b64encode(hashlib.sha256(body.encode()).digest()).decode()
    style = re.search(r"<style>(.*?)</style>", html, re.S)
    scripts = re.findall(r"<script(?![^>]*application/json)[^>]*>(.*?)</script>", html, re.S)
    if not csp or not style or digest(style.group(1)) not in csp.group(1):
        errors.append("x-bookmarks: <style> 改过但 CSP style-src 哈希没重算，页面会没有样式")
    for body in scripts:
        if not csp or digest(body) not in csp.group(1):
            errors.append("x-bookmarks: <script> 改过但 CSP script-src 哈希没重算，页面会不运行")


# ============================================================
# shell 脚本：macOS bash 3.2 在 UTF-8 下会把紧跟的全角字符吞进变量名
# ============================================================
def check_shell() -> None:
    for f in sorted((ROOT / "tools").rglob("*.sh")):
        for no, line in enumerate(f.read_text().splitlines(), 1):
            if re.search(r"\$[A-Za-z_]\w*(?=[^\x00-\x7f])", line, re.A):
                errors.append(f"{f.relative_to(ROOT)}:{no}: 变量后紧跟中文或全角符号，改写成 ${{name}}")


def main() -> int:
    check_topics("data/news_topics.json", "topics", strict_category=True, need_image=True)
    check_topics("data/pending.json", "items", strict_category=False)  # 待核区也收视觉候选，分类更杂
    check_visuals()
    check_duplicates()
    check_frozen()
    check_images()
    check_bookmarks_page()
    check_shell()
    for w in warnings[:20]:
        print(f"警告 {w}")
    if len(warnings) > 20:
        print(f"警告 另有 {len(warnings) - 20} 条省略")
    for e in errors:
        print(f"错误 {e}")
    print(f"检查完成：{len(errors)} 个错误，{len(warnings)} 个警告")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
