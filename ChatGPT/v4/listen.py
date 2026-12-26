"""离线识别短句并交叉核对。ASR 只提供复听线索，不自动改动原声或字幕。"""
import argparse
from pathlib import Path
import math
import tarfile
import tempfile

import soundfile as sf
from scipy.signal import resample_poly
import sherpa_onnx

if __package__:
    from .zipvoice_model import get
else:
    from zipvoice_model import get

MODEL = 'sherpa-onnx-zipformer-ctc-small-zh-int8-2025-07-16'
CHECKSUM = '6a71c0cc442ba85ac1455ca23e4561e2a1ef18e55269a184a649d54e9cd0524c'


def install(folder):
    if folder.exists():
        raise FileExistsError('模型目录已存在')
    folder.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=folder.parent) as td:
        archive = Path(td) / (MODEL + '.tar.bz2')
        get(archive, 'asr-models', CHECKSUM)
        with tarfile.open(archive) as package:
            package.extractall(td, filter='data')
        (Path(td) / MODEL).rename(folder)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--install', action='store_true', help='下载并校验中文识别模型')
    cli.add_argument('--dir', type=Path, default=Path('.work/asr'))
    cli.add_argument('--span', type=float, nargs=2, action='append', help='起止秒，可重复')
    cli.add_argument('files', nargs='*', type=Path)
    args = cli.parse_args()
    if args.install:
        install(args.dir)
    if not args.files:
        if args.install:
            return
        cli.error('请指定短句 WAV，或整讲 WAV 和 --span 起点 终点')
    rec = sherpa_onnx.OfflineRecognizer.from_zipformer_ctc(
        model=str(args.dir / 'model.int8.onnx'), tokens=str(args.dir / 'tokens.txt'), num_threads=1)
    for path in args.files:
        with sf.SoundFile(path) as f:
            sr = f.samplerate
            for a, b in args.span or [(0, len(f)/sr)]:
                if not (0 <= a < b <= len(f)/sr and b-a <= 60):
                    raise ValueError('请选取文件内不超过 60 秒的片段')
                f.seek(round(a*sr))
                x = f.read(round(b*sr)-round(a*sr), dtype='float32', always_2d=True).mean(1)
                if sr != 16000:
                    divisor = math.gcd(sr, 16000)
                    x = resample_poly(x, 16000//divisor, sr//divisor)
                stream = rec.create_stream()
                stream.accept_waveform(16000, x)
                rec.decode_stream(stream)
                print(path.name, f'{a:.3f}–{b:.3f}', stream.result.text, flush=True)


if __name__ == '__main__':
    main()
