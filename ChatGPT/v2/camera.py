"""沿用本人录制的 shots.js。背景按讲稿句序取时，独立于人物动作和字幕。"""
from pathlib import Path
from functools import lru_cache
from bisect import bisect_right
import json,ctypes as C,math,base64
import numpy as np
from PIL import Image
import cv2

W,H=1920,1080
image_dir=Path('../video/web/img')
FOCUS=json.loads((image_dir/'focus.js').read_text().strip().split('=',1)[1].strip().rstrip(';'))
X=.7
def ease(p):return .5-.5*math.cos(math.pi*min(1,max(0,p)))
def clamp(t,lo=0.,hi=1.):return min(hi,max(lo,t))
def shots(page,reel,rows,total):
    # self13 / self15 / self22 的参数。保留同一句中已经安排好的换画点。
    page.add_script_tag(path='../video/web/shots.js')
    first={r['i']:r['s'] for r in reversed(rows)}
    starts=sorted({*first.values(),*(r['start'] for r in reel[1:-1])})
    bgstarts=[r['start'] for r in reel]
    starts=[a for a in starts if a>=bgstarts[1]-.001]
    cuts=[];names=[]
    for j,(a,b) in enumerate(zip(starts,starts[1:]+[bgstarts[-1]])):
        i=bisect_right(bgstarts,a+.001)-1
        if i<1:i=1
        scene=reel[i]
        key=f'c{j+1:03}'
        if not names or abs(scene['start']-a)<.002:names.append(key+':'+scene['bg'])
        end=min(b,max([r['e'] for r in rows if a<=r['s']<b]+[a+.1]))
        if end<a+.12:end=b
        cuts.append(dict(id=key,start=a,dur=end-a,end=end))
    plan=page.evaluate('''([data,plan])=>planShots(data,plan,{prefer:true,gap:4,long:6}).map(s=>({...s,cap:SHOT_CAPS[s.src]||''}))''',
         [dict(cues=cuts,subs=[dict(s=x['s']) for x in rows],total=total),' '.join(names)])
    if len(plan)>1 and bgstarts[-1]-plan[-1]['a']<2.6 and plan[-1]['src']==plan[-2]['src']:
        plan.pop()
    for r in [reel[0],reel[-1]]:
        plan.append(dict(a=r['start'],src=r['bg'],mv='in',z=1,f=[.5,.408],cap=r['cap'],bookend=True))
    plan.sort(key=lambda shot:shot['a'])
    for k,s in enumerate(plan):
        s['b']=plan[k+1]['a'] if k+1<len(plan) else total
        assert s['b']>s['a']
        w,h,cy,pts=FOCUS[s['src']]
        cover=max(W/w,H/h)
        if cover>1.75:
            scale=min(.94*H/h,.80*W/w,1.5)
            s['fit']=[scale*w,scale*h]
            continue
        z=min(s['z'],1.9/cover)
        f=s['f']
        if z<1.15 and s['z']>1:
            z=1;f=[.5,clamp(cy,.38,.62)]
        iw,ih=w*cover*z,h*cover*z
        ox=clamp(f[0]*iw,W/2,iw-W/2)
        oy=clamp(f[1]*ih,H/2,ih-H/2)
        # 保留六个像素的余量。水平最多移动 140 像素，垂直最多 90 像素。
        px=clamp(1.06*min(ox,iw-ox)-W/2-6,0,70)
        py=clamp(1.06*min(oy,ih-oy)-H/2-6,0,45)
        s['geo']=[iw,ih,ox,oy,px,py]
    durations=[s['b']-s['a'] for s in plan]
    print('背景镜头',len(plan),'平均 %.2f 秒，中位 %.2f 秒'%(np.mean(durations),np.median(durations)),flush=True)
    return plan

def grain():
    rng=np.random.default_rng(777)
    noise=(rng.random((3,256,256)).sum(0)-1.5)*110
    return np.tile(noise,(5,8))[:H,:W]*(.085/128)

def read_img(path):
    x=cv2.imread(str(path))
    if x is None:raise FileNotFoundError(path)
    return cv2.cvtColor(x,cv2.COLOR_BGR2BGRA)
def zoom(img,w,h,ox,oy,scale,tx=0,ty=0):
    sy,sx=img.shape[:2]
    a,b=w*scale/sx,h*scale/sy
    transform=np.array([[a,0,W/2-ox*scale+tx+(a-1)/2],[0,b,H/2-oy*scale+ty+(b-1)/2]],dtype='float64')
    return cv2.warpAffine(img,transform,(W,H),borderMode=cv2.BORDER_REPLICATE)

