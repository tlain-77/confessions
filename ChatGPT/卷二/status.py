"""报告卷二和卷三的实际进度，支持未完成字幕的阶段。"""
import argparse,sys,fcntl
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'卷一'))
from common import *
from status import status

def locked(p):
    if not p.exists():return False
    with p.open('a') as f:
        try:fcntl.flock(f,fcntl.LOCK_NB|fcntl.LOCK_EX)
        except BlockingIOError:return True
    return False

def query(ep,active):
    d=work(ep)
    if not (path(ep)/'timing.json').exists():
        return dict(episode=ep,title=str(volume(ep))+CHAPTER[ep],state='整理实录及字幕',audio='准备中',percent=0)
    row=status(ep,active)
    if not (d/'published').exists() and not (d/'assembled').exists() and not (d/'render.log').exists():
        mixed=(d/'verified.m4a').exists()
        checked=(d/'report.json').exists()
        noted=(path(ep)/'notes.md').exists()
        if checked and mixed and (ep not in THIRD or noted):
            row['state']='排队中' if active else '分镜和声音就绪'
        elif checked:
            row['state']='核对逐场记录' if mixed else '校音与混音'
        elif not (path(ep)/'film.js').exists() or not (d/'prove.log').exists():
            row['state']='制作分镜'
        else:
            row['state']='分镜检查'
        if not mixed and ep in THIRD:
            row['audio']='混音待核验' if (d/'mixverify.log').exists() else '校音中' if (d/'mixbuild.log').exists() else '等待混音'
    return row

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--json',action='store_true')
    opt=p.parse_args()
    base=cache_root(SECOND[0])
    busy=locked(base/'job.lock')
    waiting=busy and locked(CACHE/'job.lock')
    groups = (
        (THROUGH_FOUR, 'chapter_three', 'chapter3.lock'),
        (NEXT_TWO, 'chapter_five', 'chapter5.lock'),
        (SIX_SEVEN, 'chapter_seven', 'chapter7.lock'),
        (SIX_EIGHT, 'chapter_eight', 'chapter8.lock'),
        (NINE_TEN, 'chapter_ten', 'chapter10.lock'),
        (END_TWO, 'chapter_end', 'chapter-end.lock'),
        (THIRD, 'volume_three', '../book3/job.lock'),
    )
    locks = {key: locked(base / filename) for _, key, filename in groups}
    active = {ep: locks[key] for episodes, key, _ in groups for ep in episodes}
    rows = [query(ep, active.get(ep, busy)) for ep in BOOKS]
    if opt.json:
        print(json.dumps(dict(running=busy, **locks, waiting_volume_one=waiting, jobs=rows),
                         ensure_ascii=False))
    else:
        print('等待卷一结束' if waiting else '共用队列运行中' if busy else '共用队列已停止')
        for row in rows:print(row['title'],row['state'],row['audio'],str(row['percent'])+'%')
