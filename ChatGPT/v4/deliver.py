"""列出待发布任务，复制到本地仓库，或比对重新下载的成品。不联网、不提交。"""
import argparse
import base64
import gzip
import hashlib
import json
import os
from pathlib import Path
import shutil
import tempfile
import zlib

if __package__:
    from .jobs import Q, TITLE, directory, dist, part
else:
    from jobs import Q, TITLE, directory, dist, part


def sha(path):
    h = hashlib.sha256()
    with path.open('rb') as stream:
        while buf := stream.read(1 << 20):
            h.update(buf)
    return h.hexdigest()


def manifest(state):
    job = json.loads(state.read_text(encoding='utf-8'))
    ep = job['episode']
    if job['state'] != 'ready' or job['stage'] != 'done':
        raise ValueError(f"{state.parent.name} 尚未完成全部校验")
    if job['id'] != state.parent.name or job['title'] != TITLE[ep]:
        raise ValueError('任务号或讲名不匹配')
    root = state.parent / 'ChatGPT'
    folder = root / directory(ep)
    pieces = [folder / part(ep, n) for n in range(1, 5)]
    srt = folder / (TITLE[ep] + '.srt')
    index = folder / 'join.txt'
    hd = root / 'master' / (TITLE[ep] + '（第四版高清）.mp4')
    sizes = {}
    for p in [*pieces, srt, index, hd]:
        if p.resolve() != p or not p.is_file() or not p.stat().st_size:
            raise ValueError(f'缺少文件、文件为空或包含软链接 {p}')
        sizes[p] = p.stat().st_size
    if sizes[hd] >= 3_000_000_000 or sum(sizes.values()) - sizes[hd] >= 400_000_000:
        raise ValueError('高清版达到 3 GB 或 GitHub 版达到 400 MB')
    if any(sizes[p] >= 100_000_000 for p in pieces) or sizes[index] >= 3_000_000:
        raise ValueError('分段或还原索引过大')
    info = json.loads(gzip.decompress(base64.b64decode(index.read_bytes())))
    if (info['version'] != 1 or info['filename'] != dist(ep).name or
            info['files'] != [dict(name=p.name, bytes=sizes[p], sha256=sha(p)) for p in pieces]):
        raise ValueError('整讲索引和分段不符')
    return {
        'GitHub': {p.relative_to(root): p for p in [*pieces, srt, index]},
        'ModelScope': {Path('ChatGPT') / hd.name: hd, Path('ChatGPT') / hd.with_suffix('.srt').name: srt}
    }


def deliver(files, targets, replace=False, verify=False):
    # 两处都预检完才开始复制，避免第二处已有文件时第一处被意外修改。
    pending = []
    for site, root in targets.items():
        if root is None:
            continue
        root = root.resolve()
        for name, src in files[site].items():
            dst = root / name
            if dst == src or dst.resolve() != dst or dst.is_symlink():
                raise ValueError(f'目标与源相同或包含软链接 {dst}')
            if any(p.exists() and not p.is_dir() for p in dst.parents):
                raise ValueError(f'目标的上级路径不是目录 {dst}')
            if dst.exists() and not dst.is_file():
                raise ValueError(f'目标不是普通文件 {dst}')
            expected = sha(src)
            if dst.exists() and sha(dst) == expected:
                print('SHA-256 一致', expected, dst)
                continue
            if verify:
                raise ValueError(f'目标缺失或 SHA-256 不同 {dst}')
            if dst.exists() and not replace:
                raise FileExistsError(f'同名文件内容不同 {dst}，确认替换时加 --replace')
            pending.append((src, dst, expected))
    for src, dst, expected in pending:
        dst.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(dir=dst.parent) as tmp:
            stage = Path(tmp) / dst.name
            shutil.copyfile(src, stage)
            if sha(stage) != expected:
                raise ValueError(f'复制校验失败 {dst}')
            if replace:
                stage.replace(dst)
            else:
                os.link(stage, dst)
        print('已准备', expected, dst)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('job', nargs='?', help='任务号。省略时列出所有待发布任务的文件')
    parser.add_argument('--github-dir', type=Path, help='GitHub 仓库内的 ChatGPT 目录')
    parser.add_argument('--modelscope-dir', type=Path, help='魔搭数据集仓库根目录')
    group = parser.add_mutually_exclusive_group()
    group.add_argument('--replace', action='store_true', help='允许替换清单内的同名文件')
    group.add_argument('--verify-only', action='store_true', help='只读比对下载目录内的文件')
    args = parser.parse_args()
    targets = {'GitHub': args.github_dir, 'ModelScope': args.modelscope_dir}
    if any(targets.values()) and not args.job:
        parser.error('指定目标目录时必须提供任务号')
    if not any(targets.values()) and (args.verify_only or args.replace):
        parser.error('需要提供至少一个目标目录')
    found = False
    try:
        for state in sorted((Q / 'runs').glob('*/state.json')):
            if args.job and state.parent.name != args.job:
                continue
            if not args.job and json.loads(state.read_text())['state'] != 'ready':
                continue
            files = manifest(state)
            found = True
            print('任务', state.parent.name)
            if any(targets.values()):
                deliver(files, targets, args.replace, args.verify_only)
            else:
                for site, items in files.items():
                    for name, src in items.items():
                        print(site, name, src.stat().st_size, '字节')
        if not found:
            if args.job:
                parser.error('找不到该任务号')
            print('没有待发布任务')
    except (OSError, ValueError, EOFError, KeyError, TypeError, zlib.error) as exc:
        parser.error(str(exc))


if __name__ == '__main__':
    main()
