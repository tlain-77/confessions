"""卷一与卷二画面。逐句对齐、检查、分段渲染与抽查。"""
from common import *
import argparse
import sys
from bisect import bisect_right
import subprocess as sp
from difflib import SequenceMatcher
sys.path[:0]=[str(ROOT/'v4'),str(ROOT/'v2'),str(ROOT)]
from direct import c, render, lettering, Film, Layout, proof, generate, check, sync_playwright
from camera import shots, FOCUS
import direct
import numpy as np


class Plan(Layout):
    def __init__(self,ep,page):
        self.ep=ep
        self.start={r['i']:r['s'] for r in reversed(render.data)}
        self.start[len(render.spec)]=render.total-6.2
        self.map={}
        self.mix={}
        self.plans=[]
        self.entries=[]
        number,title=name(ep).split('-',1)
        page.evaluate('v=>window.filmInfo=v',dict(number=' '.join(number),title=title,chapter=CHAPTER[ep],latin=LATIN[ep]))
        if ep in SECOND:page.evaluate("v=>window.bookText=v",[cue["sub"].replace("|","") for cue in render.spec])
        page.add_script_tag(path=str(volume(ep)/'ends.js'))
        code='\n'.join(p.read_text() for p in (VOLUME/'stagebook.js',VOLUME/'actors.js',path(ep)/'film.js'))
        page.add_script_tag(content='(()=>{\n'+code+'\n})();')
        plan=page.evaluate('window.bookPlan')
        art={int(i):v for i,v in plan['art'].items()}
        for row in plan['entries']:
            a,b,kind=row['first'],row['last'],row['kind']
            if kind=='sequence':
                self.register(a,b,kind,slot=row['slot'])
            else:
                args=row['rows']
                if kind=='book':
                    args[1]=args[1].strip('“”"')
                if kind not in ('words','verse','book','paired','question'):
                    raise ValueError(kind)
                getattr(self,kind)(a,b,*args)
        for m in plan['mix']:
            self.together(*m)
        missing=sorted(set(range(len(render.spec)))-set(self.map))
        if missing:
            raise ValueError(f'分镜没有覆盖 {missing}')
        positions=sorted(art)
        camera=[self.base_item(-1,'study',0,self.start[0])]
        for j,i in enumerate(positions):
            stop=self.start[positions[j+1]] if j+1<len(positions) else render.total-6.2
            camera.append(self.base_item(i,art[i],self.start[i],stop))
        camera.append(self.base_item(205,'sunbeams',render.total-6.2,render.total))
        for shot in camera:
            shot['cap']=page.evaluate('key=>SHOT_CAPS[key]||""',shot['bg'])
        self.camera=camera
        # 两张题卡占 reel 的 0、1 号槽位。背景切换不改变人物的槽位。
        self.base=[camera[0],camera[-1]]

    @staticmethod
    def base_item(i,art,start,stop):
        return dict(i=i,start=start,end=stop-start,bg=art,card=i in (-1,205),title='',chapter=False,paper=False)

    def moment(self,mark):
        if isinstance(mark,int):
            return self.start[mark]
        i,token,*offset=mark
        cue=self.aligned[i]
        pos=cue['line'].find(render.clean(token))
        if pos<0:
            raise ValueError(f'词语未见于讲稿 {i} {token}')
        return cue['times'][pos]+(offset[0] if offset else 0)

    def resolve(self):
        # 先排前景，再按前景起点填写对应镜头的画作。按下一个字头结束上一幕。
        self.aligned=render.align()
        reel=super().resolve()
        starts=[r['start'] for r in self.camera]
        for r in reel:
            r['bg']=self.camera[bisect_right(starts,r['start']+.001)-1]['bg']
        return reel


def main(ep,task,only):
    cache=work(ep)
    direct.ep=ep
    output=cache_root(ep)
    c.work=direct.work=output
    lib=c.library()
    errors=[]
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
        page=browser.new_page(viewport={'width':1920,'height':1080})
        page.on('pageerror',lambda e:errors.append(str(e)))
        try:
            plan=c.load(page,ep,Plan,timeline=path(ep)/"timing.json",cues=spec(ep)["cues"])
            reel=plan.resolve()
        except Exception:
            if errors: print(errors,flush=True)
            raise
        if errors: raise ValueError(errors)
        if ep in SECOND:
            from 卷二.margin import annotate
            annotate(ep,reel,render.data)
            if ep in ILLUSTRATED:
                from 卷二.大巧思 import bind
                bind(ep,reel,render.data,required=task=='render')
        motion=shots(page,plan.camera,render.data,render.total)
        save(output/f'{ep}-camera.json',motion)
        proof(reel,output,ep)
        film=Film(lib,motion)
        if task=='render':
            for k in range(0,len(reel),4):
                final=cache/f'{k:03}.mp4'
                if final.exists():continue
                tmp=final.with_suffix('.tmp.mp4')
                c.write_chunk(film,page,reel,k,min(k+4,len(reel)),tmp,generate=generate)
                if errors:raise ValueError(errors)
                tmp.replace(final)
        else:
            check(film,page,reel,task=='sample',only)
            # 逐张检查实际背景、景深、虚化图均可读。
            for key,fit in set((s['src'],'fit' in s) for s in motion):
                film.asset(key,fit)
            if errors:raise ValueError(errors)
        browser.close()


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('ep',type=int,choices=EPISODES)
    p.add_argument('task',choices=['prove','sample','render'])
    p.add_argument('only',nargs='*',type=int)
    main(**vars(p.parse_args()))
