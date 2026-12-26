"""在 ChatGPT 内生成第 29 讲。中间文件存入 .work，高清母版存入 master。"""
from pathlib import Path
import json
import subprocess as sp
import sys

WORK=Path('.work')
WORK.mkdir(exist_ok=True)
MASTER=Path('master/第二十九讲-卷一总结-你造我们是为了你（初版高清）.mp4')
MASTER.parent.mkdir(exist_ok=True)
rows=json.loads(Path('timing.json').read_text())
fps=24
start={r['i']:r['s'] for r in reversed(rows)}
duration=round(rows[-1]['e']+6.6,3)
parts=['front','sea','child','end']
points=[0,start[61],start[86],start[143],duration]
chapters=[(0,'卷一总结 · 你造我们是为了你'),(start[10],'一篇祷告'),(start[30],'神是谁'),
          (start[61],'我从哪里来'),(start[86],'一个孩子的罪'),(start[143],'神没有放手'),
          (start[184],'收尾 · 三句话'),(start[200],'下次 · 卷二')]
clips=[(19.65,36.91),(247.65,262.71),(485.42,502.95),(1266.27,1282.84)]

def run(*args):
    sp.run([str(x) for x in args],check=True)

def ff(*args):
    run('ffmpeg','-nostdin','-v','error','-y',*args)

def probe(path):
    return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_chapters',
                                       '-show_format','-of','json',path]))

def render():
    run(sys.executable,'audio.py')
    for part,t0,t1 in zip(parts,points,points[1:]):
        run(sys.executable,'render.py','--start',t0,'--stop',t1,'--out',WORK/(part+'.mp4'))

def assemble():
    # 每段边界与全片用同一个时间轴取整，避免拼接时累积一帧误差。
    for part,t0,t1 in zip(parts,points,points[1:]):
        video=probe(WORK/(part+'.mp4'))['streams'][0]
        assert int(video['nb_frames'])==round(t1*fps)-round(t0*fps),part
        assert (video['width'],video['height'],video['r_frame_rate'])==(1920,1080,'24/1')
    playlist=WORK/'concat.txt'
    playlist.write_text(''.join(f"file '{name}.mp4'\n" for name in parts))
    meta=WORK/'chapters.txt'
    section=';FFMETADATA1\ntitle=忏悔录 · 第二十九讲 · 你造我们是为了你\n'
    for (t,title),(u,_) in zip(chapters,chapters[1:]+[(duration,'')]):
        section+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={round(t*1000)}\nEND={round(u*1000)}\ntitle={title}\n'
    meta.write_text(section)
    ff('-f','concat','-safe','0','-i',playlist,'-i',WORK/'mix.wav','-f','ffmetadata','-i',meta,
       '-map','0:v:0','-map','1:a:0','-map_metadata','2','-map_chapters','2',
       '-metadata:s:a:0','language=zho','-c:v','copy','-c:a','aac','-b:a','192k',
       '-movflags','+faststart',MASTER)
    verify(MASTER,3_000_000_000)

def verify(path,budget):
    info=probe(path)
    v,a=info['streams'][:2]
    assert v['codec_name']=='h264' and a['codec_name']=='aac'
    assert len(info['chapters'])==len(chapters)
    assert int(v['nb_frames'])==round(duration*fps)
    assert abs(float(v['duration'])-duration)<1/fps
    assert abs(float(a['duration'])-duration)<1/fps
    assert int(info['format']['size'])<budget
    print(path,info['format']['size'],'bytes',v['width'],v['height'],v['duration'],a['duration'])

def compact():
    ff('-i',MASTER,'-map','0:v:0','-map','0:a:0','-map_chapters','0',
       '-threads','3','-c:v','libx264','-tune','animation',
       '-g','216','-preset','veryfast','-b:v','451k','-c:a','aac','-b:a','96k','-movflags','+faststart','存档/第二十九讲初版/第二十九讲-卷一总结-你造我们是为了你（初版）.mp4')
    verify('存档/第二十九讲初版/第二十九讲-卷一总结-你造我们是为了你（初版）.mp4',100_000_000)

def excerpts():
    # 四个片段均取自成片，保留片中实际的节奏和原声。
    f=[];inputs=[]
    for j,(t,u) in enumerate(clips):
        d=u-t
        inputs.extend(['-ss',t,'-t',round(d,3),'-i',MASTER])
        f.append(f'[{j}:v]setpts=PTS-STARTPTS,scale=1280:720,fade=in:d=0.1,fade=out:st={d-.16}:d=0.15[v{j}]')
        f.append(f'[{j}:a]asetpts=PTS-STARTPTS,afade=in:d=0.07,afade=out:st={d-.09}:d=0.08[a{j}]')
    f.append(''.join(f'[v{j}][a{j}]' for j in range(len(clips)))+f'concat=n={len(clips)}:v=1:a=1[v][a]')
    ff(*inputs,'-filter_complex_threads','2','-filter_complex',';'.join(f),'-map','[v]','-map','[a]',
       '-map_chapters','-1','-metadata','title=第 29 讲 · 四段动作预览','-threads','3',
       '-c:v','libx264','-preset','veryfast','-crf','18','-c:a','aac','-b:a','128k','-movflags','+faststart','存档/第二十九讲初版/第二十九讲-卷一总结-你造我们是为了你（初版节选）.mp4')

if __name__=='__main__':
    tasks={'render':render,'assemble':assemble,'preview':excerpts,'compact':compact}
    for task in sys.argv[1:] or ['render','assemble','preview']:
        tasks[task]()
