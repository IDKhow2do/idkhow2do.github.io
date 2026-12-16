# topic-portal 图片规范（给所有写入方）

状态：已上线。存量 1,824 张图已迁到 R2，仓库内的图片已删除。GitHub Action `.github/workflows/portal-covers.yml` 监听推送，自动中转。

适用对象：远程 Topic monitor、云端 bot（OpenAI / Grok 等）、本机 `tools/x-feed`，以及任何往 `topic-portal/data/*.json` 写条目的程序或人。

## 1. 一句话
**仓库只存文字，图片只进 Cloudflare R2。** 写入方不需要 Cloudflare 凭据。上传由中转（relay）统一完成。

## 2. 为什么
- 迁移前，`covers/` 加 `data/covers/` 共 1,824 张图，约 225 MB，其中 `data/covers/` 整目录是 `covers/` 的重复副本。
- 当时每月新增约 60 MB。照此速度，约 14 个月后会超过 GitHub 建议的 1 GB 仓库上限。
- 图片一旦提交，删掉也会永久留在 git 历史里。克隆和 Pages 构建会越来越慢。
- R2 免费额度：10 GB 存储，出口流量免费。`tools/x-feed` 的 199 张封面压成 webp 后只占 7.1 MB。

## 3. 写入方怎么做

### 3.1 有公开原图（绝大多数情况）
- 把原图地址直接写进 `previewUrl` / `imageUrl`。例如 `https://pbs.twimg.com/media/xxx.jpg`、论文插图、`og:image`。
- 不下载，不压缩，不提交图片文件。
- 页面会先直接显示原图。中转完成后，页面自动换成 R2 上的副本，原图失效也不影响。

### 3.2 没有公开原图（截图、生成图、要登录才能看的图）
- 把文件放进 `topic-portal/inbox/`，文件名用 `<日期><序号>-<短名>.<jpg|png|webp>`。例如 `20261215a-uh-wafer.jpg`。
- `previewUrl` 写成 `https://blog.maequeen.top/topic-portal/inbox/<文件名>`。
- 能压缩就先压：长边 ≤ 1600 px，单张 ≤ 400 KB。这类图在历史里会留一份，所以要小。
- 中转上传后会删除 inbox 里的文件。写入方不要再引用这个路径做别的用途。

### 3.3 禁止
- 不再写入 `covers/`、`data/covers/`。这两个目录已迁到 R2 并删除；`check_portal.py` 会拦截。
- 不写 base64 内联图（`coverData`、`data:` URL）。
- 不提交 SVG、GIF 动图、视频。视频只写链接字段 `videoUrl`。
- 不改 `data/cover_map.json`。它只归中转写。

## 4. 中转（relay）做什么
- 命令：`python3 tools/x-feed/relay.py [--dry-run] [--prune]`。`--prune` 会删除已进 R2 的仓库图片。
- 触发：推送到 master 并改到 `topic-portal/data/**`、`inbox/**`、`covers/**` 或 x-bookmarks 页面时，Action 自动跑 `relay.py --prune` 并把结果提交回来。PR 只跑 `check_portal.py` 门禁。本机也能手动跑。
- 步骤：
  1. 扫描所有条目的 `previewUrl` / `imageUrl`，找出还没进 R2 的地址。
  2. 下载：只接受 http(s)，用浏览器 UA，超时 20 秒，上限 15 MB，`content-type` 必须是 `image/*`。
  3. 重新编码为 webp：长边 ≤ 960×1600，质量 75，只缩不放。重编码会清掉 EXIF 和夹带内容。
  4. 上传到 R2，键为 `covers/portal/<sha1(原图内容) 前 16 位>.webp`。同一张图换了地址也只存一份。
  5. 在 `data/cover_map.json` 的 `map` 里记一行：`规范化原地址 → R2 键`。站内地址统一写成 `https://blog.maequeen.top/topic-portal/...`。
  6. 带 `--prune` 时，删除已上传的仓库图片（含 inbox）。
  7. 一次提交：`relay covers: +N`。推送前先 `git pull --rebase`。
- x-bookmarks 卡片里遗留的 base64 封面，也由中转改成 `coverUrl`。
- 下载失败的地址记在 `cover_map.json` 的 `failed` 里，带时间和原因，24 小时后重试，最多 3 次。
- 中转不改写入方的 JSON。一个文件只归一个写入方。

## 5. 页面怎么用
- 页面加载 `data/cover_map.json`。
- 显示图片时取 `cover_map[原地址] ?? 原地址`。
- 图片加载失败时，回退到文字封面。

## 6. 凭据
- 中转不用 Cloudflare 账号令牌。它调用 Worker 的 `PUT /covers/<源>/<键>.webp`，只能写 `covers/` 下的 webp，单张不超过 3 MB，文件头必须是 WEBP。
- 上传口令是随机生成的，存在三处：Worker secret `UPLOAD_TOKEN`、GitHub Secret `COVER_UPLOAD_TOKEN`、本机 `~/.config/x-feed/upload-token`（600 权限）。
- 写入方和云端 bot 拿不到任何口令，也不需要。

## 7. 存量迁移
- 已完成：去重后 1,615 个 webp 进 R2，共 2,169 个地址有映射。逐个 HEAD 检查都返回 200。
- 13 个外链原图本身已失效（404/403），记录在 `failed` 里，页面照旧回退到文字封面。
- git 历史里的约 173 MB 仍在。要真正瘦身，需要改写历史并强推，必须另行确认后再做。

## 8. 写入方检查清单
- [ ] 新条目的图片字段是公开原图地址，或 `topic-portal/inbox/` 下的地址。
- [ ] 本次提交没有新增 `covers/`、`data/covers/` 文件。
- [ ] inbox 里的图长边 ≤ 1600 px，单张 ≤ 400 KB。
- [ ] 没有 base64 图、SVG、视频文件。
