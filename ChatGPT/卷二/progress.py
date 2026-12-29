"""核验本讲后仅提交本讲 README 进度。调用者显式开启，默认仅预检。"""
import argparse
import fcntl
import os
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / '卷一'))
from common import read, spec, work, volume, THIRD
from verify import verify


def update_row(text, ep, title, result):
    rows = text.splitlines(keepends=True)
    matches = [i for i, row in enumerate(rows)
               if row.startswith('| ') and f']({volume(ep)}/{ep}/notes.md)' in row and title in row]
    if len(matches) != 1:
        raise ValueError('找不到唯一的进度行')
    i = matches[0]
    fields = rows[i].split('|')
    if len(fields) != 6:
        raise ValueError('进度表格式已变更')
    minutes, seconds = divmod(round(result['seconds']), 60)
    state = f" 已发布并回读校验，{minutes:02d}:{seconds:02d}，{result['bytes']:,} 字节 "
    if fields[4] == state:
        return text
    if not fields[4].strip().startswith(('在制，', '已排队，', '渲染中，')):
        raise ValueError('已有其他进度说明，需人工核实')
    fields[4] = state
    rows[i] = '|'.join(fields)
    return ''.join(rows)


def sync(ep, repo, push=False):
    verify(repo, (ep,))
    # 数据集的临时登录参数不传给 GitHub。
    env = {k:v for k,v in os.environ.items() if not k.startswith('GIT_CONFIG_')}
    env['GIT_TERMINAL_PROMPT'] = '0'
    def git(*args):
        return subprocess.check_output(['git',*args],env=env,stderr=subprocess.PIPE).decode().strip()
    for opt in ([],['--push']):
        url = urlsplit(git('remote','get-url',*opt,'--all','origin'))
        if (url.scheme,url.hostname,url.path.removesuffix('.git')) != ('https','github.com','/tlain-77/confessions'):
            raise ValueError('非指定 GitHub 仓库')
    branch = git('symbolic-ref','HEAD')
    def remote():
        ref,head = git('ls-remote','--symref','origin','HEAD').splitlines()
        if ref.split()[1] != branch:
            raise ValueError('需核对远端默认分支')
        return head.split()[0]
    def clean():
        if git('status','--porcelain','--','README.md'):
            raise ValueError('进度表存在本地修改，保留并暂停同步')
    with (work(ep).parent/'github.lock').open('a') as lock:
        fcntl.flock(lock,fcntl.LOCK_EX)
        p=Path('README.md')
        clean()
        before=p.read_text()
        title=spec(ep)['title'].split(' · ',1)[1]
        after=update_row(before,ep,title,read(work(ep)/'published'))
        base=remote()
        commit=git('rev-parse','HEAD')
        message=f'{volume(ep)} · 《{title}》成片与同名字幕已回读'
        if commit!=base:
            # 上次提交后若推送中断，只有这一份单文件状态提交可再推送。
            if (after!=before or git('rev-parse','HEAD^')!=base or
                    git('show','-s','--format=%s','HEAD')!=message or
                    git('diff','--name-only',base,'HEAD')!='ChatGPT/README.md'):
                raise ValueError('远端或本地已更新，请先核实变动')
            prior=git('show',base+':ChatGPT/README.md')
            if update_row(prior,ep,title,read(work(ep)/'published'))!=after.strip():
                raise ValueError('待提交内容并非单行状态更新')
        if not push:
            print('已核对，未写入');return
        if after!=before:
            clean()
            if p.read_text()!=before or git('rev-parse','HEAD')!=base:
                raise ValueError('进度表在检查期间已变更')
            p.write_text(after)
            git('commit','--only','-m',message,'--','README.md')
            commit=git('rev-parse','HEAD')
        if commit!=base:
            git('push','origin',commit+':'+branch)
        if remote()!=commit or git('show',commit+':ChatGPT/README.md')!=after.strip():
            raise ValueError('请核对远端进度表')
        print('GitHub 已核对',title,flush=True)


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('ep',type=int,choices=(44,45,46)+THIRD)
    ap.add_argument('--repo',type=Path,required=True)
    ap.add_argument('--push',action='store_true')
    args=ap.parse_args()
    sync(**vars(args))
