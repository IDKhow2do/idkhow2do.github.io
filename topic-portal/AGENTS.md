# topic-portal 写入规范（给所有 agent）

适用：Muse、Dots 两个云端 agent（日更）、ButWAI 的 PR、本机 Claude，以及手工改数据的人。
本机只负责同步 X 收藏夹（`tools/x-feed/daily-sync.sh`），不写选题和视觉素材。
动手前按顺序读：本文件 → `COVERS.md`（图片）→ 要改的数据文件。给 Muse / Dots 的提示词在 `PROMPTS.md`。

## 1. 节奏：两个 agent 都做全量，信息源不同
- Muse 和 Dots 都收选题和视觉素材，不按内容分工。两边各用自己的信息源（见 `PROMPTS.md`），漏掉的东西互相补上。
- Muse 每天跑两次：08:30 和 20:30（上海）；Dots 每天 10:30（上海）跑。早上 Muse 与 Dots 错开两小时，晚上 Muse 在 Dots 之后再跑一次；后跑的一方先拉到前一方的结果再去重。Muse 晚上这次要特别避开当天早上自己已收的和 Dots 当天已收的。
- Muse 分支：早上用 `muse/<日期>`，晚上用 `muse/<日期>-2`，避免同日两次撞名。
- 每次的目标：选题 ≥ 5 条，视觉素材 ≥ 3 条。宁缺毋滥，不够数也照常提交，提交说明里写原因。
- 每次运行都更新 `data/news_topics.json` 顶层的 `lastRuns.<muse|dots>`，内容是 `{"at": "<ISO 时间>", "topics": N, "visuals": M, "archived": K, "note": "<一句话>"}`。一条新内容都没有时，也要提交这次心跳。

## 2. 文件归属
| 文件 | 写入方 | 其他人 |
| --- | --- | --- |
| `data/news_topics.json`、`data/pending.json`、`data/visual_items.json` | Muse、Dots、ButWAI。只追加新条目、改自己负责的字段，不重排、不删别人的条目 | 只读 |
| `data/fable52_videos.json` | 已冻结（Fable 5.2 专题已归档）。新的 Fable 内容写进 `visual_items.json` | 只读 |
| `x-bookmarks/index.html` 内联 `published-collection` | ButWAI 整理卡片；`tools/x-feed/sync.py` 只写 evidence 以「收藏原文摘录」开头的卡 | 不改别人的卡 |
| `data/x_feed.json` | `tools/x-feed/sync.py` | 只读 |
| `data/cover_map.json` | `tools/x-feed/relay.py` | 只读 |
| `index.html`、`app.js`、`styles.css`、`ratings.js`、`recommend.js`、`x-bookmarks/` 的样式与脚本 | 本机开发 | 不改界面代码；发现界面问题写进 PR 描述 |

## 3. 去重：先查再写
- 写之前先 `git pull`，在 `news_topics.json`、`pending.json`、`visual_items.json` 和 X 收藏页里查同一链接、同一事件。
- 聚合站（如 XFeed、X 榜单）只当线索。收录时 `url` / `source` 写原始出处（X 原帖、论文、官方公告），不写聚合站页面。这样门禁才能按原帖去重。
- 同一链接只收一次。已有条目时，改为补充它的 `description`、`relatedLinks`、`caveat`，并刷新 `updatedAt`。
- 同一来源确实拆出了不同角度（例如同一份会议议程里的两篇论文），在新条目写 `sourceReuse`，一句话说明角度不同。
- 同一件事的不同报道（链接不同）也算重复。保留信息更全的一条，把另一条的链接并进 `relatedLinks`。
- `check_portal.py` 会拦住同链接重复，并对标题很像的条目给出警告。警告也要逐条确认。

## 4. 归档：过时的收起来，不删除
- 给条目加 `"archived": true`、`"archivedAt": "<ISO 时间>"`、`"archiveReason": "<一句话>"`。页面会把它移到「归档」tab，不再进推荐。
- 该归档的情况：
  - 有截止日的（征集、活动、报名、限时优惠），过了截止日。
  - 新闻性选题（发布、财报、发布会）超过 60 天，没有后续，或者已被更新的条目取代。
  - 视觉和教程用的工具或模型已有新版本，做法不再适用；或者原链接失效。
- 带 `常青选题` 标签的条目不按时间归档。收录不到 14 天的条目，除非链接失效，不归档。
- 归档巡检每周一次：Muse 每周一早上（08:30 那次），Dots 每周四。Muse 周一晚上不重复做归档巡检。每次最多 20 条，PR 描述里列出归档清单和理由。
- 要恢复时，删掉这三个字段即可。

## 5. 条目字段

### 5.1 选题（`news_topics.json` 的 `topics[]`，`pending.json` 的 `items[]`）
- 必填：`url`、`title`、`category`、`collectedAt`。`news_topics.json` 的新条目还必须有 `imageUrl`。
- 配图按顺序找：原文里能说明这件事的图（实物、示意图、论文插图）→ 原文的 og:image → 官方新闻稿或论文里的图。不用网站 logo 和通用分享图。实在没有，写 `noImageReason` 说明原因，门禁才放行。
- 旧条目补图：每次运行顺手给最多 5 条没图的旧选题补 `imageUrl`，从最新的补起，直到补完。门禁对旧条目缺图只给警告。
- `category` 只用：`AI`、`半导体`、`科技产品`、`社会生活`、`其他`。待核区 `pending.json` 不限。
- 应填：`source`、`description`、`caveat`、`tags`、`publishedAt`、`updatedAt`、`imageUrl`、`relatedLinks`。
- 写法：`title` 写成观众会问的一个问题。`description` 先讲清楚发生了什么、为什么，再用「拍法：」写怎样拍成一条讲解短视频。`caveat` 写证据来源和边界，哪些没核实。

