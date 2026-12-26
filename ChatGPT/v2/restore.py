"""在已经下载仓库的电脑上直接复原第 28、29 讲。只需要 Python 3。"""
import argparse, base64, gzip, hashlib, json, tempfile
from contextlib import ExitStack
from io import BytesIO
from pathlib import Path

if __package__:
    from .names import directory, dist, part
else:
    from names import directory, dist, part

HERE=Path(__file__).resolve().parent

def digest(file):
    h=hashlib.sha256()
    while chunk:=file.read(1<<20):
        h.update(chunk)
    return h.hexdigest()

def restore(ep,folder):
    folder=Path(folder)
    source=HERE.parent/directory(ep)
    out=folder/dist(ep).name
    info=json.loads(gzip.decompress(base64.b64decode((source/'join.txt').read_bytes())))
    if (info['version'] != 1 or info['filename'] != out.name or
            [f['name'] for f in info['files']] != [part(ep,i) for i in range(1,5)]):
        raise ValueError('整片索引的版本、题名或分段与本讲不符')
    if out.exists():
        with out.open('rb') as f:
            if digest(f)==info['sha256']:
                print('整片已存在，校验通过',out)
                return
        raise FileExistsError(f'{out} 中有同名文件，请用 --out 指定其他目录')
    folder.mkdir(parents=True,exist_ok=True)
    with ExitStack() as files, tempfile.TemporaryDirectory(dir=folder) as tmpdir:
        inputs=[BytesIO(base64.b64decode(info['extra']))]
        for n,item in enumerate(info['files'],1):
            path=source/part(ep,n)
            f=files.enter_context(path.open('rb'))
            if digest(f)!=item['sha256']:
                raise ValueError(f'请检查分段 {path} 是否下载完整')
            inputs.append(f)
        temp=Path(tmpdir)/out.name
        with temp.open('wb') as stream:
            h=hashlib.sha256()
            for index,start,end in info['ranges']:
                src=inputs[index]
                src.seek(start)
                left=end-start
                while left>0:
                    block=src.read(min(left,1<<20))
                    if not block:raise EOFError('分段不完整')
                    h.update(block)
                    stream.write(block)
                    left-=len(block)
            if stream.tell()!=info['size'] or h.hexdigest()!=info['sha256']:
                raise ValueError('整片校验失败')
        temp.rename(out)
        print('整片校验通过',out,info['size'],info['sha256'])
if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('episode',type=int,choices=[28,29])
    parser.add_argument('--out',type=Path,default=HERE.parent/'master')
    args=parser.parse_args()
    restore(args.episode,args.out)
