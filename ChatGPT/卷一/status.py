"""根据已保存片段、校验记录和服务端回读结果显示实际进度。"""
from common import *
import argparse
import fcntl
import re


def busy():
    CACHE.mkdir(exist_ok=True,parents=True)
    with (CACHE/'job.lock').open('a') as f:
        try:fcntl.flock(f,fcntl.LOCK_EX|fcntl.LOCK_NB)
        except BlockingIOError:return True
        return False


def tail(p):
    if not p.exists():return ''
    with p.open('rb') as f:
        f.seek(max(0,p.stat().st_size-16384))
        return f.read().decode('utf-8','replace')


def status(ep,running):
    d=work(ep)
    length=round(read(path(ep)/'timing.json')[-1]['e']+6.6,3)
    renderlog=tail(d/'render.log')
    delivery=tail(d/'publish.log')
    marks=re.findall(r'\s(\d+\.\d+)s\s+\d+\.\d+fps',renderlog)
    progress=min(length,float(marks[-1])) if marks else 0
    audio='已混音' if (d/'verified.m4a').is_file() else ('混音中' if (d/'mix.log').exists() else '等待混音')
    if (d/'published').exists():
        state='已发布并回读校验'
    elif (d/'assembled').exists():
        if not running:state='待发布'
        elif '开始在线回读' in delivery:state='核对远端文件'
        elif '开始上传' in delivery:state='上传中'
        else:state='待发布'
    elif delivery and running:state='合成与解码检查'
    elif renderlog:state='渲染中' if running else '已暂停，请检查日志'
    elif '分镜检查通过' in tail(d/'prove.log'):state='排队中' if running else '分镜就绪'
    else:state='准备分镜'
    if (d/'assembled').exists():progress=length
    return dict(episode=ep,title=name(ep),state=state,audio=audio,
                seconds=progress,duration=length,percent=round(100*progress/length,1),
                completed_chunks=len(list(d.glob('[0-9][0-9][0-9].mp4'))),logs=str(d))


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--json',action='store_true')
    is_json=cli.parse_args().json
    active=busy()
    rows=[status(ep,active) for ep in EPISODES]
    if is_json:
        print(json.dumps(dict(running=active,jobs=rows),ensure_ascii=False))
    else:
        print('队列运行中' if active else '队列已停止')
        for r in rows:
            print(r['title'],r['audio'],r['state'],f"{r['percent']}%",r['logs'])
