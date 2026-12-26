"""为本地短句补读下载 sherpa-onnx 的中文模型，支持 Python 3.12+。"""
import argparse
import hashlib
from pathlib import Path
import shutil
import subprocess
import tarfile
import tempfile

MODEL = 'sherpa-onnx-zipvoice-distill-int8-zh-en-emilia'
VOCODER = 'vocos_24khz.onnx'
BASE = 'https://github.com/k2-fsa/sherpa-onnx/releases/download/'
DEFAULT = Path('.work/zipvoice')


def get(path, tag, checksum):
    subprocess.run(['curl', '-fsSL', '--retry', '3', '--output', path,
                    BASE + tag + '/' + path.name], check=True)
    with path.open('rb') as src:
        if hashlib.file_digest(src, 'sha256').hexdigest() != checksum:
            raise ValueError(f'校验失败，停止安装 {path.name}')


def install(target):
    target.parent.mkdir(parents=True, exist_ok=True)
    if target.exists():
        raise FileExistsError(f'请指定尚不存在的模型目录 {target}')
    with tempfile.TemporaryDirectory(dir=target.parent) as tmp:
        root = Path(tmp)
        archive = root / (MODEL + '.tar.bz2')
        get(archive, 'tts-models', '77219c8b40f4ee8d73a7f902305ff6c1128ef9b54461c41b4ca6ed890b6c2803')
        bundle = root / 'models'
        bundle.mkdir()
        get(bundle / VOCODER, 'vocoder-models', 'bcb3b970e384161c4d634f0bb9e999ff1c471b34c9bc0b1049a5014065ed3cc0')
        with tarfile.open(archive) as package:
            package.extractall(bundle, filter='data')
        shutil.rmtree(bundle / MODEL / 'test_wavs', ignore_errors=True)
        bundle.rename(target)
    print(f'已核验并安装到 {target}')


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--dir', type=Path, default=DEFAULT)
    install(p.parse_args().dir)
