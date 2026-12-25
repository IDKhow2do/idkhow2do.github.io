# tools/x-feed — X 收藏增量同步、五星打分、门户图片中转与写入门禁

父级：仓库根 `AGENTS.md`（尚无 L1 地图）。服务对象：`topic-portal/`（见 `topic-portal/CLAUDE.md`）。

## 成员
- `sync.py`：唯一入口 CLI（collect / covers / publish / all / ratings），增量写台账和页面内联数据，拉打分到本机。
- `daily-sync.sh`：本机日更入口。检查工作区干净 → pull → `sync.py all` → 门禁 → 只提交 `x_feed.json` 和收藏页 → 推送 master。`--no-push` 只试跑。日志在 `~/Library/Logs/x-feed-sync.log`，结束时弹系统通知。桌面「同步 X 收藏.command」和本机 launchd 任务 `com.idkhow2do.x-feed-sync`（每天 20:00 本机时间，睡眠错过则唤醒后补跑）都只调用它。页面没变时丢弃台账的同步时间改动，不产生空提交。`git pull` 和 `git push` 最多试 3 次。开始时补推遗留的同步提交（仅限标题为「X 收藏同步：」且只改这两个文件的提交，混有其他未推送提交则停下）。任何非正常退出都写 `~/Looper/todos/x-feed-sync-failed.md`，下次成功后标记完成。
- `relay.py`：门户图片中转 CLI（`--dry-run` / `--prune`）。扫描数据 JSON 的 `imageUrl`/`previewUrl`、仓库图片和 x-bookmarks 的 base64 封面，压成 webp 后用 `wrangler r2 bulk put` 上传，写 `topic-portal/data/cover_map.json`。复用 `sync.py` 的 `compress`。
- `check_portal.py`：写入门禁 CLI。对照 `origin/master` 只检查新增或改过的条目，另外整体检查仓库图片、base64 图和 x-bookmarks 的 CSP 哈希，并拦截 `tools/` 下 shell 脚本里紧跟中文或全角符号的裸 `$var`。去重：新条目与四个数据文件同链接即报错（`canon()` 去跟踪参数、X 帖子归一为 x:id），写了 `sourceReuse` 的放行；标题字二元组相似度 ≥ 0.45 只警告。新条目链接指向聚合站（xfeed.ai、xbangdan.com）报错，要求写原始出处。还校验归档字段，并冻结 `fable52_videos.json`。`news_topics.json` 新条目缺 `imageUrl` 且没写 `noImageReason` 报错，旧条目缺图只警告。有错误时退出码 1。
- `worker/src/index.js`：Cloudflare Worker。`GET/HEAD /covers/<source>/<id>.webp` 读封面；`PUT` 同路径用 `UPLOAD_TOKEN` 上传 webp（只给中转用）；`GET/PUT /ratings` 读写打分，`GET/PUT /marks` 读写赞 / 收藏 / 不感兴趣和私人评价（verdict more/less、评语 ≤500 字），两者都用 `RATING_TOKEN` 校验；`GET /taste` 合并打分和标记，只列有信号的条目，给 Muse / Dots 读用户口味，`AGENT_TOKEN`（只读）或 `RATING_TOKEN` 均可。
- `worker/wrangler.toml`：Worker 名 `topic-portal-covers`。R2 绑定 `COVERS` → 桶 `topic-portal-covers`；D1 绑定 `DB` → 库 `topic-portal-feed`。
- `worker/migrations/0001_ratings.sql`：D1 表 `ratings`（item_key 主键，stars 1–5）。
- `worker/migrations/0002_marks.sql`：D1 表 `marks`（item_key 主键，url 原始地址，kind news/visual，liked/saved/nope 0–1）。取消写 0 不删行。
- `worker/migrations/0003_marks_verdict.sql`：`marks` 加 `verdict`（''/more/less）和 `note` 两列。
- `.gitignore`：忽略 wrangler 和 Python 缓存。

## 数据流
1. collect：ego lite 登录态打开 X 收藏页滚动。连续 8 条已知（台账 + 页面 + 旧 bookmarks.json）即停。结果写 `topic-portal/data/x_feed.json`。
2. covers：挑首图（大图）或外链卡片图 → Pillow 压成 webp（≤960×1600，q75，只缩不放）→ 经 Worker `PUT` 上传（上传口令同 relay）。没有口令时退回 `wrangler r2 object put`，一次只跑一个，避免 npx 缓存冲突。
3. publish：台账条目写入 `x-bookmarks/index.html` 的 `published-collection`，按 URL 去重。
4. 打分：页面点星 → 先记 localStorage → 有口令时 `PUT /ratings` 进 D1。打开页面时 `GET /ratings` 以服务端为准，未同步的本地改动补推。
5. ratings：`sync.py ratings` 拉全部打分到 `~/.cache/x-feed/ratings.json`，作推荐引擎输入。
6. 收藏日：X 不提供收藏时间。台账记录 `last_run_at`；新条目记 `saved_after` 为上次同步时间，publish 时写 `savedAt` 为发现日（上海时区）。首轮回填的条目没有下界，所以不写 `savedAt`。
7. relay：门户所有图片进 R2，键为 `covers/portal/<内容 sha1 前 16 位>.webp`，按内容去重。优先经 Worker PUT 上传（`COVER_UPLOAD_TOKEN` 环境变量或 `~/.config/x-feed/upload-token`），都没有时退回 wrangler。
8. CI：仓库根目录 `.github/workflows/portal-covers.yml`。PR 跑 `check_portal.py`，基线是 PR 的目标分支；推送到 master 跑 `relay.py --prune` 并提交回来，然后用推送前的提交作基线再跑一次门禁。

## 与页面的契约
- 卡片字段 `coverUrl` 必须来自 `COVER_ORIGIN`。页面 `cleanCover()` 只认这个源的 webp。
- 页面 CSP：`img-src` 与 `connect-src` 都要包含 Worker 源。改页面内联脚本或样式后，重算 `script-src` / `style-src` 的 sha256。
- 打分键 = 页面 `canonical(url)`：X 帖子为 `x:<id>`，其余为规范化 URL。0 星表示删除。
- 口令：Worker secret `RATING_TOKEN`；本机副本 `~/.config/x-feed/rating-token`（600）。独立打开存页面 localStorage；门户沙箱 iframe 无 localStorage，由门户 `app.js` 代存（`topicPortal.ratingKey.v1`），经 `topic-bookmarks-layout` 消息下发。
- 本工具写的卡片 `evidence` 以「收藏原文摘录」开头。publish 只重建这类卡片。人工整理后改掉 evidence，即脱离同步。
- 只读口味口令：Worker secret `AGENT_TOKEN`；本机副本 `~/.config/x-feed/agent-token`（600）。写在给 Muse / Dots 的一句话任务说明里（见 `topic-portal/PROMPTS.md` 开头），读不了 `/ratings`、`/marks`，也写不了任何东西。
- 打分、标记和评语是私人数据：只在 D1 和本机缓存，不写进公开仓库。agent 读到后也不得写进仓库（见 `topic-portal/AGENTS.md` 第 10 节）。

## 依赖
- 本机：ego lite（`ego-browser` 在 PATH），Python 3 + Pillow，`npx wrangler`（已登录）。
- 远程 Topic monitor 不写本模块的文件，也不写 `x_feed.json`。
- 图片规范见 `topic-portal/COVERS.md`：仓库不存图，统一进 R2。
- monitor 管的文件不由本工具写：`news_topics.json`、`pending.json`、`visual_items.json`、`covers/`。
