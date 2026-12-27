"""在 ChatGPT/ 中运行 python3 v2/cinema.py --episode 29 --render。"""
from pathlib import Path
import os,sys,json,ctypes as C,subprocess as sp,time,math,argparse
from functools import lru_cache
ROOT=Path(__file__).resolve().parents[1]
os.chdir(ROOT)
sys.path[:0]=[str(ROOT),str(ROOT/'.work/v2/libs')]
import numpy as np
import cv2
cv2.setNumThreads(1)
from playwright.sync_api import sync_playwright
import render
from camera import Film,Atmosphere,shots,W,H
import lettering as typeface

FPS=30
work=Path('.work/v3')
web=Path('../video/web')
work.mkdir(exist_ok=True,parents=True)
def library():
    so=work/'film.so'
    source=Path('v2/film.cpp')
    if not so.exists() or so.stat().st_mtime<source.stat().st_mtime:
        sp.run(['g++','-O3','-march=native','-ffast-math','-fPIC','-shared',str(source),'-o',str(so),'-l:librsvg-2.so.2','-l:libcairo.so.2','-l:libgobject-2.0.so.0','-l:libswscale.so.8','-l:libavutil.so.59'],check=True)
    lib=C.CDLL(str(so))
    P,I,F=C.c_void_p,C.c_int,C.c_float
    lib.mesh.argtypes=[P,P,I,I,I,I,F,F,F,F,F,F,F]
    lib.mount.argtypes=[P,P,I,I,F,F]
    lib.coords.argtypes=[P,F,F,F,F]
    lib.screen.argtypes=[P,P,P,I]
    lib.svg.argtypes=[P,I,I,C.c_char_p,I,C.c_double]
    lib.actor.argtypes=[P,P,P,I,I,I,I]
    lib.over.argtypes=[P,P,I,I,I,I,I]
    lib.yuv.argtypes=[P,P]
    fonts=Path('.work/v2/fonts')
    if not (fonts/'LXGWWenKai-Regular.ttf').is_file():raise ValueError('需要霞鹜文楷')
    # 只为渲染进程注册字体。
    fc=C.CDLL('libfontconfig.so.1')
    fc.FcConfigAppFontAddFile.argtypes=[P,C.c_char_p]
    for f in fonts.glob('*.ttf'): assert fc.FcConfigAppFontAddFile(None,str(f).encode())
    return lib

