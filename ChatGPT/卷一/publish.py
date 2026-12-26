"""发布一讲到魔搭数据集卷一目录，推送前后均校验。仅使用外部 Git 凭据。"""
from common import *
from finish import master, digest
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import shutil
import subprocess as sp
import tempfile
import time
from urllib.parse import quote
from urllib.request import Request,urlopen

DATASET='https://www.modelscope.cn/datasets/llllla/confessions'


def verify_remote(repo, revision, item, source, expected):
    # 先比较远端提交里的指针，再分区逐字节核对下载的对象。断网后可重试。
    url=DATASET+'/resolve/master/'+quote(item.as_posix())
    size=source.stat().st_size
    def compare(a):
        b=min(a+(48<<20),size)
        for retry in range(5):
            try:
                headers={'Accept-Encoding':'identity'}
                if item.suffix=='.mp4':
                    headers['Range']=f'bytes={a}-{b-1}'
                with urlopen(Request(url,headers=headers),timeout=120) as res,source.open('rb') as src:
                    if 'Range' in headers and (res.status!=206 or res.headers.get('Content-Range')!=f'bytes {a}-{b-1}/{size}'):
                        raise ValueError('下载范围不符')
                    src.seek(a)
                    while chunk:=res.read(1<<20):
                        if src.read(len(chunk))!=chunk:
                            raise ValueError('下载与本地文件不同')
                    if src.tell()!=b:
                        raise ValueError('下载不完整')
                print('远端一致',item.name,a,b,flush=True)
                return b-a
            except (ValueError,OSError) as exc:
                print('重试',a,type(exc).__name__,flush=True)
                if retry==4:raise
                time.sleep(3*2**retry)
    with ThreadPoolExecutor(max_workers=3) as pool:
        total=sum(pool.map(compare,range(0,size,48<<20)))
    if total!=size or digest(source)!=expected:
        raise ValueError('校验期间文件发生变更')


def publish(ep,repo,push):
    repo=repo.resolve()
    env={**os.environ,'GIT_TERMINAL_PROMPT':'0','GIT_LFS_SKIP_SMUDGE':'1'}
    def git(*args,data=None):
        return sp.check_output(['git',*map(str,args)],cwd=repo,env=env,input=data)
    def value(*args):
        return git(*args).decode().strip()
    if value('remote','get-url','origin')!=DATASET+'.git' or value('branch','--show-current')!='master':
        raise ValueError('请指定魔搭 llllla/confessions 的 master 工作区')
    if value('status','--porcelain'):
        raise ValueError('数据集工作区有未提交的更改')
    info=read(work(ep)/'assembled')
    film=master(ep).resolve()
    sub=srt(ep).resolve()
    h=info['sha256']
    if digest(film)!=h or digest(sub)!=info['subtitle_sha256'] or film.stat().st_size>=3_000_000_000:
        raise ValueError('成片与校验记录不匹配')
    movie=Path('卷一')/film.name
    caption=movie.with_suffix('.srt')
    if value('check-attr','filter','--',movie).split()[-1]!='lfs':
        raise ValueError('目标仓库尚未配置 MP4 的 Git LFS 属性')
    print('清单',movie,film.stat().st_size,h,caption,flush=True)
    if not push:return
    git('fetch','origin','master')
    git('merge','--ff-only','origin/master')
    # 如果需要重试，限制远端尚未收到的文件仅为当前一讲。
    delta=set(git('diff','--name-only','-z','origin/master','HEAD').decode().split('\0'))-{''}
    if delta-{str(movie),str(caption)}:
        raise ValueError('含其他本地提交，停止上传')
    (repo/'卷一').mkdir(exist_ok=True)
    obj=repo/'.git/lfs/objects'/h[:2]/h[2:4]/h
    obj.parent.mkdir(parents=True,exist_ok=True)
    if not obj.exists():
        try:os.link(film,obj)
        except OSError:
            with tempfile.TemporaryDirectory(dir=obj.parent) as tmp:
                copy=Path(tmp)/h
                shutil.copyfile(film,copy)
                if digest(copy)!=h:raise ValueError('临时复制失败')
                copy.replace(obj)
    if digest(obj)!=h:raise ValueError('LFS 对象不符')
    pointer=git('lfs','pointer','--file='+str(film))
    if f'oid sha256:{h}\nsize {info["bytes"]}\n'.encode() not in pointer:
        raise ValueError('指针校验失败')
    files={movie:pointer,caption:sub.read_bytes()}
    for p,content in files.items():
        if (repo/p).exists() and (repo/p).read_bytes()!=content:
            raise FileExistsError(f'同名文件内容不同，停止发布 {p}')
    for p,content in files.items():
        if not (repo/p).exists():
            (repo/p).write_bytes(content)
        oid=git('hash-object','-w','--stdin',data=content).decode().strip()
        git('update-index','--add','--cacheinfo','100644',oid,str(p))
    if value('diff','--cached','--name-only'):
        git('commit','-m','卷一 · '+name(ep)+' 高清视频及字幕')
    git('push','origin','HEAD:refs/heads/master')
    revision=value('rev-parse','HEAD')
    if value('ls-remote','origin','refs/heads/master').split()[0]!=revision:
        raise ValueError('远程提交不一致')
    for p,content in files.items():
        if git('show','origin/master:'+str(p))!=content:
            raise ValueError(f'远端提交内文件不符 {p}')
    print('开始在线回读',revision,flush=True)
    verify_remote(repo,revision,caption,sub,info['subtitle_sha256'])
    verify_remote(repo,revision,movie,film,h)
    save(work(ep)/'published',dict(revision=revision,**info))
    print('发布校验完成',name(ep),revision,flush=True)


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('ep',type=int,choices=EPISODES)
    p.add_argument('--repo',required=True,type=Path)
    p.add_argument('--push',action='store_true',help='实际发布，不加此项只核对清单')
    publish(**vars(p.parse_args()))
