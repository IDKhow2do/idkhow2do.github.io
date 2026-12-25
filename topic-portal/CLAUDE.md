# topic-portal — 选题与视觉门户（GitHub Pages 静态站）

父级：仓库根 `AGENTS.md`（尚无 L1 地图）。线上地址：`https://blog.maequeen.top/topic-portal/`。
写入数据前先读 `AGENTS.md`（写入规范）和 `COVERS.md`（图片规范）。

## 成员
- `index.html`：页面骨架，七个 tab（选题、为你推荐、X 收藏、视觉素材、3D建模、AI 生图/视频、归档）。「选题」「X 收藏」共用选题面板，按钮上的 `data-zone` 决定显示哪个工作区；`styles.css`、`ratings.js`、`recommend.js`、`app.js` 带 `?v=` 版本号，改动后要同步改版本号。
- `app.js`：主脚本。负责统一版式、卡片渲染、详情抽屉、本机反馈和「为你推荐」面板。视觉角标和分类按未归档条目计数。图片经 `coverSrc()` 查 `data/cover_map.json`。
- `ratings.js`：云端个人数据。五星打分，加赞 / 收藏 / 不感兴趣 / 私人评价的云端副本（`pushMark`、`pullMarks`）。`window.PortalRatings` 管本机存储、云端同步（Worker `/ratings`）和星星控件；键用 `canonical()`，与收藏页一致。打开 `#ratingKey=<口令>` 一次即存入本机并抹掉地址。
- `recommend.js`：推荐算法，纯函数。`window.PortalRecs` 提供 TF-IDF 索引（中文字二元组、英文词、标签）、正负画像余弦打分、多样性重排和推荐理由。评价「多推这类」+3、「Slop · 少推」−3，权重高于五星。
- `styles.css`：唯一样式表。纸色编辑部 tokens 为 `--desk-*`，后写的块覆盖前面的块。
- `x-bookmarks/index.html`：X 收藏页，自带内联数据、样式和脚本，以沙箱 iframe 嵌入。整张卡点开详情，Cmd / Ctrl 点直接开原帖；详情标题下方是「打开 X 原帖」按钮。CSP 用 sha256，改内联样式或脚本后要重算哈希。
- `AGENTS.md`：写入规范（Muse、Dots、ButWAI、本机）。含节奏、去重、归档、字段、日期、提交，以及第 10 节读用户口味。
- `PROMPTS.md`：给 Muse / Dots 的日更提示词，可直接粘贴；规则以 `AGENTS.md` 为准。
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
5. 打分：卡片和抽屉里点星 → `ratings.js` 写本机 → 有口令时 PUT 到 D1。收藏页 iframe 打的分也进同一张表，门户启动时 GET 汇总。
6. 赞 / 收藏 / 不感兴趣：本机 `topicPortal.feedback.v1` 即时生效，同时 `PUT /marks` 到 D1。启动时 `GET /marks` 回填本机，较新的一方保留。每台浏览器第一次连上云端时，把本机已有标记传上去。抽屉里的「我的评价」（多推 / Slop、评语）走同一条路，`app.js` 的 `patchMark()` 写入。只有持口令的设备能写云端，别人点的只留在对方自己的浏览器。
7. 归档：条目带 `archived: true` 时，启动时从主列表拆出，只在「归档」tab（归档室）显示，不进推荐。Fable 5.2 专题整体收在归档室，`fable52_videos.json` 已冻结，门禁拦写入。
8. 推荐：首次打开「为你推荐」时，`app.js` 取回 `x-bookmarks/index.html` 解析内联数据，与选题、视觉、Fable 合成约 2600 条文档交给 `recommend.js`。信号是五星、赞 / 收藏 / 不感兴趣和多推 / Slop 评价，已有信号的条目不再推荐。
9. 口味回流：Muse / Dots 每次运行先用只读口令读 Worker `GET /taste`（打分 + 多推 / Slop + 评语），据此取舍新选题。评语不进公开仓库。

## 依赖
- 图片和打分服务：Cloudflare Worker `topic-portal-covers`，代码见 `tools/x-feed/worker/`。
- 本模块不存任何凭据。打分口令只存在浏览器 localStorage（`topicPortal.ratingKey.v1`）里。
- 依赖方向：`app.js` → `ratings.js`、`recommend.js`；后两者互不依赖，也不依赖 `app.js`。
