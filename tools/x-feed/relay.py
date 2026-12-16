#!/usr/bin/env python3
"""
[INPUT]: 依赖 sync.py 的 compress / BUCKET / COVER_ORIGIN / UA；上传走 Worker 的 PUT /covers（口令来自环境变量 COVER_UPLOAD_TOKEN 或 ~/.config/x-feed/upload-token），都没有时退回 npx wrangler r2 bulk put
[OUTPUT]: CLI `relay.py [--dry-run] [--prune]`；写 topic-portal/data/cover_map.json，改写 x-bookmarks 内联 base64 封面
[POS]: 在 tools/x-feed 中负责门户图片中转：写入方只写原图地址或放 inbox/，本脚本统一压成 webp 进 R2
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
"""
from __future__ import annotations

import argparse
import base64
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from sync import BUCKET, COVER_ORIGIN, PAGE, PUBLISHED_RE, ROOT, UA, compress, log, now_iso  # noqa: E402

PORTAL = ROOT / "topic-portal"
MAP_FILE = PORTAL / "data/cover_map.json"
SOURCES = ["data/news_topics.json", "data/visual_items.json", "data/pending.json"]
IMAGE_FIELDS = {"imageUrl", "previewUrl"}
LOCAL_DIRS = ["covers", "data/covers", "inbox"]  # 仓库里的图片：上传后可 --prune 删除
SITE = "https://blog.maequeen.top"
SITE_ALIASES = {"blog.maequeen.top", "idkhow2do.github.io"}
MAX_DOWNLOAD = 15 * 1024 * 1024
RETRY_AFTER = timedelta(hours=24)
MAX_TRIES = 3
DOWNLOAD_WORKERS = 8
UPLOAD_TOKEN_FILE = Path.home() / ".config/x-feed/upload-token"  # 本机副本，600 权限


# ============================================================
# 地址规范化：同一张仓库图的多种写法归成一个键
# ============================================================
def canonical(url: str) -> str | None:
    if not isinstance(url, str) or not url.startswith(("http://", "https://")):
        return None
    p = urllib.parse.urlsplit(url)
    if p.hostname in SITE_ALIASES and p.path.startswith("/topic-portal/"):
        return SITE + p.path
    return url


def local_path(canon: str) -> Path | None:
    prefix = SITE + "/topic-portal/"
    if not canon.startswith(prefix):
        return None
    return PORTAL / urllib.parse.unquote(canon[len(prefix):])


def referenced_urls() -> set[str]:
    found: set[str] = set()

    def walk(o, key=None):
        if isinstance(o, dict):
            for k, v in o.items():
                walk(v, k)
        elif isinstance(o, list):
            for v in o:
                walk(v, key)
        elif key in IMAGE_FIELDS and (c := canonical(o)):
            found.add(c)

    for rel in SOURCES:
        walk(json.loads((PORTAL / rel).read_text()))
    return found


def local_files() -> set[str]:
    urls = set()
    for d in LOCAL_DIRS:
        for f in (PORTAL / d).glob("*") if (PORTAL / d).is_dir() else []:
            if f.is_file() and f.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}:
                urls.add(f"{SITE}/topic-portal/{d}/{urllib.parse.quote(f.name)}")
    return urls


# ============================================================
# 取图 → 压缩：键用原图内容哈希，同图不同地址只存一份
# ============================================================
def fetch(canon: str) -> bytes:
    path = local_path(canon)
    if path is not None:
        return path.read_bytes()
    req = urllib.request.Request(canon, headers={"User-Agent": UA, "Accept": "image/*"})
    with urllib.request.urlopen(req, timeout=20) as res:
        if not res.headers.get("content-type", "").startswith("image/"):
            raise ValueError(f"不是图片：{res.headers.get('content-type')}")
        raw = res.read(MAX_DOWNLOAD + 1)
    if len(raw) > MAX_DOWNLOAD:
        raise ValueError("超过 15MB")
    return raw


def prepare(raw: bytes, outdir: Path) -> tuple[str, Path]:
    key = f"covers/portal/{hashlib.sha1(raw).hexdigest()[:16]}.webp"
    out = outdir / key.replace("/", "_")
    if not out.exists():
        out.write_bytes(compress(raw))
    return key, out


def upload_token() -> str | None:
    token = os.environ.get("COVER_UPLOAD_TOKEN", "").strip()
    if not token and UPLOAD_TOKEN_FILE.exists():
        token = UPLOAD_TOKEN_FILE.read_text().strip()
    return token or None


