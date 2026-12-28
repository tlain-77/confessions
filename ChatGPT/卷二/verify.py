"""在逐字节回读后复核卷二的发布记录、远端指针、在线片头和同名字幕。"""
import argparse
import os
import re
import subprocess as sp
import sys
from pathlib import Path
from urllib import request,parse

sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'卷一'))
from common import INTRO_TO_TWO, SECOND, name, read, srt, volume, work
from finish import digest
from publish import DATASET


def coverage(log, movie, size):
    hits=re.findall('远端一致 '+re.escape(movie)+r' (\d+) (\d+)', log)
    ranges=sorted({(int(a),int(b)) for a,b in hits})
    offset=0
    for a,b in ranges:
        if a!=offset or b<=a or b>size:
            raise ValueError('回读区间有缺口或重叠')
        offset=b
    if offset!=size:
        raise ValueError('回读未覆盖全文件')


def verify(repo, episodes=INTRO_TO_TWO):
    def git(*args):
        return sp.check_output(['git','-C',repo,*args],env={**os.environ,'GIT_TERMINAL_PROMPT':'0'})
    def head():
        return git('ls-remote','origin','refs/heads/master').decode().split()[0]
    if git('remote','get-url','origin').decode().strip()!=DATASET+'.git':
        raise ValueError('非指定数据集')
    revision=head()
    for ep in episodes:
        info=read(work(ep)/'published')
        local=read(work(ep)/'assembled')
        if any(info[k]!=v for k,v in local.items()):
            raise ValueError('与合成记录不符')
        sub=volume(ep)/srt(ep).name
        movie=sub.with_suffix('.mp4')
        pointer=git('show',revision+':'+str(movie)).decode()
        size=info['bytes']
        if f"oid sha256:{info['sha256']}\nsize {size}\n" not in pointer or not 0<size<3_000_000_000:
            raise ValueError('LFS 指针或字节数不符')
        caption=srt(ep).read_bytes()
        if git('show',revision+':'+str(sub))!=caption or digest(srt(ep))!=info['subtitle_sha256']:
            raise ValueError('同名字幕与发布记录不符')
        log=(work(ep)/'publish.log').read_text()
        coverage(log,movie.name,size)
        coverage(log,sub.name,len(caption))
        base=DATASET+'/resolve/master/'
        query=request.Request(base+parse.quote(movie.as_posix()),headers={'Range':'bytes=0-65535','Accept-Encoding':'identity'})
        with request.urlopen(query,timeout=60) as response:
            if (response.status!=206 or response.headers.get('Content-Range')!=f'bytes 0-65535/{size}'
                    or response.read(8)[4:]!=b'ftyp'):
                raise ValueError('在线片头或大小不符')
        with request.urlopen(base+parse.quote(sub.as_posix()),timeout=60) as response:
            if response.read()!=caption:
                raise ValueError('在线字幕不符')
        mins,secs=divmod(round(info['seconds']),60)
        print(name(ep),f'{mins:02d}:{secs:02d}',f'{size:,} 字节','通过',flush=True)
    if head()!=revision:
        raise ValueError('数据集在核验期间更新，请重新核对')
    print('卷二',len(episodes),'集成片及同名字幕已核实')


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--repo',required=True,type=Path)
    p.add_argument('--all',action='store_true',help='含第三章上、中、下篇和第四章')
    args=p.parse_args()
    verify(args.repo, SECOND if args.all else INTRO_TO_TWO)
