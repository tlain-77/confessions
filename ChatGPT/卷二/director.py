"""读取卷二的讲稿、实录时间表和分镜，使用同一套关节动画、运镜和字体。"""
import argparse
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'卷一'))
from common import SECOND, path, spec, read, cache_root
from director import main

def inspect(ep):
    cues=spec(ep)['cues']
    assert 0 < len(cues) <= 205
    assert all(x['sub'].strip() and x['sec'].strip() for x in cues)
    assert len({x['id'] for x in cues})==len(cues)
    lines=read(path(ep)/'timing.json')
    assert list(dict.fromkeys(x['i'] for x in lines))==list(range(len(cues)))
    assert all(a['e']<=b['s'] for a,b in zip(lines,lines[1:]))
    assert all(x['s']<=x['words'][0]<=x['words'][-1]<x['e'] for x in lines)
    assert not any('卷一 · 第' in s for s in [spec(ep)['title']])

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('ep',type=int,choices=SECOND)
    p.add_argument('task',choices=['prove','sample','render'])
    p.add_argument('only',nargs='*',type=int)
    args=p.parse_args()
    inspect(args.ep)
    main(**vars(args))
