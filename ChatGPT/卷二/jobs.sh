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
  start|append|fifth|seventh|eighth)
    if [[ $# -ne 0 && ( $# -ne 2 || "$1" != --publish || ! -d "${2:-}/.git" ) ]]; then
      echo '用法 bash 卷二/jobs.sh start、append、fifth、seventh 或 eighth [--publish 数据集仓库目录]' >&2; exit 2
    fi
    if [[ "$action" == start ]];then
      exec 5>"$root/job.lock"
      flock -n 5 || { echo '卷二有任务运行'; exit 0; }
      task=worker
    else
      # 同一批只登记一次。单独持有登记锁，渲染前还需取得共用锁。
      if [[ "$action" == eighth ]];then
        exec 6>"$root/chapter8.lock"
        task=next8
        ready=(42 43)
      elif [[ "$action" == seventh ]];then
        exec 6>"$root/chapter7.lock"
        task=next7
        ready=(40 41)
      elif [[ "$action" == fifth ]];then
        exec 6>"$root/chapter5.lock"
        task=next5
        ready=(38 39)
      else
        exec 6>"$root/chapter3.lock"
        task=next
        ready=(34 35)
      fi
      flock -n 6 || { echo '本批已在队列中';exit 0; }
      for ep in "${ready[@]}";do
        if [[ ! -s "$root/$ep/assembled" ]];then
          test -s "$root/$ep/verified.m4a" && test -s "$root/$ep/report.json" || {
            echo "请先核对第 $ep 讲混音和分镜" >&2;exit 1;
          }
        fi
      done
    fi
    nohup setsid bash 卷二/jobs.sh "$task" "$@" </dev/null >>"$root/run.log" 2>&1 &
    echo "已登记卷二任务 $task $!"
    ;;
  worker|next|next5|next7|next8)
    if [[ "$action" != worker ]];then
      flock -n 6 || exit 1
      if [[ "$action" == next8 ]];then
        group=(42 43)
        previous=(30 31 32 33 34 35 36 37 38 39 40 41)
      elif [[ "$action" == next7 ]];then
        group=(40 41)
        previous=(30 31 32 33 34 35 36 37 38 39)
      elif [[ "$action" == next5 ]];then
        group=(38 39)
        previous=(30 31 32 33 34 35 36 37)
      else
        group=(34 35 36 37)
        previous=(30 31 32 33)
      fi
      last=${group[-1]}
      exec 5>"$root/job.lock"
      echo "$(date -u +%FT%TZ) 第 ${group[0]} 讲等待前一组"
      flock 5
      required=assembled
      if [[ ${1:-} == --publish ]];then required=published;fi
      for ep in "${previous[@]}";do
        test -s "$root/$ep/$required" || { echo "前一组第 $ep 讲未通过 $required，暂停" >&2;exit 1; }
      done
      unset BOOK2_PREVIOUS
      if [[ ${RECYCLE_VERIFIED:-0} == 1 && "$required" == published ]];then
        python3 卷二/reclaim.py "${previous[-1]}" "$2"
      fi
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
        if [[ "$action" != worker && ( ! -s "$d/report.json" || ! -s "$d/verified.m4a" ) ]];then
          echo "$(date -u +%FT%TZ) 第 $ep 讲尚未完成分镜或混音，停止于此，备齐后可继续原批次"
          exit 0
        fi
        test -s "$d/verified.m4a" || { echo "缺少混音 $ep" >&2;exit 1; }
        if [[ "$action" == next5 || "$action" == next7 || "$action" == next8 ]];then
          python3 卷二/prepare.py "$ep" sound >"$d/audio-check.log" 2>&1
        fi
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
  *) echo '用法 bash 卷二/jobs.sh start、append、fifth、seventh、eighth 或 status' >&2;exit 2 ;;
esac
