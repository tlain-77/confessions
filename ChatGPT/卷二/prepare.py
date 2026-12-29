"""检查本地实录、字幕时间和声音。首次运行可指定对应原始 MP3 所在目录。"""
from pathlib import Path
import json, sys, shutil, subprocess as sp, os, re, argparse
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'卷一'))
from common import *
from finish import digest, probe


def source_check(ep,folder=None):
    entry=read(volume(ep)/'sources.json')[str(ep)]
    original=source(ep)
    if not original.is_file() and folder is not None:
        p=folder/entry['input']
        if digest(p)!=entry['sha256']:
            raise ValueError('文件与本讲录音不同')
        with original.open('xb') as dst,p.open('rb') as src:
            shutil.copyfileobj(src,dst)
    if digest(original)!=entry['sha256']:raise ValueError(f'第 {ep} 份实录不符')
    print(entry['input'],probe(original)['format']['duration'],'秒，原始录音一致')


def timeline(ep):
    d=work(ep)
    rows=read(path(ep)/'timing.json')
    conf=read(path(ep)/'edits.json')
    chapters=spec(ep)['cues']
    assert len(chapters)<=205
    for i,cue in enumerate(chapters):
        spoken=''.join(r['t'] for r in rows if r['i']==i)
        expected=read(path(ep)/'口播.json').get(str(i),cue['sub'])
        keep=lambda t:re.sub(r'[^一-鿿0-9a-zA-Z]','',t)
        assert keep(spoken)==keep(expected),(i,spoken,expected)
    expected=''
    for j,r in enumerate(rows,1):
        assert r['s']<=r['words'][0]<=r['words'][-1]<r['e']
        assert len(re.findall('[一-鿿]',r['t']))==len(r['words'])
        assert r['words']==sorted(r['words'])
        if j>1:assert rows[j-2]['e']<=r['s']
        expected+=f"{j}\n{stamp(r['s'])} --> {stamp(r['e'])}\n{r['t']}\n\n"
    assert srt(ep).read_text().strip()==expected.strip()
    last=conf['stop']+conf['lead']-sum(b-a for a,b in conf['cuts'])
    assert abs(last-.28-rows[-1]['e'])<.001
    print(name(ep),len(rows),'条字幕',len(chapters),'句，时间轴检查通过')


def sound(ep):
    source_check(ep)
    timeline(ep)
    d=work(ep)
    track=d/'verified.m4a'
    if not track.is_file():
        cmd=[sys.executable,'卷一/sound.py',str(ep)]
        if not (d/'clean.wav').is_file():sp.run([*cmd,'clean'],check=True)
        if list(path(ep).glob('补读*.json')):
            raise ValueError('请先核对候选并单独执行 mix --approved。此处不会自动替换原声。')
        sp.run([*cmd,'mix'],check=True)
    assert digest(track)==read(d/'audio.json')['sha256']
    assert abs(float(probe(track)['format']['duration'])-read(path(ep)/'timing.json')[-1]['e']-6.6)<.025
    with (d/'ebur.log').open('w') as log:
        sp.run(['ffmpeg','-nostdin','-xerror','-v','info','-i',track,'-af','ebur128=peak=true','-f','null','-'],stderr=log,check=True)
    print((d/'ebur.log').read_text().split('Summary:')[-1][:310])


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('ep',type=int,choices=BOOKS)
    cli.add_argument('stage',choices=['source','timeline','sound'])
    cli.add_argument('--input',type=Path)
    args=cli.parse_args()
    if args.stage=='source':source_check(args.ep,args.input)
    elif args.stage=='timeline':timeline(args.ep)
    else:sound(args.ep)
