"""以原声字头为锚点，给人物、纸页、独立大字和同屏经文分配时间。"""
from bisect import bisect_right
from difflib import SequenceMatcher
from pathlib import Path
import json
import numpy as np
import render
from lettering import put, fade, measure, font, glyphs
import lettering
from pages28 import Page
from script import arrange

# 与原片 lec.css 的经文、提要、对句和问题版式对应。
GOLD='#e2bd76'
CREAM='#f1e8d6'
STYLES={
 'ref':('sans',28,6.72,GOLD), 'verse':('kai',50,0,CREAM),
 'small':('kai',42,0,CREAM), 'label':('sans',30,8.5,GOLD),
 'line':('kai',62,1.86,CREAM), 'quote':('kai',56,1.6,CREAM),
 'key':('bold',74,2.22,'#efcd8b'), 'main':('bold',74,2.22,CREAM),
 'big':('bold',92,5.52,'#efcd8b'), 'note':('sans',37,2.8,'#d8c9b4'),
 'answer':('bold',62,1.86,'#efcd8b'), 'think':('kai',60,0,CREAM),
 'term':('bold',60,2,'#efcd8b'), 'call':('kai',54,1.4,'#efcd8b'),
 'short':('kai',46,1.3,'#ede2cd'), 'warm':('bold',62,1.86,'#dc9382')
}
# 基线、行长在开场前就确定。显字过程中不让原来排好的段落上下跳动。
def line(mark,style,s,x=960,y=525,max_width=1440):
    family,size,letter,rgb=STYLES[style]
    while measure(font(family,size),s,letter)/2>max_width:
        size-=1
        if size<36:raise ValueError((s,size))
    return dict(at=mark,item=(s,family,size,letter,rgb),x=x,y=round(y),style=style)

