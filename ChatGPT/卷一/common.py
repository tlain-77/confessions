"""卷一第 25 至 27 讲的原始资料与交付名称。"""
import json
from pathlib import Path
import os

ROOT = Path(__file__).resolve().parents[1]
os.chdir(ROOT)
VOLUME = Path('卷一')
VIDEO = Path('../video')
CACHE = Path('.work/book')
EPISODES = (25, 26, 27)
CHAPTER = {25: '第十八章 · 上', 26: '第十八章 · 下', 27: '第十九章'}
LATIN = {25: 'XVIII', 26: 'XVIII', 27: 'XIX'}


def read(p):
    return json.loads(p.read_text(encoding='utf8'))


def save(p, data):
    tmp = p.with_suffix('.partial')
    tmp.write_text(json.dumps(data, indent=1, ensure_ascii=False)+'\n', encoding='utf8')
    tmp.replace(p)


def spec(ep):
    return read(VIDEO / f'tts/s{ep+5}.json')


def source(ep):
    return VIDEO / f'rec/self{ep+2}/src.mp3'


def name(ep):
    return spec(ep)['title'].replace(' · ', '-')


def path(ep):
    return VOLUME / str(ep)


def work(ep):
    folder = CACHE / str(ep)
    folder.mkdir(parents=True, exist_ok=True)
    return folder


def srt(ep):
    return path(ep) / (name(ep)+'.srt')


def stamp(t):
    seconds, ms = divmod(round(t*1000), 1000)
    h, remain = divmod(seconds, 3600)
    m, s = divmod(remain, 60)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'
