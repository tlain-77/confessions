"""卷一、卷二共用的原始资料与交付名称。卷二编号 30–43 只供调度使用。"""
import json
from pathlib import Path
import os

ROOT = Path(__file__).resolve().parents[1]
os.chdir(ROOT)
VOLUME = Path('卷一')
VIDEO = Path('../video')
CACHE = Path('.work/book')
FIRST = (25, 26, 27)
INTRO_TO_TWO = (30, 31, 32, 33)
THIRD_CHAPTER = (34, 35, 36)
THROUGH_FOUR = THIRD_CHAPTER + (37,)
NEXT_TWO = (38, 39)
SIX_SEVEN = (40, 41)
SIX_EIGHT = (42, 43)
ILLUSTRATED = THROUGH_FOUR + NEXT_TWO + SIX_SEVEN + SIX_EIGHT
SECOND = INTRO_TO_TWO + ILLUSTRATED
EPISODES = FIRST + SECOND
CHAPTER = {25: '第十八章 · 上', 26: '第十八章 · 下', 27: '第十九章', 30: '导论', 31: '第一章', 32: '第二章 · 上', 33: '第二章 · 下', 34: '第三章 · 上', 35: '第三章 · 中', 36: '第三章 · 下', 37: '第四章', 38: '第五章', 39: '第六章 · 上', 40: '第六章 · 中', 41: '第七章', 42: '第六章 · 下', 43: '第八章'}
LATIN = {25: 'XVIII', 26: 'XVIII', 27: 'XIX', 30: 'PROOEMIUM', 31: 'CAPUT I', 32: 'CAPUT II · I', 33: 'CAPUT II · II', 34: 'CAPUT III · I', 35: 'CAPUT III · II', 36: 'CAPUT III · III', 37: 'CAPUT IV', 38: 'CAPUT V', 39: 'CAPUT VI · I', 40: 'CAPUT VI · II', 41: 'CAPUT VII', 42: 'CAPUT VI · III', 43: 'CAPUT VIII'}


def read(p):
    return json.loads(p.read_text(encoding='utf8'))


def save(p, data):
    tmp = p.with_suffix('.partial')
    tmp.write_text(json.dumps(data, indent=1, ensure_ascii=False)+'\n', encoding='utf8')
    tmp.replace(p)


def volume(ep):
    if ep not in EPISODES:
        raise ValueError(f'未知讲次 {ep}')
    return Path('卷二') if ep in SECOND else VOLUME


def cache_root(ep):
    return Path('.work/book2') if ep in SECOND else CACHE


def spec(ep):
    if ep in SECOND:
        return read(path(ep)/'讲稿.json')
    return read(VIDEO / f'tts/s{ep+5}.json')


def source(ep):
    if ep in SECOND:
        return work(ep)/'src.mp3'
    return VIDEO / f'rec/self{ep+2}/src.mp3'


def name(ep):
    return spec(ep)['title'].replace(' · ', '-')


def path(ep):
    return volume(ep) / str(ep)


def work(ep):
    folder = cache_root(ep) / str(ep)
    folder.mkdir(parents=True, exist_ok=True)
    return folder


def srt(ep):
    return path(ep) / (name(ep)+'.srt')


def stamp(t):
    seconds, ms = divmod(round(t*1000), 1000)
    h, remain = divmod(seconds, 3600)
    m, s = divmod(remain, 60)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'
