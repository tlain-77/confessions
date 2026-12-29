"""全幅插画共用画笔。1600×900 舞台，以逐帧重绘的矢量图形、前后景和灯光叙事。"""
from math import sin,cos,pi,sqrt,exp,atan2,degrees
from random import Random
from functools import lru_cache
import numpy as np
import cv2

def sat(v):
    return min(1.,max(0.,v))

def ease(v):
    x=sat(v)
    return x*x*(3-2*x)

def at(t,start,duration=1.):
    return ease((t-start)/duration)

def pulse(t,start,stop,edge=.64):
    return at(t,start,edge)*at(stop,t,edge)

def lerp(a,b,f):
    return a+(b-a)*f

def attrs(fill,stroke=None,width=1,alpha=1):
    a=f'fill="{fill}"'
    if stroke:a+=f' stroke="{stroke}" stroke-width="{width}"'
    if alpha<1:
        prop=('stroke-opacity' if fill=='none' else 'fill-opacity' if not stroke else 'opacity')
        a+=f' {prop}="{sat(alpha):.3f}"'
    return a

def path(d,fill='none',stroke=None,width=1,alpha=1):
    return f'<path d="{d}" {attrs(fill,stroke,width,alpha)}/>'

def line(d,color,width=2,alpha=1):
    return path(d,'none',color,width,alpha)

def oval(x,y,a,b,col,alpha=1,angle=0,edge=None,width=1):
    rot=f' transform="rotate({angle:.3f} {x:.3f} {y:.3f})"' if angle else ''
    return f'<ellipse cx="{x:.3f}" cy="{y:.3f}" rx="{max(0,a):.3f}" ry="{max(0,b):.3f}" {attrs(col,edge,width,alpha)}{rot}/>'

def rect(x,y,w,h,c,r=0,alpha=1):
    return f'<rect x="{x}" y="{y}" width="{max(0,w)}" height="{max(0,h)}" rx="{r}" {attrs(c,alpha=alpha)}/>'

def g(parts,x=0,y=0,angle=0,scale=1,alpha=1,sy=None):
    if alpha<=0 or not scale:return ''
    body=parts if isinstance(parts,str) else ''.join(parts)
    sy=scale if sy is None else sy
    return f'<g transform="translate({x:.3f} {y:.3f}) rotate({angle:.3f}) scale({scale:.5f} {sy:.5f})" opacity="{sat(alpha):.3f}">{body}</g>'

def gradient(key,colors,radial=False,horizontal=False):
    tag='radialGradient' if radial else 'linearGradient'
    attr='' if radial or horizontal else ' x2="0%" y2="100%"'
    stops=[]
    for i,row in enumerate(colors):
        color,a=(row,1.) if isinstance(row,str) else row
        stops.append(f'<stop offset="{100*i/(len(colors)-1):.2f}%" stop-color="{color}" stop-opacity="{a}"/>')
    return f'<{tag} id="{key}"{attr}>'+''.join(stops)+f'</{tag}>'

def ref(key):return f'url(#{key})'

def points(pts):
    return 'M'+' '.join(f'{x:.2f},{y:.2f}' for x,y in pts)

def coast(seed,x,y,w,h,unit=40):
    rng=Random(seed)
    return [(x+i*unit,y+h*(rng.random()-.5)) for i in range(int(w/unit)+2)]

def ridge(seed,x,y,w,h,fill,unit=40):
    return path(points(coast(seed,x,y,w,h,unit))+f'L{x+w+unit*2} 1000H{x}Z',fill)

def node(x,y,r,alpha=1):
    return oval(x,y,r*6,r*6,ref('aura'),alpha)+oval(x,y,r,r,'#fff0ae',alpha)

def mote(t,seed,n,x,y,w,h,drift=1,alpha=.75):
    rng=Random(seed)
    result=[]
    for i in range(n):
        u=rng.random();v=rng.random();r=rng.uniform(.75,2.75)
        a=alpha*(.62+.37*sin(t*.9+i*5.3))
        result.append(oval(x+u*w+sin(.41*t+i*23)*drift*13,y+v*h-drift*(5*t+7*cos(t*.63-i)),r,r,'#f7d392',a))
    return ''.join(result)

