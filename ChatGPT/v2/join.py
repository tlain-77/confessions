"""为分段 MP4 写入无损还原索引，可在 ChatGPT 下执行 python3 v2/join.py 28。"""
import argparse
from base64 import b64encode, b64decode
from collections import defaultdict, deque
from contextlib import ExitStack
import gzip
from hashlib import sha256
import json
import mmap
from pathlib import Path
import subprocess

if __package__:
    from .names import directory, dist, part
else:
    from names import directory, dist, part

ROOT = Path(__file__).resolve().parents[1]
LIMIT = 3_000_000


def packets(path):
    """按文件位置遍历，避开容器的时间戳调整和音频起始填充。"""
    cmd = ['ffprobe', '-v', 'error', '-show_packets', '-show_entries',
           'packet=pos,size', '-of', 'csv=p=0', str(path)]
    result = subprocess.check_output(cmd)
    spans = set()
    for line in result.splitlines():
        # ffprobe 的 CSV 字段顺序是 size, pos，后面可能附带 side data。
        fields = line.split(b',', 2)
        if len(fields) >= 2 and fields[0].isdigit() and fields[1].isdigit():
            size, pos = int(fields[0]), int(fields[1])
            if size:
                spans.add((pos, pos + size))
    if not spans:
        raise ValueError(f'{path} 没有可识别的媒体数据')
    return sorted(spans)


def ranges(master_path, pieces, master, data):
    # 通过完整包内容找到原始位置。重复出现的静音按出现次序使用。
    source = defaultdict(deque)
    for i, path in enumerate(pieces, 1):
        for a, b in packets(path):
            source[sha256(data[i][a:b]).digest()].append((i, a, b))
    plan, extra = [], bytearray()

    def add(i, a, b):
        if a == b:
            return
        if plan and plan[-1][0] == i and plan[-1][2] == a:
            plan[-1][2] = b
        else:
            plan.append([i, a, b])

    def literal(a, b):
        if b > a:
            offset = len(extra)
            extra.extend(master[a:b])
            add(0, offset, len(extra))

    cursor = 0
    for a, b in packets(master_path):
        if a < cursor:
            continue
        literal(cursor, a)
        choices = source.get(sha256(master[a:b]).digest())
        if choices:
            add(*choices.popleft())
        else:
            # 章节指针、封装时重写的极少数包和 MP4 头一并存入索引。
            literal(a, b)
        cursor = b
    literal(cursor, len(master))
    return plan, extra


def verify(index, master, data):
    meta = json.loads(gzip.decompress(b64decode(index)))
    sources = [b64decode(meta['extra']), *data[1:]]
    h = sha256()
    cursor = 0
    for i, start, end in meta['ranges']:
        if not (0 <= start < end <= len(sources[i])):
            raise ValueError('分段引用越界')
        chunk = memoryview(sources[i])[start:end]
        stop = cursor + len(chunk)
        if chunk != memoryview(master)[cursor:stop]:
            raise ValueError(f'还原结果在字节 {cursor} 至 {stop} 之间有差异')
        h.update(chunk)
        cursor = stop
        del chunk
    if cursor != len(master) or h.hexdigest() != meta['sha256']:
        raise ValueError('完整性校验未通过')


def build(ep, master_path, folder):
    pieces = [folder / part(ep, i) for i in range(1, 5)]
    for p in pieces:
        if not p.is_file():
            raise FileNotFoundError(f'缺少分段 {p}')
    with ExitStack() as stack:
        def mapped(path):
            file = stack.enter_context(path.open('rb'))
            return stack.enter_context(mmap.mmap(file.fileno(), 0, access=mmap.ACCESS_READ))
        master = mapped(master_path)
        data = [None] + [mapped(path) for path in pieces]
        plan, extra = ranges(master_path, pieces, master, data)
        info = dict(version=1, filename=dist(ep).name, size=len(master),
                    sha256=sha256(master).hexdigest(),
                    files=[dict(name=path.name, bytes=len(buf), sha256=sha256(buf).hexdigest())
                           for path, buf in zip(pieces, data[1:])],
                    ranges=plan, extra=b64encode(extra).decode('ascii'))
        raw = json.dumps(info, separators=(',', ':')).encode('ascii')
        index = b64encode(gzip.compress(raw, compresslevel=6, mtime=0)) + b'\n'
        if len(index) >= LIMIT:
            raise ValueError(f'索引大小 {len(index)} 字节，超出 {LIMIT} 字节上限。请检查分段是否为无损封装。')
        verify(index, master, data)
        dest = folder / 'join.txt'
        dest.write_bytes(index)
        print(dest, len(index), 'bytes,', len(plan), 'ranges,',
              'verified', len(master), 'bytes, SHA-256', info['sha256'])


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('episode', type=int, choices=[28, 29])
    p.add_argument('--input', type=Path, help='未分段的 GitHub 版 MP4')
    p.add_argument('--dir', type=Path, help='分段目录')
    opt = p.parse_args()
    ep = opt.episode
    build(ep, opt.input or ROOT / dist(ep), opt.dir or ROOT / directory(ep))
