#!/usr/bin/env bash
# 从 ChatGPT 执行。默认本地制作。只有 start --publish /本地/数据集 才会推送。
set -euo pipefail
cd "$(dirname "$0")/.."
queue=.work/book
mkdir -p "$queue"
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 PYTHONUNBUFFERED=1
action=${1:-status}
shift || true
case "$action" in
 status) exec python3 卷一/status.py "$@" ;;
 start)
  if [[ $# -ne 0 && ( $# -ne 2 || "$1" != --publish || ! -d "${2:-}/.git" ) ]]; then
   echo '用法 bash 卷一/jobs.sh start [--publish 数据集仓库路径]' >&2; exit 2
  fi
  exec 5>"$queue/job.lock"
  flock -n 5 || { echo '已有任务运行中'; exit 0; }
  nohup setsid bash 卷一/jobs.sh worker "$@" </dev/null >>"$queue/run.log" 2>&1 &
  echo "已启动，进程 $!。使用 bash 卷一/jobs.sh status 查看进度。"
  ;;
 worker)
  flock -n 5 || exit 1
  for ep in 25 26 27; do
   d="$queue/$ep"
   if [[ -s "$d/published" ]]; then continue; fi
   if [[ ! -s "$d/assembled" ]];then
    test -s "$d/verified.m4a" || { echo "第 $ep 讲未完成声音检查"; exit 1; }
    echo "$(date -u +%T) $ep 开始"
    python3 卷一/director.py "$ep" prove >"$d/prove.log" 2>&1
    python3 卷一/director.py "$ep" render >>"$d/render.log" 2>&1
    echo "$(date -u +%T) $ep 渲染完成"
   fi
   bash 卷一/jobs.sh finish "$ep" "$@" >>"$d/publish.log" 2>&1
   echo "$(date -u +%T) $ep 已完成"
  done
  ;;
 finish)
  ep=$1; shift
  [[ "$ep" =~ ^(25|26|27)$ ]] || exit 2
  d="$queue/$ep"
  if [[ ! -s "$d/assembled" ]]; then
   echo "合成与解码 $ep"
   python3 卷一/finish.py "$ep"
  fi
  if [[ $# -eq 2 && "$1" == --publish ]]; then
   echo "开始上传 $ep"
   for retry in 1 2 3 4; do
    if python3 卷一/publish.py "$ep" --repo "$2" --push; then break; fi
    sleep "$((retry*30))"
   done
   test -s "$d/published"
  fi
  ;;
 *) echo '使用 start 或 status' >&2; exit 2 ;;
esac
