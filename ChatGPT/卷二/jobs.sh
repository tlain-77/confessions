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
  start|append)
    if [[ $# -ne 0 && ( $# -ne 2 || "$1" != --publish || ! -d "${2:-}/.git" ) ]]; then
      echo '用法 bash 卷二/jobs.sh start 或 append [--publish 数据集仓库目录]' >&2; exit 2
    fi
    if [[ "$action" == start ]];then
      exec 5>"$root/job.lock"
      flock -n 5 || { echo '卷二有任务运行'; exit 0; }
      task=worker
    else
      # 只登记一次续接请求。第三章必须先等共用的卷二锁释放。
      exec 6>"$root/chapter3.lock"
      flock -n 6 || { echo '第三章已在队列中'; exit 0; }
      for ep in 34 35;do
        if [[ ! -s "$root/$ep/assembled" ]];then
          test -s "$root/$ep/verified.m4a" && test -s "$root/$ep/report.json" || {
            echo "请先核对第 $ep 讲混音和分镜" >&2;exit 1;
          }
        fi
      done
      task=next
    fi
    nohup setsid bash 卷二/jobs.sh "$task" "$@" </dev/null >>"$root/run.log" 2>&1 &
    if [[ "$task" == worker ]];then echo "卷二队列已启动 $!";else echo "已登记第三章续接 $!";fi
    ;;
  worker|next)
    if [[ "$action" == next ]];then
      flock -n 6 || exit 1
      exec 5>"$root/job.lock"
      echo "$(date -u +%FT%TZ) 第三章等待前四讲"
      flock 5
      required=assembled
      if [[ ${1:-} == --publish ]];then required=published;fi
      for ep in 30 31 32 33;do
        test -s "$root/$ep/$required" || { echo "前四讲未全部通过 $required，暂停第三章" >&2;exit 1; }
      done
      unset BOOK2_PREVIOUS
      if [[ ${RECYCLE_VERIFIED:-0} == 1 && "$required" == published ]];then
        python3 卷二/reclaim.py 33 "$2"
      fi
      group=(34 35 36 37)
      last=37
    else
      flock -n 5 || exit 1
      group=(30 31 32 33)
      last=33
    fi
    if [[ -e .work/book/job.lock ]];then
      echo "$(date -u +%FT%TZ) 等待卷一释放资源"
      flock .work/book/job.lock true
      if [[ -e .work/book/run.log && ! -s .work/book/27/published ]];then
        echo '卷一意外中止，先检查卷一队列' >&2; exit 1
      fi
    fi
    for ep in "${group[@]}";do
      d="$root/$ep"
      if [[ -s "$d/published" ]];then
        if [[ ${RECYCLE_VERIFIED:-0} == 1 && "$ep" != "$last" && ${1:-} == --publish ]];then
          python3 卷二/reclaim.py "$ep" "$2"
        fi
        continue
      fi
      if [[ ! -s "$d/assembled" ]];then
        if [[ "$action" == next && ( ! -s "$d/report.json" || ! -s "$d/verified.m4a" ) ]];then
          echo "$(date -u +%FT%TZ) 第 $ep 讲尚未完成分镜或混音，停止于此，备齐后可再次 append"
          exit 0
        fi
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
        if [[ ${RECYCLE_VERIFIED:-0} == 1 && "$ep" != "$last" ]];then
          python3 卷二/reclaim.py "$ep" "$2"
        fi
      fi
    done
    ;;
  *) echo '用法 bash 卷二/jobs.sh start、append 或 status' >&2;exit 2 ;;
esac
