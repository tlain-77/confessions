"""卷二手绘旁注。笔画按弧长展开，显隐随实录字头和当前场景的剩余时间调整。"""
from pathlib import Path
from functools import lru_cache
import math
import re
import numpy as np
from svgpathtools import parse_path

ROOT=Path(__file__).resolve().parent
INK={line.split(' ',1)[0]:line.split(' ',1)[1] for line in
     (ROOT/'笔迹.txt').read_text().splitlines() if line and not line.startswith('#')}
HAN=re.compile('[^一-鿿]')

def parse_notes(ep):
    from common import path
    for line in (path(ep)/'旁注.tsv').read_text().splitlines():
        number,token,mode,ink,name,idea=line.split('\t')
        if mode not in ('化','映','绘','线','圈') or not all((token,ink,name,idea)):
            raise ValueError(line)
        if ep>=34 and mode not in ('线','圈'):
            raise ValueError('本组只接受依附正文的标记，图像请放回主体动作中')
        if mode in ('化','映','绘'):
            keys=ink.split('>')
            if not (len(keys)==(1 if mode=='绘' else 2) and all(x in INK for x in keys)):
                raise ValueError(line)
        yield int(number),token,mode,ink,name,idea


def inscription(row,term,mode):
    from lettering import font,measure
    s,face,size,space,_=row['item']
    f=font(face,size)
    prefix=s[:s.index(term)]
    left=row['x']-measure(f,s,space)/4
    if prefix:left+=measure(f,prefix,space)/2+space
    width=measure(f,term,space)/2
    return dict(x=round(left+width/2),y=row['y'],height=size,width=round(width),
                wait=max(0,row['time']+.68))


def position(row,mode):
    # 读书页宽 1380。演员最宽 1540。图案只在确定没有字和动作的留白里绘制。
    k=row['k']
    west=(k*5//3)%2
    if not row['paper'] and row['kind'] not in ('sequence','question'):
        low=min(i['y']-i['item'][2]*.61 for i in row['items'])
        high=max(i['y']+i['item'][2]*.61 for i in row['items'])
        if high<691 and k%3!=0:
            return dict(x=960,y=round((high+897)/2),size=136,vertical=False)
        if low>346 and k%3!=1:
            return dict(x=960,y=round((158+low)/2),size=128,vertical=False)
    if row['kind']=='sequence':
        margin=(1920-row['actorWidth'])//2
    elif row['paper'] or row['kind']=='question':margin=270
    else:margin=206
    center=round(margin/2+17)
    return dict(x=center if west else 1920-center,
                y=(566 if row.get('mixed') else 510)+[0,-46,63][k%3],
                size=min(139,margin-68),vertical=True)


def annotate(ep,reel,rows):
    for k,word,mode,ink,title,_ in parse_notes(ep):
        r=reel[k]
        if r['card'] or r.get('accent') or r['k']!=k:raise ValueError((ep,k))
        times=[];text=''
        for row in rows:
            if r['i']<=row['i']<=r['last']:
                text+=HAN.sub('',row['t'])
                times.extend(row['words'])
        w=HAN.sub('',word)
        if not w or w not in text or len(times)!=len(text):
            raise ValueError((ep,k,word,text))
        at=round(times[text.index(w)]-r['start'],3)
        if mode in ('线','圈'):
            hit=next((a for a in r.get('items',[]) if ink in a['item'][0]),None)
            if not hit:raise ValueError((ep,k,ink))
            layout=inscription(hit,ink,mode)
            layout['labels']=[[*a['item'][:4],a['x'],a['y']] for a in r['items']]
            start=max(.12,layout['wait'],at-.09)
        else:
            layout=position(r,mode)
            start=max(.18,at-({'化':1.59,'映':1.13,'绘':.25}[mode]))
        # 一个旁注只做一次。在镜头交叠前收笔。
        limit={'线':3.42,'圈':3.78,'绘':4.24,'映':5.18,'化':5.45}[mode]
        start=min(start,r['end']-1.45)
        span=min(limit,r['end']-start-.12)
        if not (at>=-.001 and at<r['end'] and start>=0 and span>1.2):raise ValueError((k,start,span))
        r['accent']=dict(token=word,at=at,mode=mode,ink=ink,title=title,
                         start=round(start,3),span=round(span,3),**layout)


@lru_cache(100)
def pen(ink):
    # 将二次曲线、三次曲线和圆弧拆成密集的短线，抬笔时不在两段之间拉线。
    strokes=[]
    for shade,part in enumerate(INK[ink].split('|')):
        for curve in parse_path(part).continuous_subpaths():
            points=[]
            for seg in curve:
                steps=max(3,math.ceil(seg.length()/1.24))
                points.extend((p.real-50,p.imag-50) for p in (seg.point(j/steps) for j in range(steps)))
            points.append((curve.end.real-50,curve.end.imag-50))
            strokes.append((shade,np.array(points,dtype=np.float32)))
    return strokes


def smooth(t):
    v=max(0.,min(1.,t))
    return v*v*(3-2*v)


@lru_cache(50)
def safe_area(items,x,y,w,h):
    # 留出正文笔画及抗锯齿边缘。使用与主画面相同的字距和字体。
    import cv2
    from PIL import Image,ImageDraw
    from lettering import font,measure
    mask=Image.new('L',(w,h))
    pen=ImageDraw.Draw(mask)
    for msg,face,size,pad,cx,cy in items:
        f=font(face,size)
        left=cx-x-measure(f,msg,pad)/4
        small=f.font_variant(size=size)
        for ch in msg:
            pen.text((left,cy-y),ch,fill=255,font=small,anchor='lm')
            left+=f.getlength(ch)/2+pad
    return cv2.dilate(np.asarray(mask),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,9)))>12


