"""合成 30 帧母版，核验时长，再按整片预算分配 GitHub 版码率。"""
import argparse, json, os, subprocess as sp
from pathlib import Path
from hashlib import sha256
from tempfile import TemporaryDirectory
import shutil
if __package__:
    from .names import TITLE, master, dist, directory, part
else:
    from names import TITLE, master, dist, directory, part
os.chdir(Path(__file__).resolve().parents[1])

def probe(path):
    return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_chapters','-show_format','-of','json',path]))

def ff(*args):
    sp.run(['ffmpeg','-nostdin','-v','error','-y',*map(str,args)],check=True)

class Export:
    def __init__(self,ep,workspace='.work/v3'):
        self.ep=ep
        self.work=Path(workspace)/str(ep)
        self.scene=json.loads(self.work.with_name(str(ep)+'-scenes.json').read_text())
        self.audio=Path('.work/ep28/mix.wav' if ep==28 else '.work/mix.wav')
        self.master=master(ep)
        self.dist=dist(ep)
        self.tmp=Path(os.environ.get('FILM_TEMP',str(self.work))).resolve()
        self.master.parent.mkdir(exist_ok=True)
        rows=json.loads(Path('ep28/timing.json' if ep==28 else 'timing.json').read_text())
        self.duration=round(rows[-1]['e']+6.6,3)
        self.frames=round(self.duration*30)
        self.title='忏悔录 · '+json.loads(Path(f'../video/tts/s{ep+5}.json').read_text())['title']
        ts={r['i']:r['s'] for r in reversed(rows)}
        if ep==29:
            points=[(0,'卷一总结 · 你造我们是为了你'),(10,'一篇祷告'),(30,'神是谁'),
                    (61,'我从哪里来'),(86,'一个孩子的罪'),(143,'神没有放手'),
                    (184,'收尾 · 三句话'),(200,'下次 · 卷二')]
        else:
            points=[(0,'第二十章 · 我的存在就是你所赐与的'),(8,'通读 · 九句'),(17,'这一章的两半'),
                    (20,'第一句 · 我也感谢你'),(29,'第二句 · 我存在，我有生命，我有感觉'),
                    (50,'第三句 · 我不愿受欺骗'),(62,'第四句 · 哪一点不是可惊奇、可赞叹的呢？'),
                    (72,'第五句 · 这一切就是我'),(90,'第六句 · 造我者本身原是美善'),
                    (98,'第七句 · 在受造之物中寻找'),(120,'第八句 · 我的甘饴，我的光荣'),
                    (131,'第九句 · 你必定会保存我'),(143,'回头看卷一'),(153,'收尾 · 三句话')]
        self.chapters=[(ts[i] if i else 0,t) for i,t in points]
    def verify(self,path,limit):
        info=probe(path)
        v,a=info['streams'][:2]
        assert (v['codec_name'],a['codec_name'])==('h264','aac')
        assert (v['width'],v['height'],v['avg_frame_rate'])==(1920,1080,'30/1'),v['avg_frame_rate']
        assert int(v['nb_frames'])==self.frames
        assert abs(float(a['duration'])-self.duration)<1/30
        assert abs(float(v['duration'])-self.duration)<1/30
        assert len(info['chapters'])==len(self.chapters)
        assert v['color_space']=='bt709'
        assert path.stat().st_size<limit
        with path.open('rb') as file:
            h=sha256()
            while buf:=file.read(1<<20):h.update(buf)
        print(path,path.stat().st_size,'bytes',v['duration'],a['duration'],v['nb_frames'],'frames',h.hexdigest(),flush=True)
    def assemble(self):
        # 片段边界始终取整至同一个 30fps 时间轴。显式写入每个 duration，消除 MP4 毫秒舍入累积。
        chunk=getattr(self,'chunk',lambda i:self.work/f'{i:03d}.mp4')
        chunks=[]
        for i in range(0,len(self.scene),4):
            start=round(self.scene[i]['start']*30)
            end=round(self.scene[i+4]['start']*30) if i+4<len(self.scene) else self.frames
            clip=chunk(i)
            video=probe(clip)['streams'][0]
            assert int(video['nb_frames'])==end-start,(i,video['nb_frames'],end-start)
            assert video['r_frame_rate']=='30/1'
            location=str(clip.resolve()).replace("'", "'\\''")
            if '\n' in location or '\r' in location:raise ValueError('片段路径包含换行')
            chunks.append(f"file '{location}'\nduration {(end-start)/30:.9f}\n")
        concat=self.work/'concat.txt'
        concat.write_text(''.join(chunks))
        meta=self.work/'chapters.txt'
        body=';FFMETADATA1\ntitle='+self.title+'\n'
        for (t,title),(u,_) in zip(self.chapters,self.chapters[1:]+[(self.duration,'')]):
            body+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={round(t*1000)}\nEND={round(u*1000)}\ntitle={title}\n'
        meta.write_text(body)
        self.scratch=TemporaryDirectory(dir=self.tmp)
        tmp=Path(self.scratch.name)/'assembly.tmp.mp4'
        track=self.work/'verified.m4a'
        codec=['-c:a','copy'] if track.is_file() else ['-c:a','aac','-b:a','192k']
        if track.is_file():self.audio=track
        ff('-f','concat','-safe',0,'-i',concat,'-i',self.audio,'-f','ffmetadata','-i',meta,
           '-map','0:v:0','-map','1:a:0','-map_metadata',2,'-map_chapters',2,
           '-metadata:s:a:0','language=zho','-c:v','copy',*codec,
           '-movflags','+faststart',tmp)
        self.verify(tmp,3_000_000_000)
        if os.getenv('RECYCLE_SHOTS')=='1':
            # 母版核验通过后才回收本次渲染的无声缓存。
            ff('-xerror','-threads',2,'-i',tmp,'-map','0:v','-map','0:a','-f','null','-')
            for i in range(0,len(self.scene),4):
                chunk(i).unlink()
        self.save(tmp,self.master)
    def save(self,tmp,dest):
        partial=dest.with_suffix('.tmp.mp4')
        shutil.move(tmp,partial)
        partial.replace(dest)
        self.scratch.cleanup()
    def compact(self):
        # 预留音频、索引、封装开销。按两遍统计分配，兼顾大幅运动和细小的字。
        size=364_000_000
        bitrate=int(size*8/1000/self.duration)-192
        marks=[]
        # 在自然换气处提供足够多的可独立解码入口，避免中途割断句子。
        timing=json.loads(Path('ep28/timing.json' if self.ep==28 else 'timing.json').read_text())
        for k,row in enumerate(timing[:-1]):
            gap=timing[k+1]['s']-row['e']
            if gap>=.18 and (not marks or row['e']-marks[-1]>3.9):
                marks.append((row['e']+gap/2))
        self.scratch=TemporaryDirectory(dir=self.tmp)
        args=['-threads',2,'-i',self.master,'-map','0:v:0','-c:v','libx264',
              '-preset','medium','-threads',3,'-profile:v','high','-pix_fmt','yuv420p',
              '-force_key_frames',','.join(f'{x:.4f}' for x in marks),'-g',155,
              '-b:v',f'{bitrate}k','-x264-params','aq-mode=3:aq-strength=1.12:deblock=-1,-1',
              '-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',
              '-passlogfile',Path(self.scratch.name)/'web']
        tmp=Path(self.scratch.name)/'web.tmp.mp4'
        print('pass 1',bitrate,'kb/s',flush=True)
        ff(*args,'-pass',1,'-an','-f','null','/dev/null')
        print('pass 2',flush=True)
        ff(*args,'-pass',2,'-map','0:a:0','-map_chapters',0,'-c:a','copy','-movflags','+faststart',tmp)
        self.verify(tmp,400_000_000)
        self.save(tmp,self.dist)
    def check(self):
        self.verify(self.master,3_000_000_000)
        self.verify(self.dist,400_000_000)
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('episode',type=int,choices=[28,29])
    parser.add_argument('steps',nargs='+',choices=['assemble','compact','check'])
    options=parser.parse_args()
    out=Export(options.episode)
    for task in options.steps:getattr(out,task)()
