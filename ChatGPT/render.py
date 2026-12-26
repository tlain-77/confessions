"""第 29 讲。运行目录为本文件所在目录。"""
import os, sys, json, re, itertools, ctypes as C, subprocess as sp, argparse
from pathlib import Path
from functools import lru_cache
from bisect import bisect_right
from difflib import SequenceMatcher
from time import monotonic
import numpy as np
from PIL import Image, ImageFont, ImageDraw, ImageOps, ImageFilter
from playwright.sync_api import sync_playwright

web = Path('../video/web')
work = Path('.work')
work.mkdir(exist_ok=True)
data=json.load(open('timing.json'))
spec=json.load(open('../video/tts/s34.json'))['cues']
total=round(data[-1]['e']+6.6,3)
starts=[r['s'] for r in data]
def clean(s): return ''.join(re.findall(r'[一-鿿0-9]',s))
def align():
    ret=[]
    for i,cue in enumerate(spec):
        cues=[x for x in data if x['i']==i]
        line=clean(cue['sub'])
        actual=''.join(clean(x['t']) for x in cues)
        ts=[t for x in cues for t in x['words']]
        idx={-1:cues[0]['s'],len(line):cues[-1]['e']}
        for a,b,n in SequenceMatcher(None,line,actual,autojunk=False).get_matching_blocks():
            for j in range(n):
                if b+j<len(ts):idx[a+j]=ts[b+j]
        pt=sorted(idx)
        ret.append(dict(line=line,start=cues[0]['s'],times=np.interp(range(len(line)),pt,[idx[x] for x in pt]).tolist()))
    return ret
def setup(p,only=None):
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--disable-background-timer-throttling'])
    page=b.new_page(viewport={'width':1920,'height':1080})
    page.set_content('<body><div id="scene"></div></body>')
    page.on('console',lambda m:print(m.text) if m.type in ['error','warning'] else None)
    page.on('pageerror',lambda e:print('ERROR',e))
    page.add_script_tag(path='node_modules/gsap/dist/gsap.min.js')
    page.evaluate('v=>Object.assign(window,v)',dict(align=align(),total=total,width=SW))
    files=['gsapfix','img/focus','shotcaps','anim','fig']+['fig'+str(i)+x for i in range(11,26) for x in (['','b','c'] if i>=22 else [''])]+['ill']
    # 限制纸片人转向时的水平压缩，只影响本片实例。
    scripts='\n;\n'.join((web/(x+'.js')).read_text() for x in files)
    page.add_script_tag(content=scripts.replace('(s.f * s.sc).toFixed(3)', '((s.f<0?-1:1)*Math.max(.66,Math.abs(s.f))*s.sc).toFixed(3)'))
    for name in ['stage','bookends']+([only] if only else ['opening','child','grace']):
        src=Path(name+'.js') if name=='stage' else Path('存档/第二十九讲初版')/(name+'.js')
        if not src.exists():continue
        code=src.read_text().rstrip()
        if name in ['opening','child','grace'] and not code.endswith('})();'):code+='\n})();'
        page.add_script_tag(content=code)
    scenes=page.evaluate('plan()')
    return b,page,scenes
@lru_cache(None)
def face(size,sans=False,bold=False):
    name='Noto'+('Sans' if sans else 'Serif')+'CJK-'+('Bold' if bold else 'Regular')
    return ImageFont.truetype('/usr/share/fonts/opentype/noto/'+name+'.ttc',max(10,round(size*W/1920)),index=2)
def dimensions(w):
    global W,H,SW,TOP,plate,shade
    W=w;H=round(W*9/16);SW=round(W*.87/4)*4;TOP=round(.528*H-SW/4)
    lib=work/'plate.so'
    if not lib.exists() or lib.stat().st_mtime < os.stat('存档/第二十九讲初版/plate.cpp').st_mtime:
        sp.run(['g++','-O3','-fPIC','-shared','存档/第二十九讲初版/plate.cpp','-o',str(lib),'-l:librsvg-2.so.2','-l:libcairo.so.2','-l:libgobject-2.0.so.0','-l:libyuv.so.0'],check=True)
    plate=C.CDLL(str(lib))
    P=C.c_void_p;I=C.c_int
    plate.composite.argtypes=[P,I,I,C.c_char_p,I,I,I,P,I,I,I,I,C.c_double,P,I,I]
    plate.yuv.argtypes=[P,I,I,P]
    y,x=np.ogrid[-1:1:complex(H),-1:1:complex(W)]
    shade=(np.exp(-((x/.81)**2+(y/.86)**2)**1.66)*.63+.37, np.exp(-((x/.525)**2+((y-.05)/.518)**2)**1.68), np.clip((y-.50)*2.6,0,1))
    face.cache_clear()
