#!/usr/bin/env bash
# 在 ChatGPT 下运行。默认只做本地成片，显式 --publish 后逐讲发布到卷二。
set -euo pipefail
cd "$(dirname "$0")/.."
root=.work/book2
mkdir -p "$root"
action=${1:-status}
shift || :
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 PYTHONUNBUFFERED=1
case "$action" in
  status) exec python3 卷二/status.py "$@" ;;
  start)
    if [[ $# -ne 0 && ( $# -ne 2 || "$1" != --publish || ! -d "${2:-}/.git" ) ]]; then
      echo '用法 bash 卷二/jobs.sh start [--publish 数据集仓库目录]' >&2; exit 2
    fi
    exec 5>"$root/job.lock"
    flock -n 5 || { echo '卷二有任务运行'; exit 0; }
    nohup setsid bash 卷二/jobs.sh worker "$@" </dev/null >>"$root/run.log" 2>&1 &
    echo "卷二队列已启动 $!"
    ;;
  worker)
    flock -n 5 || exit 1
    if [[ -e .work/book/job.lock ]];then
      echo "$(date -u +%FT%TZ) 等待卷一释放资源"
      flock .work/book/job.lock true
      if [[ -e .work/book/run.log && ! -s .work/book/27/published ]];then
        echo '卷一意外中止，先检查卷一队列' >&2; exit 1
      fi
    fi
    for ep in 30 31 32 33;do
      d="$root/$ep"
      if [[ -s "$d/published" ]];then
        if [[ ${RECYCLE_VERIFIED:-0} == 1 && "$ep" != 33 && ${1:-} == --publish ]];then
          python3 卷二/reclaim.py "$ep" "$2"
        fi
        continue
      fi
      if [[ ! -s "$d/assembled" ]];then
        test -s "$d/verified.m4a" || { echo "缺少混音 $ep" >&2;exit 1; }
        echo "$(date -u +%FT%TZ) 分镜检查 $ep"
        python3 卷二/director.py "$ep" prove >"$d/prove.log" 2>&1
        python3 卷二/audit.py "$ep" >>"$d/prove.log" 2>&1
        echo "$(date -u +%FT%TZ) 开始渲染 $ep"
        python3 卷二/director.py "$ep" render >>"$d/render.log" 2>&1
        echo "$(date -u +%FT%TZ) 渲染完成 $ep"
        echo "合成与解码 $ep" >>"$d/publish.log"
        python3 卷一/finish.py "$ep" >>"$d/publish.log" 2>&1
        echo "$(date -u +%FT%TZ) 已核对本地成片 $ep"
      fi
      if [[ ${1:-} == --publish ]];then
        echo "开始上传 $ep" >>"$d/publish.log"
        for retry in 1 2 3 4;do
          if python3 卷一/publish.py "$ep" --repo "$2" --push >>"$d/publish.log" 2>&1;then break;fi
          sleep "$((retry*30))"
        done
        test -s "$d/published"
        echo "$(date -u +%FT%TZ) 发布并回读校验完成 $ep"
        if [[ ${RECYCLE_VERIFIED:-0} == 1 && "$ep" != 33 ]];then
          python3 卷二/reclaim.py "$ep" "$2"
        fi
      fi
    done
    ;;
  *) echo '用法 bash 卷二/jobs.sh start 或 status' >&2;exit 2 ;;
esac
