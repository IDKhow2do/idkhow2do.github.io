# topic-portal — 选题与视觉门户（GitHub Pages 静态站）

父级：仓库根 `AGENTS.md`（尚无 L1 地图）。线上地址：`https://blog.maequeen.top/topic-portal/`。
写入数据前先读 `AGENTS.md`（写入规范）和 `COVERS.md`（图片规范）。

## 成员
- `index.html`：页面骨架，五个 tab；`styles.css`、`app.js` 带 `?v=` 版本号，改动后要同步改版本号。
- `app.js`：唯一脚本。负责统一版式、卡片渲染、详情抽屉和本机反馈；图片经 `coverSrc()` 查 `data/cover_map.json`。
- `styles.css`：唯一样式表。纸色编辑部 tokens 为 `--desk-*`，后写的块覆盖前面的块。
- `x-bookmarks/index.html`：X 收藏页，自带内联数据、样式和脚本，以沙箱 iframe 嵌入。CSP 用 sha256，改内联样式或脚本后要重算哈希。
- `AGENTS.md`：给 monitor、ButWAI、云端 bot 的写入规范。
- `COVERS.md`：图片规范，规定仓库不存图、R2 中转。
- `DESIGN.md`：设计系统，包括 tokens、版式和密度。
- `README.md`、`ARCHITECTURE.md`：早期本地快照预览的说明，已过时，只作历史参考。
- `data/news_topics.json`、`data/pending.json`、`data/visual_items.json`、`data/fable52_videos.json`：monitor 和 ButWAI 写，页面只读。
- `data/x_feed.json`：X 收藏增量台账，`tools/x-feed/sync.py` 独写。
- `data/cover_map.json`：原图地址到 R2 键的映射，`tools/x-feed/relay.py` 独写。
- `data/manifest.json`、`data/schemas.json`、`data/*_feedback.json`、`data/*_preferences.json`、`data/bookmarks.json`、`data/prev-2026-10-12/`：早期交接快照，页面只读 manifest。

## 数据流
1. 写入方提交 JSON。图片字段写原图地址，或指向 `inbox/`。
2. `tools/x-feed/relay.py` 把图压成 webp 传到 R2，写 `cover_map.json`，带 `--prune` 时删除仓库里的图。
3. 页面 `loadJSON()` 用 `cache: "no-cache"` 拉数据，每次向服务器确认新旧。`coverSrc()` 优先用 R2 地址，查不到就用原地址。
4. `tools/x-feed/check_portal.py` 做推送前门禁：只拦新增或改过的条目，以及仓库图片、base64 图和 CSP 哈希。

## 依赖
- 图片和打分服务：Cloudflare Worker `topic-portal-covers`，代码见 `tools/x-feed/worker/`。
- 本模块不存任何凭据。打分口令只存在浏览器 localStorage 里。