def backdrop(scene):
    bg=scene['bg']; path=web/'img/soft'/f'{bg}.jpg'
    if not path.exists(): raise FileNotFoundError(path)
    a=Image.open(path).convert('RGB')
    pos=max(0,min(1,(a.height*scene['focus']-a.width*9/32)/max(1,a.height-a.width*9/16)))
    a=ImageOps.fit(a,(W,H),method=Image.Resampling.BILINEAR,centering=(.5,pos))
    light=float(np.asarray(a.resize((32,18))).mean())
    card=scene['i'] in [-1,205]
    v,c,low=shade
    key=min(.64,max(.27,49/(light+16)))
    expo=key*v*(1-.77*c)*(1-.57*low)
    if card:expo=key*v*(1-.425*c)
    tint=Image.new('RGB',(W,H),(9,10,16) if not card else (13,11,10))
    a=Image.composite(a,tint,Image.fromarray((255*expo).astype('uint8')))
    d=ImageDraw.Draw(a)
    i=scene['i']
    if not card:
        sec=spec[i]['sec'].split('：')[-1]
        d.text((.05*W,.069*H),'忏 悔 录    ·    逐 句 精 读',font=face(22),fill='#aaa295',anchor='lm')
        d.text((.037*W,.069*H),'◆',font=face(14),fill='#e9c477',anchor='lm')
        d.text((.962*W,.069*H),'第 二 十 九 讲   ·   '+sec,font=face(22),fill='#b2a999',anchor='rm')
        d.text((.962*W,.107*H),scene['cap'],font=face(18),fill='#948f87',anchor='rm')
        if scene['title']:
            d.text((W*.5,H*.18),' '.join(scene['title']),font=face(29),fill='#e0c697',anchor='mm',stroke_width=1,stroke_fill='#191713')
    return np.frombuffer(a.tobytes('raw','BGRX'),np.uint8).reshape(H,W,4)
