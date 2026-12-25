from pathlib import Path
import json,ctypes as C,math,base64
import numpy as np
from PIL import Image
import cv2

W,H=1920,1080
image_dir=Path('../video/web/img')
FOCUS=json.loads((image_dir/'focus.js').read_text().strip().split('=',1)[1].strip().rstrip(';'))
BLEND=.8
def ease(p):return .5-.5*math.cos(math.pi*min(1,max(0,p)))

# 画作的第一遍通常是全景。重读、近景再用画廊提供的焦点。
def shots(reel):
    seen={}
    for k,r in enumerate(reel):
        src=r['bg']
        order=seen.get(src,0); seen[src]=order+1
        w,h,fy,pts=FOCUS[src]
        cx,cy,z=.5,max(.3,min(.67,fy)),1.01
        if order and pts and order%(len(pts)+1):
            cx,cy=pts[(order-1)%len(pts)]
            z=min(1.26,1.95/max(W/w,H/h))
            if z<1.12:cx,cy,z=.5,max(.31,min(.64,fy)),1.02
        if r['i']==-1:cx,cy,z=.52,.408,1.04
        if src=='avenue':cx,cy=.48,.583
        if src=='study' and r['i']!=-1:cy=max(.36,min(.62,cy))
        # 两段使用同一幅画时换局部，不重复相同的镜头。
        r['view']=(cx,cy,z)
        r['motion']=('in','right','out','up','in','left','down','out','left')[k%9]
        if src=='avenue':r['motion']='out'
        if src in ('ninth','wave'):r['motion']='left'
        if r['i']==205:r['motion']='in'

def grain():
    rng=np.random.default_rng(777)
    noise=(rng.random((3,256,256)).sum(0)-1.5)*110
    return np.tile(noise,(5,8))[:H,:W]*(.085/128)

class Film:
    def __init__(self,lib):
        self.lib=lib
        y,x=np.ogrid[-1:1:complex(H),-1:1:complex(W)]
        vig=np.sqrt((x*.74)**2+((y+.1)*.73)**2)
        shadow=np.interp(vig,[0,.48,.9,1.1],[.8,.98,.57,.36])
        stage=np.sqrt((x/.78)**2+((y-.07)/.766)**2)
        disc=np.interp(stage,[0,.34,.68,1],[.82,.78,.43,0])
        self.base=shadow*(1+grain())*(1-.49*np.clip((y-.58)*3.,0,1))
        self.mask=(self.base*(1-disc)).astype('float32')
        self.base=(self.base*.71).astype('float32')
        self.xy=np.empty((H,W,2),np.float32)
        self.grid=np.empty((270,480,2),np.float32)
        self.light=np.empty((H,W,4),np.uint8)
        self.last={}
    def scene(self,r):
        self.r=r
        self.key=r['bg']
        info=FOCUS[self.key]
        img=Image.open(image_dir/'soft'/(self.key+'.jpg')).convert('RGB')
        dx,dy=img.size
        if self.key in ('study','sunbeams','bible') and (image_dir/(self.key+'.jpg')).exists():
            img=Image.open(image_dir/(self.key+'.jpg')).convert('RGB')
            dx,dy=img.size
        gray=np.asarray(img.resize((36,36)).convert('L'))
        strength=min(.56,max(.275,50/(np.percentile(gray,56)+24)))
        self.card=r['i'] in (-1,205) or r.get('chapter',False)
        if self.card:strength*=.82
        if r['i']==205:strength*=.32
        if r.get('paper'):strength*=.65
        self.gain=np.clip((self.base if self.card else self.mask)*strength*256,1,255).round().astype('uint8')
        self.frame=cv2.cvtColor(np.asarray(img),cv2.COLOR_RGB2BGRA)
        path=image_dir/'depth'/(self.key+'.png')
        if not path.exists():path=Path('v2/depth')/path.name
        self.dep=cv2.imread(str(path),0).astype('float32')/255
        self.w=dx;self.h=dy
        self.last.clear()
    def render(self,t,air):
        r=self.r;d=r['end'];mi=r['motion']
        p=min(1,max(0,(t+.32)/(d+BLEND)))
        p=.56*p+.44*ease(p)
        zc=(2*p-1)
        # 让较短的画面走得更慢，视差始终跟随镜头方向。
        rate=min(1,(d+.55)/11)**.76
        if r['i'] in (-1,205):rate*=.75
        cx,cy,z=r['view']
        if mi in ('in','out'):
            z+=.042*rate*(p if mi=='in' else 1-p)
            ax,ay=.14,-.04
        else:
            ax,ay={'right':(-1,.11),'left':(1,-.09),'up':(.08,-1),'down':(-.09,1)}[mi]
            z+=.046*rate+.01
        vx=.5*min(1,(W*self.h)/(H*self.w))/z
        vy=.5*min(1,(H*self.w)/(W*self.h))/z
        mx=min(.012,(.5-vx)*.5);my=min(.012,(.5-vy)*.5)
        x=min(1-vx-mx,max(vx+mx,cx))+ax*zc*.031*rate*vx
        y=min(1-vy-my,max(vy+my,cy))+ay*zc*.031*rate*vy
        x=min(1-vx-.002,max(vx+.002,x));y=min(1-vy-.002,max(vy+.002,y))
        dep=self.dep;dh,dw=dep.shape
        self.lib.mesh(self.grid.ctypes.data,dep.ctypes.data,dw,dh,self.w,self.h,
                      x,y,vx,vy,ax*zc*.018*rate*vx,ay*zc*.018*rate*vy,.022*rate*zc*(1 if mi!='out' else -1))
        cv2.resize(self.grid,(W,H),dst=self.xy,interpolation=cv2.INTER_LINEAR)
        dx,dy=2*vx*self.w/W,2*vy*self.h/H
        self.lib.coords(self.xy.ctypes.data,(x-vx)*self.w+dx/2-.5,(y-vy)*self.h+dy/2-.5,dx,dy)
        a=cv2.remap(self.frame,self.xy,None,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        cv2.resize(air,(W,H),dst=self.light,interpolation=cv2.INTER_LINEAR)
        self.lib.screen(a.ctypes.data,self.gain.ctypes.data,self.light.ctypes.data,W*H)
        return a

# 读取工程原来的 bg.js。光影层更新到每个输出帧，并保持微尘的位置连续。
class Atmosphere:
    def __init__(self,page,scene):
        self.page=page
        self.r=scene
        self.cache={}
    def fetch(self,ts):
        r=self.r;i=r['i']
        fx=910 if r['bg'] not in ('sunbeams','letter','monica_s') else 675
        if i==-1: L,R,D=.28,.26,.52
        elif i==205:L,R,D=.72,1.38,.72
        elif r.get('chapter'):L,R,D=.26,.55,.56
        elif r.get('paper'):L,R,D=.1,.15,.26
        else:L,R,D=.119,.153,.46
        keys=sorted(set(n for t in ts for n in (math.floor(t*6),math.floor(t*6)+1)) - set(self.cache))
        if keys:
            query=[[r['start']+j/6,L,R,fx,D,.016] for j in keys]
            pngs=self.page.evaluate('airFrames',query)
            for j,data in zip(keys,pngs):
                im=cv2.imdecode(np.frombuffer(base64.b64decode(data),np.uint8),1)
                self.cache[j]=cv2.cvtColor(cv2.convertScaleAbs(im,alpha=.59 if i!=205 else .91),cv2.COLOR_BGR2BGRA)
        for t in ts:
            k=math.floor(t*6);v=t*6-k
            yield cv2.addWeighted(self.cache[k],1-v,self.cache[k+1],v,0)
