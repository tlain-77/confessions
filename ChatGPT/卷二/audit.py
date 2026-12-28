"""从实际编排的正文前景计算特别设计占比，同屏经文归入所附的场景。"""
import sys
from collections import Counter
from pathlib import Path
import argparse
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'卷一'))
from common import *
from margin import parse_notes

def count(reel,ideas,*,archive=False):
    if reel[0]['i']!=-1 or reel[-1]['i']!=205:raise ValueError('缺片头或片尾')
    body=reel[1:-1]
    if not body or any(r['card'] for r in body):raise ValueError('正文分镜范围错误')
    scenes={(r['i'],r['last']):r for r in body}
    if len(scenes)!=len(body):raise ValueError('重复分镜')
    if not isinstance(ideas,list):raise ValueError('小巧思清单必须是数组，允许空数组')
    # 导论至第二章沿用当时已交付的逐集四舍五入记录。新片没有最低数量。
    if archive:
        if len(ideas)!=(85*len(body)+50)//100:raise ValueError('与首批手绘版场数不符')
    elif 100*len(ideas)>85*len(body):
        raise ValueError(f'正文 {len(body)} 场，小巧思最多 {85*len(body)//100} 场，当前 {len(ideas)}')
    entries=[]
    seen=set()
    for item in ideas:
        pair=(item['first'],item['last'])
        if pair not in scenes or pair in seen:raise ValueError(f'须标注独立完整场景且不重复 {pair}')
        seen.add(pair)
        r=scenes[pair]
        if not (item['name'].strip() and item['idea'].strip()):raise ValueError('缺少设计说明')
        entries.append(dict(scene=r['k'],at=stamp(r['start']),**item))
    entries.sort(key=lambda e:e['scene'])
    types=Counter('同屏' if s.get('mixed') else '动作' if s['kind']=='sequence' else '文字' for s in body)
    return dict(scenes=len(body),special=len(ideas),percent=round(100*len(ideas)/len(body),2),
                types=dict(types),details=entries)

def audit(ep):
    reel=read(cache_root(ep)/f'{ep}-scenes.json')
    ideas=read(path(ep)/'创意.json')
    anchors=set()
    for k,token,mode,ink,title,idea in parse_notes(ep):
        scene=reel[k]
        a=scene.get('accent')
        if not a or (a['token'],a['mode'],a['ink'],a['title'])!=(token,mode,ink,title):
            raise ValueError(f'第 {k} 场旁注与实际画面不一致，请重新检查分镜')
        anchors.add(k)
        ideas.append(dict(first=scene['i'],last=scene['last'],name=title,idea=idea,mode=mode,
                          token=token,word_time=stamp(scene['start']+a['at'])))
    if anchors!={r['k'] for r in reel if r.get('accent')}:
        raise ValueError('分镜有未记录的旁注')
    result=count(reel,ideas,archive=ep in INTRO_TO_TWO)
    if ep in ILLUSTRATED:
        feature=[dict(scene=r['k'],at=stamp(r['start']),first=r['i'],last=r['last'],**r['illustration'])
                 for r in reel if r.get('illustration')]
        if len(feature)!=2 or {r['scene'] for r in feature} & {r['scene'] for r in result['details']}:
            raise ValueError('需要两场独立的大巧思，不能与小巧思重复计数')
        result['features']=feature
    result['shots']=len(read(cache_root(ep)/f'{ep}-camera.json'))
    result['captions']=len(read(path(ep)/'timing.json'))
    save(work(ep)/'report.json',result)
    print(name(ep),f"正文 {result['scenes']} 场，其中 {result['special']} 场特别设计，占 {result['percent']}%",result['types'])

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('ep',type=int,choices=SECOND)
    audit(p.parse_args().ep)