class Layout:
    def __init__(self,ep,page,orig):
        self.ep=ep
        self.base=orig
        self.start={x['i']:x['s'] for x in reversed(render.data)}
        self.start[max(self.start)+1]=orig[-1]['start']
        self.map={}
        self.mix={}
        self.plans=[]
        self.entries=[]
        page.evaluate("""()=>{
          window.joins=[];
          window.continueScene=(first,last,title,run)=>{
            const start=when(first),end=when(last+1)-start;
            const slot=reel.length;
            reel.push({start,end,i:first,title,run});
            window.joins.push({first,last,title,slot});
          }
        }""")
        page.add_script_tag(path=f'v4/sequence{ep}.js')
        for j in page.evaluate('window.joins'):
            self.register(j['first'],j['last'],'sequence',slot=j['slot'],title=j['title'])
        arrange(ep,self)

    def register(self,a,b,kind,**fields):
        assert a<=b and a in self.start and b+1 in self.start,(a,b)
        assert not (set(range(a,b+1))&self.map.keys()),(a,b,'overlap')
        self.plans.append(dict(i=a,last=b,kind=kind,start=self.start[a],end=self.start[b+1]-self.start[a],**fields))
        for key in range(a,b+1):self.map[key]=a

    def moment(self,m):
        if isinstance(m,int):return self.start[m]
        i,token,*extra=m
        vals=[row for row in render.data if row['i']==i]
        text=''.join(render.clean(row['t']) for row in vals)
        pos=text.index(render.clean(token))
        ts=[time for row in vals for time in row['words']]
        return ts[pos]+(extra[0] if extra else 0.)

    def words(self,a,b,*rows):
        # 提要按信息单元显现，列与行的间距不随文字的出现改变。
        steps=[STYLES[s][1]*1.46+(23 if s in ('ref','label') else 15) for _,s,_ in rows]
        y=524-sum(steps)/2
        items=[]
        for (at,s,t),step in zip(rows,steps):
            items.append(line(at,s,t,y=y+step/2,max_width=1480))
            y+=step
        self.register(a,b,'words',items=items)

    def paired(self,a,b,head,*pairs):
        items=[line(a,'label',head,y=520-65*len(pairs)-37)]
        for j,(at,l,r,answer) in enumerate(pairs):
            y=573-(len(pairs)-1)*65+j*130
            items.extend((line(at,'line',l,x=637,y=y,max_width=590),
                          line(answer,'term',r,x=1283,y=y,max_width=590)))
        self.register(a,b,'paired',items=items)

    def question(self,a,b,*rows):
        lines=[line(a,'label','停下来想一想',y=520-50*len(rows)-9)]
        for j,(at,t) in enumerate(rows):
            lines.append(line(at,'think',t,y=575+96*(j-(len(rows)-1)/2),max_width=1280))
        self.register(a,b,'question',items=lines)

    def verse(self,a,b,ref,*text):
        # 按经文本身的节奏断行，每组经文同入，避免一边看一边追字。
        rows=[line(a,'ref',ref,y=524-38.75*len(text))]
        for j,s in enumerate(text):
            rows.append(line(a,'verse',s,y=524-38.75*len(text)+66+77.5*j))
        self.register(a,b,'verse',items=rows)

    def dual(self,a,b,second,ref1,lines1,ref2,lines2):
        groups=[]
        for at,ref,words in [(a,ref1,lines1),(second,ref2,lines2)]:
            groups.append([(at,'ref',ref)]+[(at,'verse',s) for s in words])
        self.words(a,b,*groups[0],*groups[1])
        self.plans[-1]['kind']='verse'

    def together(self,i,ref,*rows,at=None):
        # 预留整幅人物动作所能到达的区域。经文在上，字幕在下，两者都不挡脸。
        assert len(rows) in (1,2)
        intro=i if at is None else at
        y0=231 if len(rows)==2 else 253
        items=[line(i,'ref',ref,y=y0)]
        for n,t in enumerate(rows):
            mark,s=t if isinstance(t,tuple) else (intro,t)
            items.append(line(mark,'small',s,y=y0+61+n*65))
        self.mix[i]=dict(items=items,actorWidth=1104 if len(rows)==2 else 1200,
                         actorTop=393 if len(rows)==2 else 347)

    def book(self,a,b,chapter,text):
        # 只取书中引文。题引与说话中重复的字不参与书页的逐字对齐。
        spoken=[r for r in render.data if a<=r['i']<=b]
        actual=''.join(render.clean(r['t']) for r in spoken)
        target=render.clean(text)
        marks=[n for r in spoken for n in r['words']]
        matched={i+k:marks[j+k] for i,j,n in SequenceMatcher(None,target,actual,autojunk=False).get_matching_blocks()
                    for k in range(n) if j+k<len(marks)}
        assert len(matched)>.68*len(target),(a,target,actual)
        pts=sorted(matched)
        times=np.interp(range(len(target)),pts,[matched[k] for k in pts]).tolist()
        self.register(a,b,'passage',passage=('忏悔录 · '+chapter,text,times))

    def resolve(self):
        # 画作已经按原分镜排好，重新编排的是画作之上的叙事，不移动录音和字幕。
        starts=[s['start'] for s in self.base]
        result=[]
        for j,r in enumerate(self.base):
            if r['i'] in self.map:continue
            result.append(dict(r,slot=j,kind='paper' if r['paper'] else 'card' if r['card'] else 'actor'))
        for d in self.plans:
            base=self.base[bisect_right(starts,d['start']+.0001)-1]
            result.append(dict(base,**d,**{k:v for k,v in dict(paper=d['kind']=='passage',
                chapter=False,card=False,typeset=True).items() if k not in d}))
        result.sort(key=lambda r:r['start'])
        used=set()
        for k,r in enumerate(result):
            end=result[k+1]['start'] if k+1<len(result) else render.total
            assert abs(r['start']+r['end']-end)<.002,(r['i'],r['start'],r['end'],end)
            r['k']=k
            r['inkFade']=.52
            if r['i'] in self.mix:
                assert r['kind'] in ['actor','sequence']
                r.update(self.mix[r['i']])
                r['typeset']=True
                r['mixed']=True
                used.add(r['i'])
            if r['kind']=='sequence' and not r.get('mixed'):
                r['typeset']=False
                if r['title'] or r['i'] in lettering.GLOSSES:
                    r.update(actorWidth=1384,actorTop=262)
                else:r['actorWidth']=1540
            for item in r.get('items',[]):
                x=self.moment(item.pop('at'))-r['start']
                assert -.7<=x<r['end']-.25,(r['i'],item,x)
                item['time']=max(-.2,min(x-.28,r['end']-1.68))
            if r.get('passage'):r['delay']=max(0,r['passage'][2][0]-r['start']-.85)
        assert used==set(self.mix),set(self.mix)-used
        return result

def paint(r,canvas,t,overlay):
    for row in r.get('items',[]):
        delta=t-row['time']
        if delta<=0:continue
        v=fade(delta,1.17 if row['style'] in ('ref','verse','small') else .92)
        put(overlay,canvas,[row['item']],row['x'],row['y']+round(14*(1-v)),v)

def proof(reel,folder,ep):
    spans={}
    for r in reel[1:-1]:
        kind='mixed' if r.get('mixed') else r['kind']
        spans[kind]=spans.get(kind,0)+r['end']
        for item in r.get('items',[]):
            h,w,_=glyphs((item['item'],)).shape
            assert 0<item['x']-w/2 and item['x']+w/2<1920
            assert 120<item['y']-h/2 and item['y']+h/2+14<945,(r['i'],item)
    total=sum(spans.values())
    print(ep,len(reel),'场',[(k,round(v,1),round(100*v/total,1)) for k,v in spans.items()],flush=True)
    (folder/f'{ep}-scenes.json').write_text(json.dumps(reel,ensure_ascii=False,indent=1))
