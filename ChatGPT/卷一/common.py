"""各卷共用的原始资料与交付名称。编号仅供调度使用。"""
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
NINE_TEN = (44, 45)
END_TWO = (46,)
THIRD = (47, 48, 49, 50, 51)
SECOND = INTRO_TO_TWO + THROUGH_FOUR + NEXT_TWO + SIX_SEVEN + SIX_EIGHT + NINE_TEN + END_TWO
BOOKS = SECOND + THIRD
ILLUSTRATED = BOOKS[len(INTRO_TO_TWO):]
EPISODES = FIRST + BOOKS
CHAPTER = {25: '第十八章 · 上', 26: '第十八章 · 下', 27: '第十九章', 30: '导论', 31: '第一章', 32: '第二章 · 上', 33: '第二章 · 下', 34: '第三章 · 上', 35: '第三章 · 中', 36: '第三章 · 下', 37: '第四章', 38: '第五章', 39: '第六章 · 上', 40: '第六章 · 中', 41: '第七章', 42: '第六章 · 下', 43: '第八章', 44: '第九章', 45: '第十章', 46: '总结', 47: '导论', 48: '第一章', 49: '第二章 · 上', 50: '第二章 · 中', 51: '第二章 · 下'}
LATIN = {25: 'XVIII', 26: 'XVIII', 27: 'XIX', 30: 'PROOEMIUM', 31: 'CAPUT I', 32: 'CAPUT II · I', 33: 'CAPUT II · II', 34: 'CAPUT III · I', 35: 'CAPUT III · II', 36: 'CAPUT III · III', 37: 'CAPUT IV', 38: 'CAPUT V', 39: 'CAPUT VI · I', 40: 'CAPUT VI · II', 41: 'CAPUT VII', 42: 'CAPUT VI · III', 43: 'CAPUT VIII', 44: 'CAPUT IX', 45: 'CAPUT X', 46: 'EPILOGUS', 47: 'PROOEMIUM', 48: 'CAPUT I', 49: 'CAPUT II · I', 50: 'CAPUT II · II', 51: 'CAPUT II · III'}


def read(p):
    return json.loads(p.read_text(encoding='utf8'))


def save(p, data):
    tmp = p.with_suffix('.partial')
    tmp.write_text(json.dumps(data, indent=1, ensure_ascii=False)+'\n', encoding='utf8')
    tmp.replace(p)


def volume(ep):
    if ep not in EPISODES:
        raise ValueError(f'未知讲次 {ep}')
    return Path('卷三') if ep in THIRD else Path('卷二') if ep in SECOND else VOLUME


def cache_root(ep):
    return Path('.work/book3') if ep in THIRD else Path('.work/book2') if ep in SECOND else CACHE


def spec(ep):
    if ep in BOOKS:
        return read(path(ep)/'讲稿.json')
    return read(VIDEO / f'tts/s{ep+5}.json')


def source(ep):
    if ep in BOOKS:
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


def shot_path(ep, index):
    # 较长的影片可指定第二个分区，两个位置都按讲次和四场一段编号。
    folder = work(ep)
    if os.getenv('BOOK_FILM_CACHE') and index % 12 != 0:
        folder = Path(os.environ['BOOK_FILM_CACHE']).resolve() / 'shots' / str(ep)
        folder.mkdir(exist_ok=True, parents=True)
    return folder / f'{index:03d}.mp4'


def lfs_objects(repo):
    if os.getenv('BOOK_FILM_CACHE'):
        return Path(os.environ['BOOK_FILM_CACHE']).resolve() / 'lfs/objects'
    return repo / '.git/lfs/objects'


def stamp(t):
    seconds, ms = divmod(round(t*1000), 1000)
    h, remain = divmod(seconds, 3600)
    m, s = divmod(remain, 60)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'
