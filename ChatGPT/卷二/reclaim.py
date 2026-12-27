"""临时空间紧张时回收由当前渲染任务生成、且已完成远端完整回读的缓存。"""
import argparse,sys,subprocess as sp
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'卷一'))
from finish import master,digest
from common import *
from publish import DATASET

def reclaim(ep,repo):
    src=master(ep)
    report=read(work(ep)/'published')
    h=report['sha256']
    if not src.exists() and not src.is_symlink():
        return
    if read(work(ep)/'assembled')['sha256']!=h or digest(src)!=h:
        raise ValueError('缓存已变动')
    obj=repo/'.git/lfs/objects'/h[:2]/h[2:4]/h
    if obj.is_symlink() or src.is_symlink() or not obj.samefile(src):
        raise ValueError('不是当前任务的同一份缓存')
    def git(*a):
        return sp.check_output(['git','-C',repo,*a],env={**os.environ,'GIT_TERMINAL_PROMPT':'0'})
    if git('remote','get-url','origin').decode().strip()!=DATASET+'.git':raise ValueError('数据集有误')
    rev=git('ls-remote','origin','refs/heads/master').decode().split()[0]
    target=volume(ep)/src.name
    ptr=git('show',rev+':'+str(target))
    if f"oid sha256:{h}\nsize {src.stat().st_size}\n".encode() not in ptr:raise ValueError('非同一成片')
    if git('show',rev+':'+str(target.with_suffix('.srt')))!=srt(ep).read_bytes():raise ValueError('字幕变更')
    if (repo/target).read_bytes()!=ptr:raise ValueError('工作区已变动')
    obj.unlink()
    src.unlink()
    print('回收本地已验证的渲染缓存',name(ep))

if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('ep',type=int,choices=SECOND)
    cli.add_argument('repo',type=Path)
    reclaim(**vars(cli.parse_args()))
