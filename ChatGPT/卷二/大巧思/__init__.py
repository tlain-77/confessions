"""全幅插画独立接管两场前景。仍由实录、公共字幕和 30 fps 总时间轴驱动。"""
import importlib
import json
import re

PROGRAMS={34:('mine','field'),35:('chapel','radio'),36:('windows','fog'),37:('bamboo','water'),
          38:('harlow','candle'),39:('wool','stag'),40:('hinge','loquat'),41:('thaw','brake'),
          42:('basin','bars'),43:('circle','petition'),44:('doorbell','calf'),45:('tangle','fallow'),
          46:('mosaic','arches'),47:('harbor','ruler'),48:('voices','coat'),49:('temple','curtain'),
          50:('torrent','embers'),51:('bedside','wander')}

def bind(ep,reel,rows,required=False):
    from common import path
    p=path(ep)/'大巧思.json'
    if not p.exists() and not required:return
    plans=json.loads(p.read_text())
    if tuple(b['id'] for b in plans)!=PROGRAMS[ep]:raise ValueError('必须指定本讲两场大巧思')
    for b in plans:
        row=next((r for r in reel if (r['i'],r.get('last'))==(b['first'],b['last'])),None)
        if row is None or row['kind']!='sequence' or any(key in row for key in ('accent','illustration','mixed')):
            raise ValueError(f"全幅场景占位不符 {b['id']}")
        marks={}
        for key,(index,word,*rest) in b['anchors'].items():
            if not row['i']<=index<=row['last']:raise ValueError(index)
            cues=[c for c in rows if c['i']==index]
            phrase=re.sub('[^一-鿿]','',''.join(c['t'] for c in cues))
            times=[t for c in cues for t in c['words']]
            hits=[m.start() for m in re.finditer(re.escape(word),phrase)]
            if not hits:raise ValueError(f'第 {index} 句没有“{word}”')
            point=times[hits[rest[0] if rest else 0]]-row['start']
            if not -.001<=point<row['end']:raise ValueError((key,point))
            marks[key]=round(point,3)
        art=dict(id=b['id'],marks=marks,name=b['name'],idea=b['idea'])
        # 可选说明按字头起止，未写 to 时留至场尾。旧讲无需改动。
        for note in b.get('notes',[]):
            a=marks[note['from']]
            z=marks[note['to']] if 'to' in note else row['end']
            if not a<z or not note['text'].strip() or not (80<=note['x']<=1520 and 110<=note['y']<=747):
                raise ValueError(f"说明时间或位置有误 {note}")
            art.setdefault('notes',[]).append(dict(note,start=a,stop=z))
        row.update(illustration=art)

def image(lib,r,t):
    a=r['illustration']
    painter=importlib.import_module('.'+a['id'],__name__)
    extras={'start':r['start']} if a['id']=='radio' else {}
    t=max(0.,min(t,r['end']))
    img=painter.paint(lib,t,r['end'],a['marks'],**extras)
    if a.get('notes'):
        from .draw import explain
        explain(lib,img,t,a['notes'])
    return img

def test(lib,r):
    import numpy as np
    times=[.05,.24,.47,.68,.88]
    prev=None
    for u in times:
        a=image(lib,r,r['end']*u)
        if a.shape!=(1080,1920,4) or np.min(a[:,:,3])<250 or np.std(a[:,:,:3])<9:
            raise ValueError(('全幅图层输出异常',r['i'],u))
        if prev is not None and np.array_equal(a,prev):raise ValueError('画面未运动')
        prev=a
