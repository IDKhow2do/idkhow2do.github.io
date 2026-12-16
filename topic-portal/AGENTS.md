# topic-portal 写入规范（给所有 agent）

适用：远程 Topic monitor（每日 08:40 上海）、ButWAI 的 PR、云端 bot（OpenAI / Grok 等）、本机 Claude，以及手工改数据的人。
动手前按顺序读：本文件 → `COVERS.md`（图片）→ 要改的数据文件。

## 1. 节奏：每天都要有交代
- 每天 08:40（上海）跑一次监测，目标是选题 ≥ 5 条、视觉素材 ≥ 2 条。
- 不够数也照常提交。提交说明里写「今日选题 N 条、视觉 M 条，不足原因：…」。
- 一条新内容都没有时，也要提交一次心跳：更新 `data/news_topics.json` 顶层的 `lastRun`，内容是 `{"at": "<ISO 时间>", "added": 0, "note": "<原因>"}`。
- 有新内容时同样更新 `lastRun`，`added` 写本次新增条数。
- 下午的专题 PR（单条选题、X 卡片配图）不能代替早上的日更。

## 2. 文件归属：一个文件只有一个写入方
| 文件 | 写入方 | 其他人 |
| --- | --- | --- |
| `data/news_topics.json`、`data/pending.json`、`data/visual_items.json`、`data/fable52_videos.json` | Topic monitor、ButWAI | 只读 |
| `x-bookmarks/index.html` 内联 `published-collection` | ButWAI 整理卡片；`tools/x-feed/sync.py` 只写 evidence 以「收藏原文摘录」开头的卡 | 不改别人的卡 |
| `data/x_feed.json` | `tools/x-feed/sync.py` | 只读 |
| `data/cover_map.json` | `tools/x-feed/relay.py` | 只读 |
| `index.html`、`app.js`、`styles.css`、`ratings.js`、`recommend.js`、`x-bookmarks/` 的样式与脚本 | 本机开发 | 不改界面代码；发现界面问题写进 PR 描述 |

## 3. 条目字段

### 3.1 选题（`news_topics.json` 的 `topics[]`，`pending.json` 的 `items[]`）
- 必填：`url`、`title`、`category`、`collectedAt`。
- `category` 只用：`AI`、`半导体`、`科技产品`、`社会生活`、`其他`。待核区 `pending.json` 不限。
- 应填：`source`、`description`、`tags`、`publishedAt`、`updatedAt`、`imageUrl` / `previewUrl`。

### 3.2 视觉素材（`visual_items.json` 的 `items[]`）
- 必填：`title`、`source`、`collectedAt`。
- 应填：`category`、`styleFamily`、`previewUrl`、`description`、`publishedAt`、`updatedAt`、`tags`。

### 3.3 X 收藏卡片（`x-bookmarks/index.html` 内联数据）
- 必填：`url`、`title`、`date`、`category`。
- 封面用 `coverUrl` + `coverSource` + `coverAlt`。`coverUrl` 必须是 R2 地址，由中转生成；写入方只给 `coverSource`。
- 不写 `coverData`，也不写 base64 图。
- `savedAt`（收藏日）只由 `sync.py` 写，其他写入方不填。

## 4. 日期：发布日和收录日分开写
- `publishedAt` / `date`：原文或原帖的发布日，格式 `YYYY-MM-DD`。查不到就留空，并在 `caveat` 里说明。
- `collectedAt`：我们收录的时刻，ISO 8601 带时区，例如 `2026-12-16T00:40:00Z`。
- `updatedAt`：每次改条目时刷新。文件顶层的 `updatedAt` 每次写入都要刷新。
- 不要用收录日冒充发布日。页面卡片显示「发布 M月D日」，鼠标悬停时显示发布日和收录日。

## 5. 图片（详见 `COVERS.md`）
- 有公开原图：只把原图地址写进图片字段，不下载。
- 没有公开原图：压到长边 ≤ 1600px、单张 ≤ 400KB，放进 `inbox/`。
- 不写 `covers/`、`data/covers/`。这两个目录已经迁到 R2，并已删除。

## 6. 提交
- 推送前先 `git pull --rebase`。
- 一个提交只做一件事。提交说明写清楚：新增几条选题、几条视觉，改了哪几张卡。
- JSON 保持 2 空格缩进，中文不转义，不重排已有条目。
- 推送前运行 `python3 tools/x-feed/check_portal.py`，退出码必须是 0。它只检查新增或改过的条目，历史条目不会让你过不去。
- 提 PR 时，GitHub Action 会自动跑同一个检查。推送到 master 后，Action 会把新图转存到 R2，并提交一个 `relay covers` 提交。下次推送前记得先 `git pull --rebase`。

## 7. 给 Dots 的每日任务（可直接粘贴）
> 每天 08:40（上海）运行。仓库 IDKhow2do/idkhow2do.github.io。先读根目录 `AGENTS.md`、`topic-portal/AGENTS.md`、`topic-portal/COVERS.md`。
> 1. 收集今天值得做选题的新闻 ≥ 5 条，写进 `topic-portal/data/news_topics.json` 的 `topics[]`；视觉素材 ≥ 2 条，写进 `visual_items.json`。字段和日期按第 3、4 节。
> 2. 图片只写原图地址；没有公开原图的，压缩后放 `topic-portal/inbox/`。
> 3. 更新 `news_topics.json` 顶层 `lastRun` 和 `updatedAt`。没找到内容也要写 `lastRun`，`added: 0`，`note` 写原因。
> 4. 新建分支，提交说明写「今日选题 N 条、视觉 M 条」，向 master 提 PR。PR 检查通过后合并。
> 5. 不改 `index.html`、`app.js`、`styles.css`、`ratings.js`、`recommend.js` 和 `x-bookmarks/` 的界面代码。

## 8. 推送前自检
- [ ] `check_portal.py` 通过。
- [ ] 提交说明写了今天的条数；没有内容时，`lastRun` 已更新。
- [ ] 没有新增图片文件（`inbox/` 除外），也没有 base64 图。
- [ ] 新条目都有 `publishedAt`；查不到的，在 `caveat` 写了原因。
- [ ] 没有改界面代码，也没有改别的写入方的文件。
