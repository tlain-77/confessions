"""第 28 讲的彩饰首字原文页。排版沿用 video/web/lec.css 的 .lq.ms。"""
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
import render
from lettering import font,fade

REREAD=[20,29,50,62,72,90,98,120,131]
W=1380
BORDER=64
def bgr(img):
    return np.frombuffer(img.convert('RGBa').tobytes('raw','BGRa'),np.uint8).reshape(img.height,img.width,4)

@lru_cache(5)
def stock(h):
    # 颜色取自原工程的三层渐变。轻微的固定纸纹不随帧闪动。
    y,x=np.ogrid[0:1:complex(h),0:1:complex(W)]
    hi=.6*np.clip(1-np.hypot((x-.28)/.49,(y-.18)/.42),0,1)
    low=.2*np.clip(1-np.hypot((x-.86)/.42,(y-.92)/.49),0,1)
    edge=np.exp(-np.minimum(np.minimum(x,1-x)*W,np.minimum(y,1-y)*h)/20)*.22
    base=[]
    noise=np.random.default_rng(1321).normal(0,1.2,(h,W))
    for a,b,c,d,e in zip((240,228,198),(227,207,163),(255,251,238),(140,98,48),(118,78,30)):
        v=a+(b-a)*y
        v=v*(1-hi)+c*hi
        v=v*(1-low)+d*low
        v=v*(1-edge)+e*edge+noise
        base.append(np.clip(np.rint(v),0,255).astype('uint8'))
    page=Image.fromarray(np.stack(base,axis=-1))
    pen=ImageDraw.Draw(page,'RGBA')
    for z,alpha,weight in [(14,80,1),(20,116,2)]:
        pen.rectangle([z,z,W-z-1,h-z-1],outline=(146,40,26,alpha),width=weight)
    canvas=Image.new('RGBA',(W+BORDER*2,h+2*BORDER))
    ImageDraw.Draw(canvas).rectangle((BORDER,BORDER+15,BORDER+W,BORDER+h+15),fill=(0,0,0,176))
    canvas=canvas.filter(ImageFilter.GaussianBlur(19))
    canvas.paste(page,(BORDER,BORDER))
    return canvas

def cap(ch,size):
    w=round(size*2.97)
    n=w*2
    out=Image.new('RGBA',(n+56,n+56))
    ImageDraw.Draw(out).rectangle((29,37,n+27,n+33),fill=(64,24,12,94))
    out=out.filter(ImageFilter.GaussianBlur(11))
    d=ImageDraw.Draw(out)
    for j in range(n):
        p=j/n
        d.line((28,28+j,27+n,28+j),tuple(round(a+p*(b-a)) for a,b in zip((178,58,36),(111,27,17))))
    for j,c,wt in [(0,'#e9be71',6),(6,'#741e13',8),(14,'#d89b5d',2)]:
        d.rectangle((28+j,28+j,n+27-j,n+27-j),outline=c,width=wt)
    f=font('bold',round(2.26*size))
    d.text((28+w,28+w-5),ch,font=f,fill='#fbecc8',anchor='mm')
    return bgr(out.resize((w+28,w+28),Image.Resampling.LANCZOS))

def ink(s,sz):
    img=Image.new('RGBA',(sz*len(s)*2+32,sz*3))
    d=ImageDraw.Draw(img)
    d.text((16,img.height//2),s,font=font('bold',sz),fill='#2b2015',anchor='lm')
    return bgr(img.resize((img.width//2,img.height//2),Image.Resampling.LANCZOS))

def layout(chars,sz):
    """标点随前一个字；换行时避免末行只排一二字。"""
    rows=[]
    for ch in chars:
        if render.clean(ch): rows.append(ch)
        else:rows[-1]+=ch
    lines=[[]]
    for c in rows[1:]:
        room=int((W-200)/sz-(3.43 if len(lines)<3 else 0))
        if sum(map(len,lines[-1]))+len(c)>room: lines.append([])
        lines[-1].append(c)
    if len(lines)>1 and len(lines[-1])<3 and len(lines[-2])>6:
        lines[-1][:0]=lines[-2][-3:]
        lines[-2]=lines[-2][:-3]
    return rows[0],lines

class Page:
    def __init__(self,r):
        i=r['i'];repeat=i in REREAD
        if 'passage' in r:
            label,sub,times=r['passage']
        else:
            j=REREAD.index(i) if repeat else i-8
            sub=render.spec[i]['sub'].strip('"')
            times=render.align()[i]['times']
            label='卷一 · 第二十章 · '+('第'+'一二三四五六七八九'[j]+'句' if repeat else '通读')
        self.appear=r.get('inkFade',.22)
        # 通读用原稿文字，字幕用实录转写。长句略收字号，让末行保持在安全区内。
        for size in [58,55,52,50,48,46,44]:
            first,lines=layout(sub,size)
            line=round(size*1.62)
            h=128+line*max(2,len(lines))+71
            if h<=674: break
        x0=(1920-W)//2;y0=round(524-h/2)
        sheet=stock(h).copy()
        tag=Image.new('RGBA',(1700,110))
        pen=ImageDraw.Draw(tag);f=font('sans',26);x=0
        for ch in label:
            pen.text((x,52),ch,font=f,anchor='lm',fill='#992d1e')
            x+=f.getlength(ch)+17.68
        sheet.alpha_composite(tag.resize((850,55),Image.Resampling.LANCZOS),(BORDER+101,BORDER+55))
        self.stock=bgr(sheet)
        self.x=x0-BORDER;self.y=y0-BORDER
        assert self.y>0 and self.y+self.stock.shape[0]<1080
        self.inks=[]
        def emit(x,y,a):
            # 连读时末字提前一点落定，下一页显现之前仍可读清全句。
            cursor=len(self.inks)
            t=min(r['end']-(1.04 if self.appear>.3 else .49),times[cursor]-r['start']-.18)
            self.inks.append((t,a,int(x),int(y)))
        initial=cap(first[0],size)
        emit(x0+100-14,y0+128+line-initial.shape[0]//2,initial)
        # 如「主，你是伟大的」，把首字后的停顿排在首字与首行间，和首字一起显现。
        if len(first)>1:
            assert first[1:] in ('，','！','。','？','、','：','；')
            side=ink(first[1:],round(size*.66))
            self.tail=(self.inks[0][0],side,round(x0+100+size*3.01)-8,
                       y0+128+line//2-side.shape[0]//2)
        else:self.tail=None
        for n,row in enumerate(lines):
            x=x0+100+(round(size*3.43) if n<2 else 0)
            y=y0+128+n*line+line//2
            for cell in row:
                g=ink(cell,size)
                emit(x-8,y-g.shape[0]//2,g)
                x+=font('bold',size).getlength(cell)/2 if any(c.isascii() for c in cell) else len(cell)*size
        assert len(self.inks)==len(times),(i,len(self.inks),len(times))
    def paint(self,pic,t,overlay):
        def place(a,x,y,alpha):
            h,w=a.shape[:2]
            overlay(pic.ctypes.data,a.ctypes.data,x,y,w,h,alpha)
        place(self.stock,self.x,self.y,255)
        for start,g,x,y in ([self.tail]+self.inks if self.tail else self.inks):
            if t<=start:break
            a=fade(t-start,self.appear)
            place(g,x,y+round((1-a)*3),round(255*a))
