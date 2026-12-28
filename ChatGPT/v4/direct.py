"""从 ChatGPT/ 执行 python3 v4/direct.py 28 prove 或 render。"""
from pathlib import Path
import os,sys,subprocess as sp,argparse,math,json
root=Path(__file__).resolve().parents[1]
os.chdir(root)
sys.path.insert(0,str(root/'v2'))
import cinema as c
import render,lettering
from compose import Layout, Page, proof, paint, line
from camera import Film,Atmosphere
from playwright.sync_api import sync_playwright
import numpy as np,cv2
from PIL import Image,ImageDraw
from pages28 import bgr
from export import Export
from names import TITLE

c.work=work=Path('.work/v4')
work.mkdir(exist_ok=True,parents=True)

def high(ep):
    return Path('master')/(TITLE[ep]+'（第四版高清）.mp4')

def output(ep):
    e=Export(ep,work)
    e.master=high(ep)
    return e

def panel(rows):
    h=round(199+96*(rows-1))
    canvas=Image.new('RGBA',(1380*2,h*2))
    ImageDraw.Draw(canvas).rounded_rectangle((1,1,2758,h*2-2),radius=32,fill=(5,6,10,128),
                                            outline=(226,189,118,140),width=2)
    return bgr(canvas.resize((1380,h),Image.Resampling.LANCZOS))

def page_lead(r):
    # 字头前有较长的引语时，先给出出处，避免显示一张空白的纸。
    i=r['i']
    if lettering.EP not in (28,29):return ''
    texts={58:'他看见了自己灵魂的样子。',62:'从第六章开始，他才讲自己的故事。',
        158:'离开神，是用脚走远的吗？',200:'下一次，我们开始读卷二。',145:'卷一的开头，是赞美。',146:'你造我们是为了你。'}
    return texts.get(i,'')

def generate(film,page,r,frames,sample=16):
    if r.get('illustration'):
        from 卷二.大巧思 import image
        for n in frames:
            pic=image(film.lib,r,n/c.FPS-r['start'])
            lettering.heading(film.lib.over,pic,r,n/c.FPS-r['start'],'',0.)
            yield n,pic
        return
    film.scene(r)
    animated=r['kind'] in ('actor','card','sequence')
    if animated:
        page.evaluate('openScene',r['slot'])
        if lettering.EP==29 and r.get('mixed') and r['i']==83:
            # 这两句话已排在经文里，不再出现在桅杆两侧。
            page.evaluate("""()=>{for(const el of document.querySelectorAll('#scene svg text')){
               if(/^(住了吧|静了吧)/.test(el.textContent))el.setAttribute('visibility','hidden')
            }}""")
    atm=Atmosphere(page,r)
    card=Page(r) if r['paper'] else None
    question=panel(len(r['items'])) if r['kind']=='question' else None
    overlay=film.lib.over
    accent=r.get('accent')
    if accent:from 卷二.margin import stamp
    begin=r.get('delay',0)
    for first in range(0,len(frames),sample):
        batch=frames[first:first+sample]
        ts=[f/c.FPS-r['start'] for f in batch]
        if animated:
            xmls=page.evaluate('frames',[max(.0001,min(r['end']-.0001,t)) for t in ts])
        else:xmls=[None]*len(ts)
        for n,t,air,xml in zip(batch,ts,atm.fetch(ts),xmls):
            pic=film.render(t,air)
            if xml is not None:
                c.fg(film.lib,pic,xml,r,t)
            if question is not None:
                h,w=question.shape[:2]
                overlay(pic.ctypes.data,question.ctypes.data,(1920-w)//2,525-h//2,w,h,255)
            if card:
                if begin>1.38 and t<begin+.52:
                    label=r['passage'][0];intro=page_lead(r)
                    a=lettering.fade(begin+.18-t,.6)
                    lettering.put(overlay,pic,[(label,'sans',32,6.6,'#e2bd76')],960,456 if intro else 525,a)
                    if intro:lettering.put(overlay,pic,[(intro,'kai',60,1,'#f1e8d6')],960,570,a)
                    if t>begin-.2:
                        v=lettering.fade(t-begin+.2,.72)
                        card.paint(pic,t,lambda *p:overlay(*p[:-1],round(p[-1]*v)))
                else:card.paint(pic,t,overlay)
            paint(r,pic,t,overlay)
            if accent:stamp(pic,accent,t,overlay)
            lettering.heading(overlay,pic,r,t,film.cap,film.capAlpha)
            yield n,pic

def check(film,page,reel,save,subset):
    # 检查所有场的构图及时间点，不把检查帧写进交付目录。
    for r in reel:
        k=r['k']
        if subset and r['i'] not in subset:continue
        if r.get('illustration'):
            from 卷二.大巧思 import test
            test(film.lib,r)
        elif r['kind'] in ('actor','sequence','card'):
            page.evaluate('openScene',r['slot'])
            ts=[max(.001,min(r['end']-.001,u*r['end']/30)) for u in range(31)]
            page.evaluate("""t=>{for(const xml of frames(t))if(/NaN|Infinity|undefined/.test(xml))throw Error('SVG invalid')}""",ts)
        if save:
            fs=sorted({round((r['start']+r['end']*u)*30) for u in ([.2,.52,.87] if subset or r.get('mixed') else [.80])})
            for f,pic in generate(film,page,r,fs):
                c.finish(film.lib,pic,f)
                cv2.imwrite(str(work/f'sample-{ep}-{k}-{f}.jpg'),pic,[cv2.IMWRITE_JPEG_QUALITY,91])
        elif r['paper']:Page(r)
    print('分镜检查通过',ep,flush=True)

def draw(ep,task,subset):
    lib=c.library()
    errors=[]
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
        page=browser.new_page(viewport={'width':1920,'height':1080})
        page.on('pageerror',lambda e:errors.append(str(e)))
        old=c.load(page,ep)
        layout=Layout(ep,page,old)
        reel=layout.resolve()
        assert not errors,errors
        proof(reel,work,ep)
        film=Film(lib,c.motion)
        if task=='render':
            dest=work/str(ep);dest.mkdir(exist_ok=True)
            for k in range(0,len(reel),4):
                name=dest/f'{k:03}.mp4'
                if name.exists():continue
                tmp=dest/f'{k:03}.tmp.mp4'
                c.write_chunk(film,page,reel,k,min(k+4,len(reel)),tmp,generate=generate)
                assert not errors,errors
                tmp.replace(name)
        else:check(film,page,reel,task=='sample',subset)
        browser.close()

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('ep',type=int,choices=[28,29])
    p.add_argument('action',choices=['prove','sample','render','assemble','compact','check'])
    p.add_argument('lines',type=int,nargs='*')
    args=p.parse_args();ep=args.ep
    if args.action in ('prove','sample','render'):draw(ep,args.action,args.lines)
    else:getattr(output(ep),args.action)()
