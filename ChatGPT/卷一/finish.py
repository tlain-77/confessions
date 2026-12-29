"""将已渲染的无声片段、校验过的混音和章节封装为整讲。"""
from common import *
import argparse
import hashlib
import sys
import subprocess as sp
sys.path.insert(0, str(ROOT/'v2'))
from export import Export, probe


def digest(p):
    with p.open('rb') as stream:
        return hashlib.file_digest(stream,'sha256').hexdigest()


def master(ep):
    return Path(os.getenv('BOOK_FILM_CACHE','.'))/'master'/volume(ep)/(name(ep)+'.mp4')


def audio_hash(p):
    return sp.check_output(['ffmpeg','-v','error','-nostdin','-i',p,'-map','0:a:0','-c:a','copy',
                            '-f','hash','-hash','sha256','-']).decode().strip()


class Edition(Export):
    def __init__(self,ep):
        self.ep=ep
        self.chunk=lambda index:shot_path(ep,index)
        self.work=work(ep)
        self.scene=read(cache_root(ep)/f'{ep}-scenes.json')
        self.audio=self.work/'verified.m4a'
        self.master=master(ep)
        self.master.parent.mkdir(parents=True,exist_ok=True)
        self.tmp=Path(os.environ.get('FILM_TEMP',self.work)).resolve()
        self.title='忏悔录 · '+spec(ep)['title']
        rows=read(path(ep)/'timing.json')
        self.duration=round(rows[-1]['e']+6.6,3)
        self.frames=round(self.duration*30)
        starts={r['i']:r['s'] for r in reversed(rows)}
        cues=spec(ep)['cues']
        self.chapters=[(0,spec(ep)['title'])]
        for i,cue in enumerate(cues[1:],1):
            if cue['sec']!=cues[i-1]['sec']:
                self.chapters.append((starts[i],cue['sec']))
        if not self.audio.exists() or digest(self.audio)!=read(self.work/'audio.json')['sha256']:
            raise ValueError('未就绪或混音发生了变化')

    def run(self):
        if not self.master.exists():
            self.assemble()
        self.verify(self.master,3_000_000_000)
        video=probe(self.master)
        titles=[e['tags']['title'] for e in video['chapters']]
        if titles != [label for _,label in self.chapters]:
            raise ValueError('章节有误')
        if audio_hash(self.master)!=audio_hash(self.audio):
            raise ValueError('整片中的声音和校验过的混音不一致')
        sp.run(['ffmpeg','-nostdin','-v','error','-threads','2','-xerror','-i',self.master,
                '-map','0:v:0','-map','0:a:0','-f','null','-'],check=True)
        info=dict(title=self.title,seconds=self.duration,frames=self.frames,chapters=self.chapters,
                  bytes=self.master.stat().st_size,sha256=digest(self.master),subtitle_sha256=digest(srt(self.ep)))
        save(self.work/'assembled',info)
        print('成片和字幕已校验',self.master,info['sha256'],flush=True)


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('ep',type=int,choices=EPISODES)
    Edition(cli.parse_args().ep).run()