def load(page,ep,custom=None,*,timeline=None,cues=None):
    render.data=json.load(open(timeline or ('ep28/timing.json' if ep==28 else 'timing.json')))
    render.spec=cues if cues is not None else json.load(open('../video/tts/s%d.json'%(ep+5)))['cues']
    render.total=round(render.data[-1]['e']+6.6,3)
    typeface.data=render.data
    typeface.starts=[x['s'] for x in render.data]
    typeface.spec=render.spec
    if custom:
        typeface.SUB=[x["t"] for x in render.data]
        typeface.GLOSSES={};typeface.TITLE={}
        typeface.subtitle.cache_clear()
    if ep==28:
        typeface.SUB=[x['t'] for x in render.data]
        typeface.TITLE.clear();typeface.GLOSSES=typeface.GLOSSES28
    typeface.EP=ep
    page.on('pageerror',lambda e:print('JS error',e,flush=True))
    page.on('console',lambda m:print(m.text[:200],flush=True) if m.type in ('warning','error') else None)
    page.set_content('<body><div id="scene"></div><canvas width="480" height="270" id="bg"></canvas><canvas width="480" height="270" id="fg"></canvas><div id="grain"></div></body>')
    page.add_script_tag(path='node_modules/gsap/dist/gsap.min.js')
    page.evaluate('v=>Object.assign(window,v)',dict(align=render.align(),total=render.total,width=1500,spoken=[x['t'] for x in render.data]))
    names=['gsapfix','img/focus','shotcaps','anim','bg','fig']+['fig'+str(i)+x for i in range(11,26) for x in (['','b','c'] if i>=22 else [''])]+['ill']
    body='\n;\n'.join((web/(s+'.js')).read_text() for s in names)
    # 转身时步子先换向，头部仍保持圆形，面部转到中间再向另一侧。
    body=body.replace('(s.f * s.sc).toFixed(3)','((s.f<0?-1:1)*(.39+.61*Math.abs(s.f))*s.sc).toFixed(3)')
    body=body.replace('translate(${pt(g.head)}) rotate(${n1(g.hd)})',
        'translate(${pt(g.head)}) scale(${(1/(.39+.61*Math.abs(s.f))).toFixed(4)} 1) rotate(${n1(g.hd*Math.abs(s.f))})')
    body=body.replace('const L = g.legs;', '''const centerShift=-(1-Math.abs(s.f))*HR*.16;
      for(const group of Object.values(FC.F)) {
        if(centerShift) group.setAttribute('transform','translate('+centerShift+' 0)');
        else if(group.hasAttribute('transform')) group.removeAttribute('transform');
      }
      const L = g.legs;''')
    page.add_script_tag(content=body)
    stage=Path('stage.js').read_text()
    # 滤镜分离到 film.cpp 做预乘透明度合成。文楷用于对话、题注，宋体用于原文。
    stage=stage.replace("for(const el of svg.querySelectorAll('text'))el.setAttribute('font-family','Noto Serif CJK SC');","""for(const el of svg.querySelectorAll('text')){
        const font=el.getAttribute('font-family')||'',sz=Number(el.getAttribute('font-size'));
        const han=/[一-鿿]/.test(el.textContent);
        const ink=font.includes('WenKai')||(!el.closest('defs')&&sz<=37&&han&&+el.getAttribute('font-weight')<700);
        el.setAttribute('font-family',ink?'LXGW WenKai':font.includes('Cormorant')||el.textContent.includes('LIBER')?'Cormorant Garamond':'Noto Serif CJK SC');
        if(ink){el.setAttribute('font-weight','400');el.removeAttribute('stroke');}
        if(ink&&sz>=24)el.setAttribute('font-size',String(sz*1.046));
    }""")
    page.add_script_tag(content=stage)
    page.add_script_tag(path='v2/light.js')
    if custom:
        return custom(ep,page)
    files=['v2/bookends','v2/opening','v2/child','v2/grace'] if ep==29 else ['ep28/start','ep28/first','ep28/last']
    for f in files:page.add_script_tag(path=f+'.js')
    scenes=page.evaluate('plan()')
    for k,r in enumerate(scenes):
        i=r['i'];r['k']=k
        r['chapter']=ep==29 and i in [10,30,61]
        r['paper']=ep==28 and i in [*range(8,17),20,29,50,62,72,90,98,120,131]
        r['card']=r['chapter'] or i in [-1,205]
        assert r['end']>0
    global motion
    motion=shots(page,scenes,render.data,render.total)
    (work/f"{ep}-camera.json").write_text(json.dumps(motion,ensure_ascii=False,indent=1))
    (work/f'{ep}-scenes.json').write_text(json.dumps(scenes,ensure_ascii=False,indent=1))
    return scenes
