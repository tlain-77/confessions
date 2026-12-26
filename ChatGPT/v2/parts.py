"""选择三个邻近换气的关键帧，无重编码地导出四个独立的 MP4。"""
from pathlib import Path
import subprocess as sp
import json, sys, os
from itertools import product
from export import probe,ff
from names import TITLE,part,dist,directory
from tempfile import TemporaryDirectory

def split(ep,src,out):
    rows=json.load(open('ep28/timing.json' if ep==28 else 'timing.json'))
    keys=sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_packets',
         '-show_entries','packet=pts_time,pos,flags','-of','csv=p=0',src]).decode().splitlines()
    keyframes=[(float(t),int(p)) for line in keys for t,p,f in [line.split(',')] if 'K' in f]
    size=src.stat().st_size
    def speech(t):
        # 优先在两句话之间切开。遇到长停顿，留出字尾。
        gap,a,b=min([(abs(t-(a['e']+b['s'])/2),a,b) for a,b in zip(rows,rows[1:])],key=lambda p:p[0])
        score=0 if a['i']!=b['i'] else 1.6
        score+=max(0,0.31-(b['s']-a['e']))*5
        if not a['e']<=t<=b['s']:score+=18
        return score+gap*2
    choices=[]
    for i in range(1,4):
        candidates=[(t,p,speech(t)) for t,p in keyframes if abs(p/size-i/4)<.1]
        choices.append(candidates)
    def evaluate(xx):
        points=[0]+[x[1] for x in xx]+[size]
        sizes=[b-a for a,b in zip(points,points[1:])]
        return (max(sizes)>98_500_000,max(sizes)>102_500_000,
                200*sum((v/size-.25)**2 for v in sizes)+sum(x[2] for x in xx))
    divisions=min(product(*choices),key=evaluate)
    print('选取分段点',divisions,flush=True)
    out.mkdir(parents=True,exist_ok=True)
    scratch=TemporaryDirectory(dir=out)
    ff('-i',src,'-map','0:v:0','-map','0:a:0','-map_chapters',-1,'-map_metadata',-1,
       '-c','copy','-f','segment','-segment_times',','.join(f'{t:.6f}' for t,_,_ in divisions),
       '-segment_time_delta','0.001','-reset_timestamps',1,'-segment_start_number',1,
       '-segment_format','mp4','-segment_format_options','movflags=+faststart',Path(scratch.name)/'%02d.mp4')
    files=[out/part(ep,i) for i in range(1,5)]
    for n,f in enumerate(files,1):
        (Path(scratch.name)/f'{n:02}.mp4').replace(f)
    scratch.cleanup()
    original=probe(src)['streams']
    info=[probe(p)['streams'] for p in files]
    for i in (0,1):
        assert sum(int(s[i]['nb_frames']) for s in info)==int(original[i]['nb_frames'])
    for p,s in zip(files,info):
        print(p,p.stat().st_size,s[0]['duration'],s[1]['duration'],flush=True)
        assert p.stat().st_size<100_000_000
        assert abs(float(s[0]['duration'])-float(s[1]['duration']))<.17
    return files
if __name__=='__main__':
    ep=int(sys.argv[1])
    assert ep in (28,29)
    split(ep,dist(ep),directory(ep))