class Film:
    def __init__(self,lib,plan):
        self.lib=lib
        self.plan=plan
        self.starts=[r['a'] for r in plan]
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
    def scene(self,r):
        self.r=r
        self.mode='closing' if r['i']==205 else 'card' if r['card'] else 'paper' if r['paper'] else 'normal'
    @lru_cache(5)
    def asset(self,src,fit):
        jpg=src+'.jpg'
        path=image_dir/'soft'/jpg
        if fit or src in ('study','sunbeams','bible'):
            path=next(p for p in [image_dir/jpg,Path('.work/v3/art')/jpg,path] if p.exists())
        img=read_img(path)
        small=cv2.resize(img,(36,36),interpolation=cv2.INTER_AREA)
        g=cv2.cvtColor(small,cv2.COLOR_BGRA2GRAY)
        strength=clamp(50/(np.percentile(g,56)+24),.275,.56)
        if fit: return img,read_img(image_dir/'blur'/jpg),strength
        depth=image_dir/'depth'/(src+'.png')
        if not depth.exists():depth=Path('v2/depth')/depth.name
        return img,cv2.imread(str(depth),0).astype('float32')/255,strength
    @lru_cache(8)
    def gain(self,strength,mode):
        amp={'card':.82,'closing':.32,'paper':.65,'normal':1}[mode]
        return np.clip((self.base if mode in ('card','closing') else self.mask)*(amp*strength*256),1,255).round().astype('uint8')
    def draw(self,k,t):
        s=self.plan[k]
        p=clamp((t-s['a']+X/2)/(s['b']-s['a']+X))
        mv=s['mv'];u=2*p-1
        img,aux,strength=self.asset(s['src'],'fit' in s)
        if 'fit' in s:
            # 小画原图居中，模糊铺底与中心反向推拉。两层分别按亚像素位置采样。
            v=p if mv in ('in','left','up') else 1-p
            bh,bw=aux.shape[:2];cover=max(W/bw,H/bh)
            a=zoom(aux,bw*cover,bh*cover,bw*cover/2,bh*cover/2,1.18-.1*v,W*.015*(2*v-1))
            iw,ih=s['fit'];scale=1+.06*v
            l=(W-iw*scale)*.5;b=(H-ih*scale)*.5
            self.lib.mount(a.ctypes.data,img.ctypes.data,img.shape[1],img.shape[0],l,b)
        else:
            iw,ih,ox,oy,px,py=s['geo']
            # 对应 makeShots 的变换原点。镜头匀速行进，只有换画使用正弦淡化。
            scale=1+.06*(p if mv=='in' else 1-p if mv=='out' else 1)
            tx=px*u*{'right':1,'left':-1}.get(mv,0)
            ty=py*u*{'down':1,'up':-1}.get(mv,0)
            x=(ox-tx/scale)/iw;y=(oy-ty/scale)/ih
            vx=W/(2*iw*scale);vy=H/(2*ih*scale)
            # 以画面中心为焦平面。正文的小幅纵深不影响主镜头的方向和速度。
            depth=aux;dh,dw=depth.shape
            h,w=img.shape[:2]
            ax=-tx/W;ay=-ty/H
            dz=.05*ease(p) if s.get('bookend') else .013*(scale-1)/.06
            self.lib.mesh(self.grid.ctypes.data,depth.ctypes.data,dw,dh,w,h,
                          x,y,vx,vy,ax*.19*vx,ay*.19*vy,dz)
            cv2.resize(self.grid,(W,H),dst=self.xy,interpolation=cv2.INTER_LINEAR)
            dx,dy=2*vx*w/W,2*vy*h/H
            self.lib.coords(self.xy.ctypes.data,(x-vx)*w+dx/2-.5,(y-vy)*h+dy/2-.5,dx,dy)
            a=cv2.remap(img,self.xy,None,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        self.lib.screen(a.ctypes.data,self.gain(strength,self.mode).ctypes.data,self.light.ctypes.data,W*H)
        return a
    def render(self,t,air):
        t+=self.r['start']
        cv2.resize(air,(W,H),dst=self.light,interpolation=cv2.INTER_LINEAR)
        j=max(0,bisect_right(self.starts,t+X*.5)-1)
        layer=self.draw(j,t)
        amt=ease((t-self.starts[j]+X*.5)/X)
        if j>0 and amt<1:
            other=self.draw(j-1,t)
            cv2.addWeighted(layer,amt,other,1-amt,0,dst=layer)
        self.cap=self.plan[j]['cap']
        self.capAlpha=1.
        if j>0 and self.plan[j-1]['cap']!=self.cap and amt<1:
            if amt<.5:self.cap=self.plan[j-1]['cap']
            self.capAlpha=abs(2*amt-1)
        return layer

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