def stamp(picture,art,t,over):
    import cv2
    elapsed=t-art['start']
    span=art['span']
    if not 0<elapsed<span:return
    mode=art['mode']
    hold=smooth(elapsed/.21)*smooth((span-elapsed)/min(.81,span*.27))
    if hold<.007:return
    mark=mode in ('线','圈')
    if mark:
        w=art['width']+56;h=round(art['height']*1.48)+28
    else:
        scale=art['size']
        w=h=scale+26
        if mode=='映':
            if art['vertical']:h=round(scale*2.3)+24
            else:w=round(scale*2.3)+24
    x=art['x']-w//2;y=art['y']-h//2
    if not (0<=x and 0<=y and x+w<=1920 and y+h<=950):raise ValueError((art,x,y,w,h))
    aa=3
    canvas=np.zeros((h*aa,w*aa,4),np.uint8)
    gold=(135,202,241)
    jade=(199,214,163)
    cream=(190,230,255)
    def line(points,rgb,thick=2.45,alpha=1.):
        if len(points)<2 or alpha<=.01:return
        q=np.rint((points+[w/2,h/2])*aa).astype(np.int32)
        color=tuple(round(v*alpha) for v in (*rgb,255))
        cv2.polylines(canvas,[q],False,color,max(1,round(thick*aa)),cv2.LINE_AA)
    def draw(key,progress,opacity=1.,dx=0,dy=0,zoom=1.,warm=True):
        if progress<=0 or opacity<.01:return
        strokes=pen(key)
        left=round(sum(len(p) for _,p in strokes)*progress)
        for shade,p in strokes:
            if left<2:break
            pts=p[:left]*(scale*zoom/100)+[dx,dy]
            line(pts,(gold if warm else cream) if not shade else jade,2.35 if shade else 2.76,opacity)
            if 0<left<len(p):line(pts[-4:],cream,3.1,opacity)
            left-=len(p)
    if mark:
        f=smooth(elapsed/min(span*.42,.86))
        u=np.linspace(0,f,max(4,round(120*f)))
        if mode=='线':
            points=np.stack(((u-.5)*(art['width']+7),art['height']*.587+1.8*np.sin(5.7*u+.15)),axis=1)
            line(points,gold,2.8)
            line(points[-6:],cream,1.65)
        else:
            a=2*math.pi*(u*1.015+.68)
            # 圆角的长圈，笔锋避开首尾两个方块字。
            xx=np.sign(np.cos(a))*np.abs(np.cos(a))**.39*(art['width']/2+4.3)
            yy=np.sign(np.sin(a))*np.abs(np.sin(a))**.5*(art['height']*.62+2)-xx*.013+u*2
            line(np.stack((xx,yy),axis=1),gold,2.42,.93)
        hold*=.78
    else:
        keys=art['ink'].split('>')
        drift=(1-smooth(elapsed/min(1.5,span*.4)))*4
        if mode=='绘':
            draw(keys[0],smooth(elapsed/min(span*.44,1.55)),dy=drift)
        elif mode=='映':
            vertical=art['vertical']
            axis=np.array([0.,1.]) if vertical else np.array([1.,0.])
            dx,dy=axis*(scale*.65)
            q=elapsed/min(span,4.15)
            draw(keys[0],smooth(q/.245),dx=-dx,dy=-dy,zoom=.84)
            f=smooth((q-.21)/.19)
            if f>0:
                u=np.linspace(0,f,32)
                points=np.outer((u-.5)*scale*.58,axis)+np.outer(3*np.sin(u*math.pi),axis[::-1])
                line(points,jade,1.85,.85)
            draw(keys[1],smooth((q-.34)/.28),dx=dx,dy=dy,zoom=.84,warm=False)
        else:
            q=elapsed/min(span,4.15)
            transit=smooth((q-.275)/.222)
            draw(keys[0],smooth(q/.25),1-transit,dy=drift+transit*5,zoom=1-.12*transit)
            draw(keys[1],smooth((q-.365)/.30),transit,dy=(1-transit)*5,zoom=.92+.08*transit,warm=False)
    stamp_img=cv2.resize(canvas,(w,h),interpolation=cv2.INTER_AREA)
    if mark:
        protected=safe_area(tuple(map(tuple,art['labels'])),x,y,w,h)
        stamp_img[protected]=0
    # 半透明棕色描边只落在纸外或字间，帮助线条从亮色油画上分离。
    shadow=np.zeros_like(stamp_img)
    shadow[:,:,3]=cv2.GaussianBlur(stamp_img[:,:,3],(11,11),2.8)
    if mark:shadow[protected]=0
    over(picture.ctypes.data,shadow.ctypes.data,x,y,w,h,round(hold*161))
    over(picture.ctypes.data,stamp_img.ctypes.data,x,y,w,h,round(hold*231))
