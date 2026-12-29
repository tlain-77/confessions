"""发布一讲到魔搭数据集对应卷目录，推送前后均校验。仅使用外部 Git 凭据。"""
from common import *
from finish import master, digest
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import re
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


def stage_files(ep,repo,git,movie,pointer,subtitle):
    """仅以已回读的卷二初版为更新起点。重试时也要对照刚获取的远端树。"""
    caption=movie.with_suffix('.srt')
    files={movie:pointer,caption:subtitle}
    present=set(git('ls-tree','--name-only','-z','origin/master','--',movie,caption).decode().split('\0'))
    remote={p:git('show','origin/master:'+str(p)) for p in files if str(p) in present}
    if caption in remote and remote[caption]!=subtitle:
        raise FileExistsError(f'同名字幕内容不同，停止发布 {caption}')

    archive=os.environ.get('BOOK2_PREVIOUS')
    revise=bool(archive) and ep in (30,31,32)
    old=remote.get(movie)
    replace=old is not None and old!=pointer
    if revise and (movie!=Path('卷二')/(name(ep)+'.mp4') or old is None or caption not in remote):
        raise ValueError('卷二初版同名成片或字幕缺失')
    if replace:
        if not revise:
            raise FileExistsError(f'同名成片内容不同，停止发布 {movie}')
        prior=read(Path(archive)/str(ep)/'published')
        rev=prior['revision']
        expected=(f"version https://git-lfs.github.com/spec/v1\noid sha256:{prior['sha256']}\n"
                  f"size {prior['bytes']}\n").encode()
        if (not re.fullmatch('[0-9a-f]{40}',rev) or prior['title']!='忏悔录 · '+spec(ep)['title']
                or old!=expected or hashlib.sha256(subtitle).hexdigest()!=prior['subtitle_sha256']):
            raise ValueError('卷二初版回读记录与当前远端不匹配')
        git('merge-base','--is-ancestor',rev,'origin/master')
        if git('show',rev+':'+str(movie))!=old or git('show',rev+':'+str(caption))!=subtitle:
            raise ValueError('卷二初版提交与回读记录不匹配')

    # 首次更新时工作区存放旧指针，提交后重试时可能已经是新指针。
    for p,content in files.items():
        path=repo/p
        if path.is_symlink() or path.parent.is_symlink():
            raise ValueError(f'不能更新符号链接 {p}')
        if path.exists():
            data=path.read_bytes()
            if data!=content and not (replace and p==movie and data==old):
                raise FileExistsError(f'同名文件内容不同，停止发布 {p}')
    for p,content in files.items():
        path=repo/p
        if not path.exists():
            with path.open('xb') as stream:stream.write(content)
        elif replace and p==movie and path.read_bytes()==old:
            with tempfile.TemporaryDirectory(dir=path.parent) as folder:
                tmp=Path(folder)/p.name
                tmp.write_bytes(content)
                tmp.replace(path)
        oid=git('hash-object','-w','--stdin',data=content).decode().strip()
        git('update-index','--add','--cacheinfo','100644',oid,str(p))
    return files


def publish(ep,repo,push):
    repo=repo.resolve()
    env={**os.environ,'GIT_TERMINAL_PROMPT':'0','GIT_LFS_SKIP_SMUDGE':'1'}
    def git(*args,data=None):
        return sp.check_output(['git',*map(str,args)],cwd=repo,env=env,input=data)
    def value(*args):
        return git(*args).decode().strip()
    if (value('remote','get-url','origin')!=DATASET+'.git'
            or value('remote','get-url','--push','--all','origin')!=DATASET+'.git'
            or value('branch','--show-current')!='master'):
        raise ValueError('请指定魔搭 llllla/confessions 的 master 工作区')
    if value('status','--porcelain'):
        raise ValueError('数据集工作区有未提交的更改')
    info=read(work(ep)/'assembled')
    film=master(ep).resolve()
    sub=srt(ep).resolve()
    h=info['sha256']
    if digest(film)!=h or digest(sub)!=info['subtitle_sha256'] or film.stat().st_size>=3_000_000_000:
        raise ValueError('成片与校验记录不匹配')
    movie=volume(ep)/film.name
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
    (repo/volume(ep)).mkdir(exist_ok=True)
    if os.getenv('BOOK_FILM_CACHE'):
        location=next(s.split('=',1)[1] for s in value('lfs','env').splitlines() if s.startswith('LocalMediaDir='))
        if Path(location).resolve()!=lfs_objects(repo):raise ValueError('LFS 临时目录不匹配')
    obj=lfs_objects(repo)/h[:2]/h[2:4]/h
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
    files=stage_files(ep,repo,git,movie,pointer,sub.read_bytes())
    if value('diff','--cached','--name-only'):
        git('commit','-m',str(volume(ep))+' · '+name(ep)+' 高清视频及字幕')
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
    if value('ls-remote','origin','refs/heads/master').split()[0]!=revision:
        raise ValueError('回读期间数据集提交改变，需再次核验')
    save(work(ep)/'published',dict(revision=revision,**info))
    print('发布校验完成',name(ep),revision,flush=True)


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('ep',type=int,choices=EPISODES)
    p.add_argument('--repo',required=True,type=Path)
    p.add_argument('--push',action='store_true',help='实际发布，不加此项只核对清单')
    publish(**vars(p.parse_args()))
