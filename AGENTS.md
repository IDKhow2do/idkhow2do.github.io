# 仓库说明（给 agent）

本仓库是 GitHub Pages 站点（blog.maequeen.top）。

- 改 `topic-portal/` 下的任何数据前，先读 `topic-portal/AGENTS.md`，再读 `topic-portal/COVERS.md`。
- 不要往仓库提交图片二进制。图片统一放 Cloudflare R2，见 `topic-portal/COVERS.md`。
- 推送前运行 `python3 tools/x-feed/check_portal.py`。
