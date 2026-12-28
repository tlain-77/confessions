"""报告各卷二片目的实际进度，支持未完成字幕的阶段。"""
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
        return dict(episode=ep,title='卷二'+CHAPTER[ep],state='整理实录及字幕',audio='准备中',percent=0)
    row=status(ep,active)
    if not (d/'published').exists() and not (d/'assembled').exists() and not (d/'render.log').exists():
        if (d/'report.json').exists() and (d/'verified.m4a').exists():row['state']='排队中' if active else '分镜和声音就绪'
        elif not (path(ep)/'film.js').exists():row['state']='制作分镜'
        else:row['state']='分镜检查'
    return row

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--json',action='store_true')
    opt=p.parse_args()
    base=cache_root(SECOND[0])
    busy=locked(base/'job.lock')
    waiting=busy and locked(CACHE/'job.lock')
    third=locked(base/'chapter3.lock')
    fifth=locked(base/'chapter5.lock')
    seventh=locked(base/'chapter7.lock')
    rows=[query(ep,seventh if ep in SIX_SEVEN else fifth if ep in NEXT_TWO else third if ep in THROUGH_FOUR else busy) for ep in SECOND]
    if opt.json:print(json.dumps(dict(running=busy,chapter_three=third,chapter_five=fifth,chapter_seven=seventh,waiting_volume_one=waiting,jobs=rows),ensure_ascii=False))
    else:
        print('等待卷一结束' if waiting else '卷二队列运行中' if busy else '卷二队列已停止')
        for row in rows:print(row['title'],row['state'],row['audio'],str(row['percent'])+'%')
