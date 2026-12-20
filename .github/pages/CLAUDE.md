# .github/pages/
> L2 | 父级: ../../AGENTS.md

assemble.py: 从 Git 跟踪文件和公开 R2 镜像组装 Pages。逐个校验 SHA-256，恢复 JPEG、WebP 与音频同源路径。
media.json: 由博客源码 tools/pages-media.py 生成。记录相对路径、只读地址与内容摘要。

../workflows/pages.yml 在主分支更新或封面中转成功后发布。只使用主分支文件，不载入拉取请求的构建产物。

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
