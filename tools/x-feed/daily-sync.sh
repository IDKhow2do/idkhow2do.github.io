#!/bin/bash
# ============================================================================
# [INPUT]: 依赖 sync.py（ego lite 登录态采集 X 收藏、封面传 R2、写页面）、check_portal.py（门禁）、git 推送权限
# [OUTPUT]: 一次完整的「X 收藏 → 门户」日更：补推遗留的同步提交，有新收藏就提交并推送 master；失败时建 Looper 待办，成功后关闭
# [POS]: tools/x-feed 的本机日常入口；桌面「同步 X 收藏.command」和定时任务都只调它
# [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
#
# 用法：bash tools/x-feed/daily-sync.sh            正常同步并推送
#       bash tools/x-feed/daily-sync.sh --no-push  只同步到本地，不提交不推送（试跑用）
# ============================================================================
set -euo pipefail

# 双击和定时任务拿不到交互 shell 的 PATH，这里补齐 ego-browser / node / npx
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
LOG="$HOME/Library/Logs/x-feed-sync.log"
PAGE="topic-portal/x-bookmarks/index.html"
LEDGER="topic-portal/data/x_feed.json"
PUSH=1
[[ "${1:-}" == "--no-push" ]] && PUSH=0

mkdir -p "$(dirname "$LOG")"
exec > >(tee -a "$LOG") 2>&1
echo "=== $(date '+%F %T') X 收藏同步开始 ==="

notify() { osascript -e "display notification \"$1\" with title \"X 收藏同步\"" >/dev/null 2>&1 || true; }
fail() { REASON="$1"; echo "✗ $1"; notify "$1"; exit 1; }

# ---------------------------------------------------------------- 失败待办
# 用 OK 标记而不是 $?：macOS bash 3.2 因 set -u 崩溃时，EXIT trap 里的 $? 可能是 0
TODO="$HOME/Looper/todos/x-feed-sync-failed.md"
OK=0
REASON="脚本意外退出"
report() {
  set +e
  if [[ "$OK" == 1 ]]; then
    [[ -f "$TODO" ]] && sed -i '' 's/^status: open$/status: done/' "$TODO"
    return 0
  fi
  [[ -d "$(dirname "$TODO")" ]] || exit 1
  if [[ -f "$TODO" ]]; then
    sed -i '' 's/^status: done$/status: open/' "$TODO"
  else
    printf '%s\n' '---' 'status: open' 'from: codex' "project: ${REPO}" \
      'needs: X 收藏同步失败了，看最后一条记录，让 agent 处理或自己重跑。' '---' \
      '# X 收藏同步失败' '' \
      "双击桌面「同步 X 收藏.command」可重跑。成功后本条自动标记完成。日志：${LOG}" '' '## Replies' > "$TODO"
  fi
  printf -- '- %s codex: %s\n' "$(date '+%F %H:%M')" "$REASON" >> "$TODO"
  exit 1
}
trap report EXIT

# 连 GitHub 偶发 TLS 断开：最多试 3 次
retry() { local try; for try in 1 2 3; do "$@" && return 0; (( try == 3 )) || sleep $(( try * 5 )); done; return 1; }
# rebase 冲突时撤销，不把仓库留在半途
pull() { git pull --rebase --quiet origin master || { git rebase --abort >/dev/null 2>&1; return 1; }; }

cd "$REPO"

# ---------------------------------------------------------------- 1. 工作区必须干净
# 不替你处理别的改动：有未提交的东西就停下，避免把半成品推上线
branch="$(git rev-parse --abbrev-ref HEAD)"
[[ "$branch" == "master" ]] || fail "当前在分支 ${branch}，请先切回 master"
[[ -z "$(git status --porcelain)" ]] || fail "仓库有未提交的改动，先处理再同步"

# ---------------------------------------------------------------- 2. 拉最新（Muse / Dots 可能刚推过）
retry pull || fail "git pull 失败，看日志：$LOG"

# 上次推送失败会留下本地提交。只补推本脚本生成的；混有别的提交就停下
if [[ "$PUSH" == 1 && -n "$(git rev-list origin/master..HEAD)" ]]; then
  others="$(git log --format=%s origin/master..HEAD | grep -v '^X 收藏同步：' || true)"
  files="$(git log --format= --name-only origin/master..HEAD | grep -v -x -e "$PAGE" -e "$LEDGER" || true)"
  [[ -z "$others" && -z "$files" ]] || fail "本地有非同步的未推送提交，先处理再同步"
  python3 tools/x-feed/check_portal.py || fail "门禁没通过，遗留的同步提交未推送，看日志：$LOG"
  retry git push --quiet origin master || fail "补推遗留提交失败，看日志：$LOG"
  echo "✓ 已补推上次遗留的同步提交"
fi

count() { python3 - "$PAGE" <<'PY'
import json, re, sys
s = open(sys.argv[1], encoding="utf-8").read()
m = re.search(r'<script type="application/json" id="published-collection">(.*?)</script>', s, re.S)
print(len(json.loads(m.group(1))["items"]))
PY
}
before="$(count)"

# ---------------------------------------------------------------- 3. 采集 → 封面 → 写页面
python3 tools/x-feed/sync.py all || fail "sync.py 失败（ego lite 没开或 X 没登录？），看日志：$LOG"
after="$(count)"
added=$(( after - before ))

# 页面没变时，台账里只有「上次同步时间」在变：丢弃它，不为它单独提交
if git diff --quiet -- "$PAGE"; then
  git checkout --quiet -- "$LEDGER"
fi
if [[ -z "$(git status --porcelain)" ]]; then
  echo "✓ 没有新收藏，什么都没改"
  notify "没有新收藏"
  OK=1
  exit 0
fi

# ---------------------------------------------------------------- 4. 门禁
python3 tools/x-feed/check_portal.py || fail "门禁没通过，改动留在本地未提交，看日志：$LOG"

if [[ "$PUSH" == 0 ]]; then
  echo "✓ 试跑完成：新增 $added 条，改动留在本地（未提交）"
  git status --short
  OK=1
  exit 0
fi

# ---------------------------------------------------------------- 5. 只提交本脚本负责的两个文件
git add "$PAGE" "$LEDGER"
leftover="$(git status --porcelain | grep -v '^M ' || true)"
[[ -z "$leftover" ]] || fail "出现预期外的改动，已停下：$leftover"
if (( added > 0 )); then what="新增 $added 条"; else what="补全已有收藏（封面等）"; fi
git commit --quiet -m "X 收藏同步：${what}（$(date '+%F')）"
retry pull || fail "推送前 rebase 冲突，看日志：$LOG"
retry git push --quiet origin master || fail "git push 失败，看日志：$LOG"

echo "✓ 已推送：${what}，约 1 分钟后线上可见"
notify "${what}，已推送上线"
OK=1
