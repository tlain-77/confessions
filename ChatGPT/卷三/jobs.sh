#!/usr/bin/env bash
# 与卷二共用一个渲染及发布锁。没有 --publish 时仅生成本地成片。
set -euo pipefail
cd "$(dirname "$0")/.."
case "${1:-status}" in
  status) shift || :; exec bash 卷二/jobs.sh status "$@" ;;
  start) shift; exec bash 卷二/jobs.sh book3 "$@" ;;
  *) echo '用法 bash 卷三/jobs.sh status [--json] 或 start [--publish 数据集仓库目录]' >&2; exit 2 ;;
esac