def put_cover(key: str, path: Path, token: str) -> str | None:
    req = urllib.request.Request(f"{COVER_ORIGIN}/{key}", data=path.read_bytes(), method="PUT", headers={
        "Authorization": f"Bearer {token}", "Content-Type": "image/webp", "User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=60) as res:
            return None if res.status == 201 else f"HTTP {res.status}"
    except Exception as e:
        return f"{type(e).__name__}: {str(e)[:120]}"


def bulk_upload(pairs: dict[str, Path]) -> None:
    if not pairs:
        return
    token = upload_token()
    if token:  # GitHub Action 与本机都优先走 Worker 上传，无需 Cloudflare 账号凭据
        with ThreadPoolExecutor(DOWNLOAD_WORKERS) as pool:
            errs = [e for e in pool.map(lambda kv: put_cover(kv[0], kv[1], token), pairs.items()) if e]
        if errs:
            raise RuntimeError(f"{len(errs)} 个上传失败，例如 {errs[0]}")
        return
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
        json.dump([{"key": k, "file": str(p)} for k, p in pairs.items()], f)
    res = subprocess.run(
        ["npx", "--yes", "wrangler@latest", "r2", "bulk", "put", BUCKET, "--filename", f.name,
         "--content-type", "image/webp", "--cache-control", "public, max-age=31536000, immutable",
         "--remote", "--concurrency", "16", "--force"],
        capture_output=True, text=True, timeout=3600, cwd=tempfile.gettempdir())
    if res.returncode != 0:
        raise RuntimeError(res.stderr[-800:] or res.stdout[-800:])


# ============================================================
# 主流程
# ============================================================
def load_map() -> dict:
    if MAP_FILE.exists():
        return json.loads(MAP_FILE.read_text())
    return {"origin": COVER_ORIGIN, "map": {}, "failed": {}}


def due(failed: dict, canon: str) -> bool:
    f = failed.get(canon)
    if not f:
        return True
    return f["tries"] < MAX_TRIES and datetime.now(timezone.utc) - datetime.fromisoformat(f["at"].replace("Z", "+00:00")) > RETRY_AFTER


def relay_inline_covers(outdir: Path, dry: bool) -> int:
    """x-bookmarks 卡片里的 base64 封面 → R2，卡片改写成 coverUrl。"""
    html = PAGE.read_text()
    m = PUBLISHED_RE.search(html)
    data = json.loads(m.group(2))
    todo = [it for it in data["items"] if str(it.get("coverData", "")).startswith("data:image/")]
    if dry or not todo:
        return len(todo)
    pairs, keys = {}, {}
    for it in todo:
        raw = base64.b64decode(it["coverData"].split(",", 1)[1])
        key, path = prepare(raw, outdir)
        pairs[key], keys[it["url"]] = path, key
    bulk_upload(pairs)
    for it in todo:
        it.pop("coverData")
        it["coverUrl"] = f"{COVER_ORIGIN}/{keys[it['url']]}"
    body = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    PAGE.write_text(html[:m.start(2)] + body + html[m.end(2):])
    return len(todo)


def run(dry: bool, prune: bool) -> None:
    state = load_map()
    mapped, failed = state["map"], state["failed"]
    wanted = referenced_urls() | local_files()
    todo = sorted(u for u in wanted if u not in mapped and due(failed, u))
    log(f"引用与仓库图片 {len(wanted)}，已在 R2 {len(wanted & set(mapped))}，本次处理 {len(todo)}")
    if dry:
        log(f"x-bookmarks 内联 base64 封面 {relay_inline_covers(Path(), True)} 张（dry-run）")
        return

    outdir = Path(tempfile.mkdtemp(prefix="cover-relay-"))

    def work(canon: str):
        try:
            key, path = prepare(fetch(canon), outdir)
            return canon, key, path, None
        except Exception as e:  # 单张失败记账，24 小时后重试
            return canon, None, None, f"{type(e).__name__}: {str(e)[:160]}"

    pairs, done = {}, {}
    with ThreadPoolExecutor(DOWNLOAD_WORKERS) as pool:
        for canon, key, path, err in pool.map(work, todo):
            if err:
                prev = failed.get(canon, {"tries": 0})
                failed[canon] = {"at": now_iso(), "tries": prev["tries"] + 1, "reason": err}
            else:
                pairs[key], done[canon] = path, key
    log(f"压缩完成 {len(done)}，失败 {len(todo) - len(done)}，去重后上传 {len(pairs)} 个对象")
    bulk_upload(pairs)
    for canon, key in done.items():
        mapped[canon] = key
        failed.pop(canon, None)
    if todo:
        state["updatedAt"] = now_iso()
        state["map"] = dict(sorted(mapped.items()))
        MAP_FILE.write_text(json.dumps(state, ensure_ascii=False, indent=1) + "\n")
    log(f"x-bookmarks 内联封面迁移 {relay_inline_covers(outdir, False)} 张")

    if prune:
        removed = 0
        for canon in local_files():
            if canon in mapped:
                local_path(canon).unlink()
                removed += 1
        log(f"已删除仓库内图片 {removed} 张（均已在 R2）")


def main() -> None:
    ap = argparse.ArgumentParser(description="门户图片中转：原图 → webp → R2，写 cover_map.json")
    ap.add_argument("--dry-run", action="store_true", help="只统计，不下载不上传")
    ap.add_argument("--prune", action="store_true", help="上传成功后删除仓库里的图片文件")
    a = ap.parse_args()
    run(a.dry_run, a.prune)


if __name__ == "__main__":
    main()
