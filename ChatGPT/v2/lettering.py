"""电影字幕、眉题与随文小注。输入的时间码均为剪辑后的原声秒数。"""
import json
import math
from pathlib import Path
from functools import lru_cache
from bisect import bisect_right
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
import render as master
data,starts,spec=master.data,master.starts,master.spec

SUB=json.load(open('v2/subs.json'))
assert len(SUB)==len(data)
# 这些字只在相应的讲述中显示。经文定位和译名随原讲稿。
GLOSSES={
    11:('希波','北非古城，今阿尔及利亚安纳巴附近',2.75),
    18:('回忆录与祷告','这本书是讲给谁听的？',1.39),
    22:('忏悔','承认自己的罪，也承认神的伟大',1.85),
    35:('一颗不安的心','人心在哪里才能安息？',10.97),
    38:('恩典','神先找人，人才能回应',9.72),
    45:('原文「散溢」','像水一样流散出去',6.78),
    56:('《基督教要义》','卷一第一章',3.22),
    65:('塔加斯特','今阿尔及利亚苏克阿赫拉斯',7.3),
    83:('马可福音','四章三十九节',0),
    92:('诗篇','五十一篇五节',0),
    114:('狄多','《埃涅阿斯纪》中的迦太基女王',.14),
    118:('优庇特','罗马神话中的众神之王',.58),
    124:('朱诺','罗马神话中的天后',1.65),
    155:('训蒙','教导初学的孩子',.1),
    165:('莫尼卡','奥古斯丁的母亲',.8),
    169:('公元 387 年','米兰，奥古斯丁受洗时 32 岁',0),
    180:('墓志铭','刻在墓碑上记述生平的文字',.38),
    183:('腓立比书','一章六节',0),
    198:('马太福音','十一章二十八节',.4),
}
TITLE={92:'',83:'',169:'',183:'',198:'',22:'“忏悔”的两层意思',56:'加尔文',155:'加拉太书 · 三章二十四节'}
# 首次解释概念时只放一行，不在原文卡上另叠注解。
GLOSSES28={
    40:('纯一性','完全合一，没有分裂',5.2),
    121:('甘饴','甘甜的滋味，这里是对神的称呼',1.65),
    149:('加尔文','《基督教要义》卷一第一章',.63),
}
FONT=Path('.work/v2/fonts')
GOLD='#e7c587'
@lru_cache(None)
def font(name,sz):
    paths={'kai':FONT/'LXGWWenKai-Regular.ttf','latin':FONT/'CormorantGaramond.ttf'}
    if name in paths:return ImageFont.truetype(str(paths[name]),sz*2)
    family='Sans' if name=='sans' else 'Serif'
    weight='Bold' if name=='bold' else 'Regular'
    return ImageFont.truetype(f'/usr/share/fonts/opentype/noto/Noto{family}CJK-{weight}.ttc',sz*2,index=2)
def measure(f,txt,track):
    return sum(f.getlength(c) for c in txt)+(len(txt)-1)*track*2