@lru_cache(maxsize=1)
def paper():
    # 固定纤维肌理。整场固定同一张底纸，平移画层时边缘没有噪点闪烁。
    rand=np.random.default_rng(57)
    grain=rand.normal(0,2.1,(1080,1920)).astype('float32')
    grain+=cv2.resize(rand.normal(0,1.24,(180,210)).astype('float32'),(1920,1080),interpolation=cv2.INTER_CUBIC)
    grain+=cv2.resize(rand.normal(0,1.3,(90,48)).astype('float32'),(1920,1080),interpolation=cv2.INTER_CUBIC)
    grain=grain.round().clip(-9,9).astype(np.int16)
    return np.stack((grain,grain,grain,np.zeros_like(grain)),axis=2)

BASE=gradient('aura',[('#fff4cb',.94),('#ffba65',.38),('#ffb151',.08),('#f5a446',0)],True)
BASE+=gradient('vignette',[('#10121d',0),('#10121d',0),('#120f1c',.07),('#100e14',.38)],True)
BASE+=gradient('caption',[('#130f1c',0),('#130e17',.58),('#0b0b13',.97)])
BASE+=gradient('brow',[('#0b0e18',.69),('#111525',.22),('#111525',0)])

def canvas(lib,defs,layers):
    xml=('<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" '
         'stroke-linecap="round" stroke-linejoin="round"><defs>'+BASE+''.join(defs)+'</defs>'+
         ''.join(layers)+rect(0,0,1600,900,ref('vignette'))+rect(0,0,1600,176,ref('brow'))+
         rect(0,705,1600,195,ref('caption'))+'</svg>').encode()
    a=np.zeros((1620,2880,4),np.uint8)
    if not lib.svg(a.ctypes.data,2880,1620,xml,len(xml),1.8):raise ValueError('全幅画面栅格化失败')
    out=cv2.resize(a,(1920,1080),interpolation=cv2.INTER_AREA)
    cv2.add(out,paper(),dst=out,dtype=cv2.CV_8U)
    return out

def title(lib,img,text,x,y,size,opacity=1,family='kai',color='#ffefc9',tracking=2):
    from lettering import put
    put(lib.over,img,[(text,family,size,tracking,color)],round(1.2*x),round(1.2*y),sat(opacity))


@lru_cache(12)
def ink_wash(w,h):
    """说明文字背后一层向外化开的淡墨，随字一起淡入，不盖住整幅画。"""
    x=np.linspace(-1,1,w,dtype=np.float32)[None,:]
    y=np.linspace(-1,1,h,dtype=np.float32)[:,None]
    dark=np.clip(1-x**4-y**4,0,1)
    alpha=dark*dark*(3-2*dark)
    a=np.zeros((h,w,4),np.uint8)
    a[:,:,3]=np.rint(alpha*150).astype(np.uint8)
    return a


def explain(lib,img,t,notes):
    """声画同步的短说明。坐标按 1600×900 取文字中心，题签可省。"""
    from lettering import glyphs,put
    for note in notes:
        a,b=note['start'],note['stop']
        opacity=pulse(t,a,b,min(.56,(b-a)*.3))
        if opacity<.001:continue
        x,y=round(1.2*note['x']),round(1.2*note['y'])
        rows=[((note['text'],'kai',note.get('size',45),2,'#fff1ce'),y)]
        if note.get('label'):
            rows.append(((note['label'],'serif',30,3,'#ffcd88'),y-61))
        width=max(glyphs((text,)).shape[1] for text,_ in rows)
        w,h=width+184,259 if len(rows)>1 else 184
        left,top=x-w//2,(rows[-1][1]+y-h)//2
        # 在画面边沿裁掉墨晕，正文另设眉题、字幕安全边界。
        l,r=max(0,left),min(1920,left+w)
        u,v=max(0,top),min(1080,top+h)
        wash=np.ascontiguousarray(ink_wash(w,h)[u-top:v-top,l-left:r-left])
        lib.over(img.ctypes.data,wash.ctypes.data,l,u,r-l,v-u,round(255*opacity))
        for text,cy in rows:
            put(lib.over,img,[text],x,cy,opacity)