@lru_cache(maxsize=4)
def caption(row):
    t=data[row]['t'].rstrip('，。；：、')
    size=38
    while face(size,True).getlength(t)>.89*W:size-=1
    font=face(size,True);w,h=round(font.getlength(t))+32,round(W*.044)+10
    m=Image.new('L',(w,h))
    d=ImageDraw.Draw(m)
    d.text((w/2,h/2),t,font=font,anchor='mm',fill=255,stroke_width=max(1,W//920),stroke_fill=220)
    shadow=m.filter(ImageFilter.GaussianBlur(max(1,W/510)))
    a=Image.new('RGBA',(w,h),(4,4,5,0));a.putalpha(shadow)
    ImageDraw.Draw(a).text((w/2,h/2),t,font=font,anchor='mm',fill='#fffaf1',stroke_width=max(1,W//1024),stroke_fill=(10,8,6,195))
    return a.convert('RGBa').tobytes('raw','BGRa'),w,h
def raster(bg,xml,t,prev=None,mix=0):
    sub=None;sw=sh=0; alpha=1
    row=bisect_right(starts,t)-1
    if row>=0 and t<=data[row]['e']+.155:
        sub,sw,sh=caption(row)
    a=bg.copy()
    doc=xml.encode()
    if not plate.composite(a.ctypes.data,W,H,doc,len(doc),SW,TOP,sub,(W-sw)//2,round(H*.921-sh/2),sw,sh,alpha,prev.ctypes.data if prev is not None else None,round(mix*256),round(W*t/total)):
        (work/'broken.svg').write_bytes(doc)
        raise RuntimeError('SVG at %.2f'%t)
    return a
def make_im(a):return Image.frombytes('RGB',(W,H),a.tobytes(),'raw','BGRX')
def check(page,scenes,tag,lo,hi):
    ims=[];bad=[]
    for k,r in enumerate(scenes):
        i=r['i']
        if i<lo or i>hi:continue
        try:
            page.evaluate('openScene',k)
            d=r['end']
            if tag=='test':
                page.evaluate('frames',[.01,.5*d,.98*d])
                continue
            ts=[d*.38,d*.84]
            if d<3:ts=[d*.65]
            if d>18:ts=[3,.45*d,.85*d]
            bg=backdrop(r)
            for j,xml in zip(ts,page.evaluate('frames',ts)):
                im=make_im(raster(bg,xml,r['start']+j))
                im.save(work/f'{tag}{i}-{int(j*10)}.jpg',quality=94)
                mini=im.resize((400,225),Image.Resampling.LANCZOS)
                ImageDraw.Draw(mini).text((3,2),str(i),fill='#ffde98')
                ims.append(mini)
        except Exception as e:
            print(k,r['i'],str(e)[:500]);bad.append(i)
    for n in range(0,len(ims),15):
        chunk=ims[n:n+15]; out=Image.new('RGB',(1200,225*((len(chunk)+2)//3)))
        for j,im in enumerate(chunk):out.paste(im,(400*(j%3),225*(j//3)))
        out.save(work/f'{tag}-{n//15}.jpg',quality=94)
    print('检查完成',len(scenes),'场，异常',bad)
    if bad:sys.exit(1)
def render(page,scenes,args):
    fps=args.fps
    start=args.start
    stop=min(total,args.stop)
    t0=monotonic()
    x264=['-preset',args.preset,'-crf',str(args.crf),'-g',str(5*fps),'-threads','3','-tune','animation']
    proc=sp.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','yuv420p','-s',f'{W}x{H}','-r',str(fps),'-i','-','-an','-c:v','libx264',*x264,'-movflags','+faststart',args.out],stdin=sp.PIPE)
    yuv=np.empty(W*H*3//2,np.uint8);a=None;count=0
    for k,r in enumerate(scenes):
        offset=r['start']; d=r['end']
        f0=round(max(start,offset)*fps)
        f1=round(min(stop,offset+d)*fps)
        if f0>=f1:continue
        page.evaluate('openScene',k)
        bg=backdrop(r)
        prev=a
        for j in range(f0,f1,16):
            frames=range(j,min(j+16,f1))
            times=[n/fps-offset for n in frames]
            docs=page.evaluate('frames',times)
            for f,u,xml in zip(frames,times,docs):
                t=f/fps
                fade=max(0,1-max(0,u)/min(d/4,.46)) if prev is not None else 0
                a=raster(bg,xml,t,prev,fade*fade*(3-2*fade))
                if t<.8 or t>total-1.1:
                    a[:]=np.multiply(a,min(t/.8,(total-t)/1.1),dtype=np.float32).astype('uint8')
                plate.yuv(a.ctypes.data,W,H,yuv.ctypes.data)
                proc.stdin.write(yuv);count+=1
        print(f"{r['i']:3}  {t:7.2f}s   {count/(monotonic()-t0):.1f} fps    {r['bg']}",flush=True)
    proc.stdin.close()
    if proc.wait():raise RuntimeError('FFmpeg')
if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--check',choices=['opening','child','grace','all','test'])
    ap.add_argument('--lo',type=int,default=-1);ap.add_argument('--hi',type=int,default=205)
    ap.add_argument('--start',type=float,default=0);ap.add_argument('--stop',type=float,default=total)
    ap.add_argument('--width',type=int);ap.add_argument('--fps',type=int,default=24)
    ap.add_argument('--preset',default='veryfast');ap.add_argument('--crf',type=int,default=18)
    ap.add_argument('--out',default='.work/silent.mp4')
    args=ap.parse_args()
    dimensions(args.width or (960 if args.check else 1920))
    with sync_playwright() as p:
        b,page,scenes=setup(p,args.check if args.check in ['opening','child','grace'] else None)
        if args.check:check(page,scenes,args.check,args.lo,args.hi)
        else:
            json.dump(scenes,open(work/'scenes.json','w'),ensure_ascii=False,indent=1)
            render(page,scenes,args)
        b.close()