@lru_cache(120)
def glyphs(items):
    """每个字按实际字宽放置，避免把汉字的字距套给数字和外文。"""
    rows=[]
    for t,n,sz,spacing,color in items:
        f=font(n,sz)
        rows.append((f,t,spacing,color,measure(f,t,spacing)))
    w=round(sum(r[-1] for r in rows))+120
    h=max(r[2] for r in items)*4+84
    out=Image.new('RGBA',(w,h));d=ImageDraw.Draw(out)
    x=60
    for f,t,track,c,a in rows:
        for ch in t:
            d.text((x,h/2),ch,font=f,fill=c,anchor='lm')
            x+=f.getlength(ch)+track*2
        x-=2*track
    out=out.resize((w//2,h//2),Image.Resampling.LANCZOS)
    mask=out.getchannel('A')
    blur=mask.filter(ImageFilter.GaussianBlur(7))
    near=mask.filter(ImageFilter.GaussianBlur(1.5))
    a=np.minimum(np.array(blur,dtype=float)*1.45+np.array(near)*.91,245).astype('uint8')
    shadow=Image.new('RGBA',out.size,(5,5,9,0));shadow.putalpha(Image.fromarray(a))
    shadow.alpha_composite(out)
    return np.frombuffer(shadow.convert('RGBa').tobytes('raw','BGRa'),np.uint8).reshape(out.height,out.width,4)
def fade(t,d):
    return .5-.5*math.cos(math.pi*min(1,max(0,t)/d))
def put(overlay,a,items,x,y,op=1,anchor='c'):
    if op<.001:return
    v=glyphs(tuple(items));h,w,_=v.shape
    l=round(x-{'c':w/2,'r':w-30,'l':30}[anchor]);top=round(y-h/2)
    assert l>=0 and l+w<=1920 and top>=0 and top+h<=1080,(items,l,top,w,h)
    overlay(a.ctypes.data,v.ctypes.data,l,top,w,h,int(op*255+.5))
def heading(overlay,a,r,t,art,opacity):
    i=r['i']
    if i in [-1,205]:return
    label=spec[i]['sec'].split('：')[-1]
    put(overlay,a,[('◆  ','sans',14,3,GOLD),('忏悔录  ·  逐句精读','sans',23,7,'#ede4d4')],73,71,.64,'l')
    episode={30:'卷二导论',31:'卷二第一章',32:'卷二第二章上',33:'卷二第二章下',34:'卷二第三章上',35:'卷二第三章中',36:'卷二第三章下',37:'卷二第四章',38:'卷二第五章',39:'卷二第六章上',40:'卷二第六章中',41:'卷二第七章',42:'卷二第六章下',43:'卷二第八章',44:'卷二第九章',45:'卷二第十章',46:'卷二总结',47:'卷三导论',48:'卷三第一章',49:'卷三第二章上',50:'卷三第二章中',51:'卷三第二章下'}.get(EP)
    if not episode:episode='第二十'+'五六七八九'[EP-25]+'讲'
    put(overlay,a,[(episode+'  ·  '+label,'sans',23,6,'#ede4d4')],1847,71,.64,'r')
    put(overlay,a,[(art,'sans',19,2,'#e3dacb')],1847,113,.56*opacity,'r')
    hint=GLOSSES.get(i)
    if r.get('paper') or r.get('typeset'):return
    title=TITLE.get(i,r['title'])
    if EP==29 and i==155:
        put(overlay,a,[('加拉太书  ·  三章二十四节','sans',28,6,GOLD)],960,189,.92)
    if hint:
        start=hint[-1]
        if start>1 and t<start and title:
            put(overlay,a,[(title,'sans',30,9,'#e2bd76')],960,264,fade(start-t,.38)*.9)
        key,body,_=hint
        put(overlay,a,[(key,'serif',37,2.4,GOLD),('   ·   ','serif',26,0,'#c6a675'),(body,'kai',43,1.9,'#f5eddd')],960,249+round(10*(1-fade(t-start,.72))),fade(t-start,.72))
    elif title:
        put(overlay,a,[(title,'sans',30,9,'#e2bd76')],960,264+round(10*(1-fade(t+.12,.79))),.91*fade(t+.12,.79))
@lru_cache(20)
def subtitle(row):
    t=SUB[row].rstrip('，。；：、')
    sz=38
    while measure(font('sans',sz),t,2.95)>3320:sz-=1
    return [(t,'sans',sz,2.95,'#fffaf3')]
def captions(overlay,a,t):
    j=bisect_right(starts,t+.05)-1
    if j<0:return
    d=data[j];before=j==0 or d['s']-data[j-1]['e']>.60
    after=j==len(data)-1 or starts[j+1]-d['e']>.60
    alpha=(fade(t-d['s']+.05,.15) if before else 1)*(fade(d['e']+.30-t,.22) if after else 1)
    put(overlay,a,subtitle(j),960,995,alpha)