def fg(lib,a,xml,r,u):
    # 保留上方题注区，画面下沿和字幕区之间另留呼吸空间。
    sw=r.get('actorWidth') or (1740 if r['card'] else (1460 if r['title'] or r['i'] in typeface.GLOSSES else 1540))
    sh=sw//2
    top=r.get('actorTop',round((538 if r['card'] else (576 if sw==1460 else 552))-sh/2))
    b=xml.encode()
    # 在两倍采样层上栅格化细线，按面积降采样后单独合成柔光。
    ratio=2
    raw=np.zeros((sh*ratio,sw*ratio,4),'uint8')
    if not lib.svg(raw.ctypes.data,sw*ratio,sh*ratio,b,len(b),sw*ratio/1500):
        raise ValueError('SVG error at '+str(r['i']))
    layer=cv2.resize(raw,(sw,sh),interpolation=cv2.INTER_AREA)
    soft=cv2.resize(layer,(sw//2,sh//2),interpolation=cv2.INTER_AREA)
    soft=cv2.GaussianBlur(soft,(15,15),2.26)
    halo=cv2.resize(soft,(sw,sh),interpolation=cv2.INTER_LINEAR)
    lib.actor(a.ctypes.data,layer.ctypes.data,halo.ctypes.data,(W-sw)//2,top,sw,sh)
def render_one(film,r,t,air,xml,card=None):
    pic=film.render(t,air)
    lib=film.lib
    if card:card.paint(pic,t,lib.over)
    else:fg(lib,pic,xml,r,t)
    typeface.heading(lib.over,pic,r,t,film.cap,film.capAlpha)
    return pic

def fill(film,page,r,frames,sample=16):
    film.scene(r)
    page.evaluate('openScene',r['k'])
    atm=Atmosphere(page,r)
    card=None
    if r.get('paper'):
        from pages28 import Page
        card=Page(r)
    for first in range(0,len(frames),sample):
        batch=frames[first:first+sample]
        ts=[f/FPS-r['start'] for f in batch]
        xmls=page.evaluate('frames',[max(.0001,min(r['end']-.0001,t)) for t in ts])
        for f,u,air,xml in zip(batch,ts,atm.fetch(ts),xmls):
            pic=render_one(film,r,u,air,xml,card)
            yield f,pic
def finish(lib,a,f):
    t=f/FPS
    typeface.captions(lib.over,a,t)
    L=round(W*t/render.total)
    if L:
        a[H-3:H,:L,:3]=np.linspace([48,56,67],[118,189,226],L,dtype=np.uint8)
    if t<.84 or t>render.total-1.21:
        cv2.convertScaleAbs(a,dst=a,alpha=typeface.fade(t,.84)*typeface.fade(render.total-t,1.21))
    return a
def encode(name):
    return sp.Popen(['ffmpeg','-y','-v','error','-nostdin','-f','rawvideo','-pix_fmt','yuv420p','-s','1920x1080','-framerate','30','-i','-','-an','-c:v','libx264','-threads','3','-preset','slow','-crf','16','-profile:v','high','-x264-params','aq-mode=3:aq-strength=1.1:deblock=-1,-1','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart',str(name)],stdin=sp.PIPE)
def shot_number(r):return round(r['start']*FPS)
def write_chunk(film,page,scenes,lo,hi,name,generate=fill):
    # 先让两张画接着走完 24 帧的交叠，再覆盖同期字幕。
    start=shot_number(scenes[lo])
    stop=shot_number(scenes[hi]) if hi<len(scenes) else round(render.total*FPS)
    proc=encode(name)
    pending={}
    yuv=np.empty((H*3//2,W),np.uint8)
    n=0
    t0=time.monotonic()
    for k in range(max(0,lo-1),min(hi+1,len(scenes))):
        r=scenes[k]
        a=shot_number(r);b=round((r['start']+r['end'])*FPS)
        low=max(start,a-8);high=min(stop,b+16)
        if high<=low:continue
        for f,image in generate(film,page,r,range(low,high)):
            if f in pending:
                v=typeface.fade(f-a+8,24)
                cv2.addWeighted(image,v,pending.pop(f),1-v,0,dst=image)
            if f>=b-8 and k+1<len(scenes):
                pending[f]=image;continue
            assert f==start+n,(f,start+n,k)
            finish(film.lib,image,f)
            assert film.lib.yuv(image.ctypes.data,yuv.ctypes.data)==H
            proc.stdin.write(yuv);n+=1
        print(f'{k:3} {r["i"]:3} {r["bg"]:14} {high/FPS:7.2f}s   {n/(time.monotonic()-t0):5.2f}fps',flush=True)
    proc.stdin.close();assert proc.wait()==0
    assert n==stop-start and not pending
def stills(film,page,reel,indices):
    for k in indices:
        r=reel[k];d=r['end']
        fs=[round((r['start']+d*u)*FPS) for u in [.35,.79]]
        for n,a in fill(film,page,r,fs):
            finish(film.lib,a,n)
            cv2.imwrite(str(work/f'check-{args.episode}-{k}-{n}.jpg'),a,[int(cv2.IMWRITE_JPEG_QUALITY),95])
            print(k,r['i'],n,flush=True)
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--episode',type=int,choices=[28,29],default=29)
    p.add_argument('--stills',type=int,nargs='+')
    p.add_argument('--range',type=int,nargs=2)
    p.add_argument('--render',action='store_true')
    p.add_argument('--from-shot',type=int,default=0)
    p.add_argument('--until',type=int,default=500)
    args=p.parse_args()
    lib=library()
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path='/usr/bin/chromium')
        page=b.new_page(viewport={'width':1920,'height':1080})
        reel=load(page,args.episode)
        film=Film(lib,motion)
        if args.stills:stills(film,page,reel,args.stills)
        elif args.range:write_chunk(film,page,reel,*args.range,work/'test.mp4')
        elif args.render:
            clips=work/str(args.episode)
            clips.mkdir(exist_ok=True)
            for k in range(args.from_shot,min(args.until,len(reel)),4):
                name=clips/f'{k:03}.mp4'
                if name.exists():continue
                tmp=clips/f'{k:03}.tmp.mp4'
                write_chunk(film,page,reel,k,min(k+4,len(reel)),tmp)
                tmp.replace(name)
        b.close()