### 5.2 视觉素材（`visual_items.json` 的 `items[]`）
- 必填：`title`、`source`、`collectedAt`。
- 应填：`category`、`styleFamily`、`previewUrl`、`description`、`tool`、`attribution`、`sourceAuthor`、`publishedAt`、`updatedAt`、`tags`。有公开提示词时填 `prompt` 和 `promptProvenance`，有教程时填 `hasTutorial`、`tutorialUrl`。
- `styleFamily` 只用：`code_video`（代码做的视频）、`uiux`、`model_3d`、`video_model`（AI 视频模型）、`draw`（AI 绘画）、`other`。
- 写法：`description` 以「为什么值得看：」开头，写清楚能学到的做法，不只夸好看。

### 5.3 X 收藏卡片（`x-bookmarks/index.html` 内联数据）
- 必填：`url`、`title`、`date`、`category`。
- 封面用 `coverUrl` + `coverSource` + `coverAlt`。`coverUrl` 必须是 R2 地址，由中转生成；写入方只给 `coverSource`。
- 不写 `coverData`，也不写 base64 图。
- `savedAt`（收藏日）只由 `sync.py` 写，其他写入方不填。

## 6. 日期：发布日和收录日分开写
- `publishedAt` / `date`：原文或原帖的发布日，格式 `YYYY-MM-DD`。查不到就留空，并在 `caveat` 里说明。
- `collectedAt`：我们收录的时刻，ISO 8601 带时区，例如 `2026-12-16T00:40:00Z`。
- `updatedAt`：每次改条目时刷新。文件顶层的 `updatedAt` 每次写入都要刷新。
- 不要用收录日冒充发布日。页面卡片显示「发布 M月D日」，鼠标悬停时显示发布日和收录日。

## 7. 图片（详见 `COVERS.md`）
- 有公开原图：只把原图地址写进图片字段，不下载。
- 没有公开原图：压到长边 ≤ 1600px、单张 ≤ 400KB，放进 `inbox/`。
- 不写 `covers/`、`data/covers/`。这两个目录已经迁到 R2，并已删除。

## 8. 提交
- 推送前先 `git pull --rebase`。两个 agent 写同一组文件，冲突时以 master 为准重新加上自己的条目，再跑一次去重。不删、不覆盖对方的条目。
- 一个提交只做一件事。提交说明写清楚：新增几条选题、几条视觉，改了哪几张卡。
- JSON 保持 2 空格缩进，中文不转义，不重排已有条目。
- 推送前运行 `python3 tools/x-feed/check_portal.py`，退出码必须是 0。它只检查新增或改过的条目，历史条目不会让你过不去。它会拦住：缺字段、重复链接、归档字段不全、往 Fable 5.2 文件写入、仓库存图。
- 提 PR 时，GitHub Action 会自动跑同一个检查。推送到 master 后，Action 会把新图转存到 R2，并提交一个 `relay covers` 提交。下次推送前记得先 `git pull --rebase`。

## 9. 推送前自检
- [ ] `check_portal.py` 通过。
- [ ] 提交说明写了今天的条数；`lastRuns.<你的名字>` 已更新。
- [ ] 新条目都查过重；`check_portal.py` 的「标题很像」警告都逐条确认过。
- [ ] 归档的条目都写了 `archivedAt` 和 `archiveReason`，没有删除任何条目。
- [ ] 没有新增图片文件（`inbox/` 除外），也没有 base64 图。
- [ ] 新条目都有 `publishedAt`；查不到的，在 `caveat` 写了原因。
- [ ] 没有改界面代码，也没有改别的写入方的文件。
- [ ] 仓库、PR 和提交说明里没有用户评语原文。

## 10. 用户口味：先读评价，再找选题
用户在门户里给条目打星、点「多推这类」或「Slop · 少推」、写私人评语。这些数据存在 Cloudflare，不在仓库里。每次运行先读一遍。
- 读法：`curl -s -H "Authorization: Bearer <口味口令>" https://topic-portal-covers.a1486266477.workers.dev/taste`
- 口味口令只读，写在用户给你的那句任务说明里（平台若配了环境变量 `PORTAL_TASTE_KEY`，用它也行）。不写进仓库。没有口令或请求失败时照常运行，在 `lastRuns` 的 `note` 写「口味未读到」。
- 返回 `items[]`，新的在前。字段：`title`、`url`、`category`、`author`、`kind`（news / visual / x）、`stars`（1–5）、`verdict`（`more` 多推 / `less` 少推）、`note`（评语）、`liked`、`saved`、`notInterested`。
- 怎么用：
  - `verdict: "less"`、`notInterested`、`stars ≤ 2`：同角度、同作者、同类写法（如营销式教程合集）不再收。确实重要时，在 `caveat` 写清为什么仍然收。
  - `verdict: "more"`、`stars ≥ 4`、`saved`、`liked`：优先找同方向的新进展和同作者的新作。
  - `note` 是用户原话，比按钮更具体。按它的意思判断，冲突时以 `note` 为准。
- 隐私：仓库是公开的。不要把评语原文、评价清单或口令写进数据文件、PR 描述和提交说明。`lastRuns.note` 只写「参考了 N 条评价」这类计数。
