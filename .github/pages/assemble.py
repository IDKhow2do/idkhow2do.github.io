"""[INPUT]: 依赖发布仓跟踪文件、media.json、公开只读 R2 接口和 Pillow。
[OUTPUT]: 组装 GitHub Pages 目录。校验每个对象的 SHA-256，再还原对应站内路径。
[POS]: 发布时才下载媒体，不向公开仓库写入图片和整曲。独立选题台直接复制。
[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
"""
import hashlib
import json
import shutil
import subprocess
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlparse

from PIL import Image

root = Path(__file__).resolve().parents[2]
site, cache = [Path(p).resolve() for p in sys.argv[1:]]
site.mkdir(parents=True, exist_ok=False)
cache.mkdir(parents=True,exist_ok=True)
manifest = json.loads(Path(__file__).with_name("media.json").read_text())
files = subprocess.check_output(["git","ls-files","-z"],cwd=root).decode().split("\0")
for name in filter(None,files):
    path = Path(name)
    if path.parts[0] in {".github","tools","AGENTS.md","CLAUDE.md",".gitignore",".DS_Store"} or path.name=="CLAUDE.md":
        continue
    if (root/path).is_symlink() or name in manifest:
        raise ValueError(name)
    dest = site/path
    dest.parent.mkdir(parents=True,exist_ok=True)
    shutil.copyfile(root/path,dest)

def restore(entry):
    name, info = entry
    path = Path(name)
    dest = site/path
    url = urlparse(info["url"])
    if not dest.resolve().is_relative_to(site) or url.scheme != "https" or url.netloc not in {
        "kui-blog-music.a1486266477.workers.dev", "topic-portal-covers.a1486266477.workers.dev"
    } or not url.path.startswith(("/music/","/covers/blog-")):
        raise ValueError(name)
    digest = info["sha256"]
    if len(digest)!=64 or not set(digest)<=set("0123456789abcdef"):
        raise ValueError(name)
    slot = cache/digest
    if not slot.exists() or hashlib.sha256(slot.read_bytes()).hexdigest()!=digest:
        for attempt in range(4):
            try:
                req = urllib.request.Request(info["url"], headers={"User-Agent":"BlogPages/1.0"})
                with urllib.request.urlopen(req,timeout=65) as response:
                    data=response.read(32*1024*1024)
                if hashlib.sha256(data).hexdigest()!=digest:
                    raise ValueError(name+" 内容不符")
                slot.write_bytes(data)
                break
            except (OSError,ValueError):
                if attempt==3: raise
                time.sleep(2**attempt)
    dest.parent.mkdir(parents=True,exist_ok=True)
    if path.suffix==".jpg":
        with Image.open(slot) as img:
            img.convert("RGB").save(dest,"JPEG",quality=96,subsampling=0)
    else:
        shutil.copyfile(slot,dest)

with ThreadPoolExecutor(max_workers=6) as pool:
    list(pool.map(restore,manifest.items()))
for name in ["index.html","topic-portal/index.html","topic-portal/x-bookmarks/index.html","nest.jpg","desk/front.glb","records/index.html","showcase/index.html"]:
    if not (site/name).is_file(): raise FileNotFoundError(name)
print("站点已组装，媒体校验通过",len(manifest))
