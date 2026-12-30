#!/usr/bin/env bash
# 在 ChatGPT 下运行。默认只做本地成片，显式 --publish 后逐讲发布到对应卷目录。
set -euo pipefail
cd "$(dirname "$0")/.."
root=.work/book2
mkdir -p "$root"
action=${1:-status}
shift || :
root2=$root
book=卷二
if [[ "$action" == book3 || "$action" == nextbook3 ]];then
  root=.work/book3
  mkdir -p "$root"
  book=卷三
fi
root2=$root
book=卷二
if [[ "$action" == book3 || "$action" == nextbook3 ]];then
  root=.work/book3
  mkdir -p "$root"
  book=卷三
fi
root2=$root
book=卷二
if [[ "$action" == book3 || "$action" == nextbook3 ]];then
  root=.work/book3
  mkdir -p "$root"
  book=卷三
fi
root2=$root
book=卷二
if [[ "$action" == book3 || "$action" == nextbook3 ]];then
  root=.work/book3
  mkdir -p "$root"
  book=卷三
fi
root2=$root
book=卷二
if [[ "$action" == book3 || "$action" == nextbook3 ]];then
  root=.work/book3
  mkdir -p "$root"
  book=卷三
fi
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 PYTHONUNBUFFERED=1
case "$action" in
  status) exec python3 卷二/status.py "$@" ;;
  start|append|fifth|seventh|eighth|tenth|end|book3)
    if [[ $# -ne 0 && ( $# -ne 2 || "$1" != --publish || ! -d "${2:-}/.git" ) ]]; then
      echo '用法 bash 卷二/jobs.sh start、append、fifth、seventh、eighth、tenth、end 或 book3 [--publish 数据集仓库目录]' >&2; exit 2
    fi
    if [[ "$action" == start ]];then
      exec 5>"$root2/job.lock"
      flock -n 5 || { echo '卷二有任务运行'; exit 0; }
      task=worker
    else
      # 同一批只登记一次。单独持有登记锁，渲染前还需取得共用锁。
      if [[ "$action" == book3 ]];then
        exec 6>"$root/job.lock"
        task=nextbook3
        # 后续篇目还在校音时允许先做已定稿的第一篇。交接时逐讲复核。
        ready=()
        for ep in {47..51};do
          donefile=assembled
          if [[ ${1:-} == --publish ]];then donefile=published;fi
          if [[ ! -s "$root/$ep/$donefile" ]];then ready=("$ep");break;fi
        done
        if [[ ${#ready[@]} == 0 ]];then echo '本批已处理';exit 0;fi
      elif [[ "$action" == book3 ]];then
        exec 6>"$root/job.lock"
        task=nextbook3
        ready=(47 48 49 50 51)
      elif [[ "$action" == book3 ]];then
        exec 6>"$root/job.lock"
        task=nextbook3
        ready=(47 48 49 50 51)
      elif [[ "$action" == book3 ]];then
        exec 6>"$root/job.lock"
        task=nextbook3
        ready=(47 48 49 50 51)
      elif [[ "$action" == book3 ]];then
        exec 6>"$root/job.lock"
        task=nextbook3
        ready=(47 48 49 50 51)
      elif [[ "$action" == end ]];then
        exec 6>"$root/chapter-end.lock"
        task=nextend
        ready=(46)
      elif [[ "$action" == tenth ]];then
        exec 6>"$root/chapter10.lock"
        task=next10
        ready=(44 45)
      elif [[ "$action" == eighth ]];then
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
    echo "已登记${book}任务 $task $!"
    ;;
  worker|next|next5|next7|next8|next10|nextend|nextbook3)
    if [[ "$action" != worker ]];then
      flock -n 6 || exit 1
      if [[ "$action" == nextbook3 ]];then
        group=(47 48 49 50 51)
        previous=({30..46})
      elif [[ "$action" == nextbook3 ]];then
        group=(47 48 49 50 51)
        previous=({30..46})
      elif [[ "$action" == nextbook3 ]];then
        group=(47 48 49 50 51)
        previous=({30..46})
      elif [[ "$action" == nextbook3 ]];then
        group=(47 48 49 50 51)
        previous=({30..46})
      elif [[ "$action" == nextbook3 ]];then
        group=(47 48 49 50 51)
        previous=({30..46})
      elif [[ "$action" == nextend ]];then
        group=(46)
        previous=(30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45)
      elif [[ "$action" == next10 ]];then
        group=(44 45)
        previous=(30 31 32 33 34 35 36 37 38 39 40 41 42 43)
      elif [[ "$action" == next8 ]];then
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
      exec 5>"$root2/job.lock"
      echo "$(date -u +%FT%TZ) 第 ${group[0]} 讲等待前一组"
      flock 5
      required=assembled
      if [[ ${1:-} == --publish ]];then required=published;fi
      for ep in "${previous[@]}";do
        test -s "$root2/$ep/$required" || { echo "前一组第 $ep 讲未通过 $required，暂停" >&2;exit 1; }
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
        if [[ "$action" == nextbook3 && ! -s "卷三/$ep/notes.md" ]];then
          echo "$(date -u +%FT%TZ) 第 $ep 讲尚未核对逐场记录，暂停交接"
          exit 0
        fi
        test -s "$d/verified.m4a" || { echo "缺少混音 $ep" >&2;exit 1; }
        if [[ "$action" == nextbook3 || "$action" == next5 || "$action" == next7 || "$action" == next8 || "$action" == next10 || "$action" == nextend ]];then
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
        if [[ ${BOOK_PROGRESS:-0} == 1 && $ep -ge 44 ]];then
          python3 卷二/progress.py "$ep" --repo "$2" --push >>"$d/github.log" 2>&1 ||
            echo "$(date -u +%FT%TZ) $ep 进度同步需复核"
        fi
        if [[ ${RECYCLE_VERIFIED:-0} == 1 && "$ep" != "$last" ]];then
          python3 卷二/reclaim.py "$ep" "$2"
        fi
      fi
    done
    ;;
  *) echo '用法 bash 卷二/jobs.sh start、append、fifth、seventh、eighth、tenth、end、book3 或 status' >&2;exit 2 ;;
esac
