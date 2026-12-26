"""以本人授权的同讲干声在本机补读。先 draft，复听、核对文字后用 apply 等长接回副本。"""
import argparse
from pathlib import Path
import hashlib
import json
import os
import subprocess
import tempfile

import numpy as np
import soundfile as sf

if __package__:
    from .zipvoice_model import DEFAULT, MODEL, VOCODER
else:
    from zipvoice_model import DEFAULT, MODEL, VOCODER

SR = 48000


def digest(path):
    with path.open('rb') as f:
        return hashlib.file_digest(f, 'sha256').hexdigest()


def interval(record, total, lo, hi):
    a, b = (round(float(record[k]) * SR) for k in ('start', 'end'))
    if not 0 <= a < b <= total or not lo * SR <= b-a <= hi * SR:
        raise ValueError(f'区间越界或长度不在 {lo} 到 {hi} 秒内')
    if not record['text'].strip():
        raise ValueError('文字不能为空')
    return a, b


def segment(src, a, b):
    src.seek(a)
    return src.read(b-a, dtype='float32')


def engine(models, ref, prompt, text, steps):
    import sherpa_onnx as so
    from scipy.signal import resample_poly

    d = models / MODEL
    paths = dict(tokens=d/'tokens.txt', encoder=d/'encoder.int8.onnx',
                 decoder=d/'decoder.int8.onnx', vocoder=models/VOCODER,
                 data_dir=d/'espeak-ng-data', lexicon=d/'lexicon.txt')
    for path in paths.values():
        if not path.exists():
            raise FileNotFoundError(f'缺少 {path}，请先运行 zipvoice_model.py')
    config = so.OfflineTtsZipvoiceModelConfig(**{k: str(p) for k, p in paths.items()})
    mc = so.OfflineTtsModelConfig(zipvoice=config, num_threads=1, provider='cpu')
    tts = so.OfflineTts(so.OfflineTtsConfig(model=mc, max_num_sentences=1))
    audio = resample_poly(ref, 1, 2).tolist()

    def generate(speed):
        a = tts.generate(text, prompt, audio, SR // 2, speed=speed, num_steps=steps)
        if a.sample_rate != SR // 2:
            raise ValueError('模型采样率与预期不符')
        return resample_poly(np.asarray(a.samples, dtype=np.float32), 2, 1)
    generate.reference_size = len(ref)
    return generate


def levels(x):
    # 10 ms 的有声帧，保留字头和尾音的余量。
    h = SR // 100
    if len(x) < h*8:
        raise ValueError("模型没有生成足够语音，请将语速调回 1 或缩短参考音频")
    rms = np.sqrt(np.mean(x[:len(x)//h*h].reshape(-1, h)**2, axis=1))
    active = np.flatnonzero(rms > max(.001, rms.max() * .07))
    if len(active) < 8 or not np.isfinite(x).all():
        raise ValueError('片段无有效语音')
    return (max(0, (active[0]-3)*h), min(len(x), (active[-1]+5)*h),
            float(np.sqrt(np.mean(rms[active]**2))))


def fit(old, generate, speed):
    left, right, volume = levels(old)
    n = right-left
    for attempt in range(3):
        x = generate(speed)
        a, b, _ = levels(x)
        ratio = (b-a)/n
        if .85 <= ratio <= 1.18:
            break
        # ZipVoice 的 speed 缩放参考和目标总帧数，不能只按目标句比例调整。
        ref = generate.reference_size
        updated = speed * (ref + len(x)) / (ref + len(x) - (b-a) + n)
        if attempt == 2 or not .55 <= updated <= 1.7:
            raise ValueError(f'补读时长不合适，改用稍长的短句或调整语速再试，时长比 {ratio:.2f}')
        speed = float(updated)
    # FFmpeg atempo 保持音高。将不足一帧的误差留在尾部静音。
    data = subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-f', 'f32le',
        '-ar', str(SR), '-ac', '1', '-i', 'pipe:0', '-af', f'atempo={ratio:.7f}',
        '-f', 'f32le', 'pipe:1'], input=x[a:b].astype('<f4').tobytes(),
        stdout=subprocess.PIPE, check=True).stdout
    y = np.frombuffer(data, dtype='<f4')
    if abs(len(y)-n) > .065*SR:
        raise ValueError('变速误差过大，请改用更自然的语速')
    _, _, newvol = levels(y)
    gain = min(volume/newvol, .745 / float(np.max(np.abs(y))))
    if abs(20*np.log10(gain*newvol/volume)) > 3:
        raise ValueError('匹配响度将导致削波，请更换补读片段')
    y = np.pad(y[:n], (0, max(0, n-len(y)))) * gain
    fade = np.sin(np.linspace(0, np.pi/2, round(.018*SR)))**2
    w = np.ones(n)
    w[:len(fade)] = fade
    w[-len(fade):] = fade[::-1]
    out = old.copy()
    out[left:right] = (1-w)*old[left:right] + w*y
    return out, dict(speed=round(speed, 4), atempo=round(float(ratio), 4),
                     gain_db=round(float(20*np.log10(gain)), 2))


def draft(source, plan, folder, models, speed, steps):
    spec = json.loads(plan.read_text(encoding='utf-8'))
    ref = spec['reference']
    if folder.exists() or not .55 <= speed <= 1.7:
        raise ValueError('请用新目录，初始语速为 0.55 到 1.7')
    if not spec['heard'].strip() or not spec['reason'].strip() or spec['heard'] == spec['text']:
        raise ValueError('需记录原读法、目标读法和影响原意的原因')
    with sf.SoundFile(source) as src:
        if src.format not in ('WAV', 'WAVEX') or (src.samplerate, src.channels, src.subtype) != (SR, 1, 'PCM_24'):
            raise ValueError('需使用 48 kHz 单声道 PCM24 WAV 干声')
        a, b = interval(spec, len(src), .35, 12)
        c, d = interval(ref, len(src), 3, 15)
        if c < b and a < d:
            raise ValueError('参考语音不能包含补读区间')
        old = segment(src, a, b)
        if any(np.sqrt(np.mean(x*x)) > .027 for x in (old[:720], old[-720:])):
            raise ValueError('接缝语音过响，重新选择两侧的自然停顿')
        generate = engine(models, segment(src, c, d), ref['text'], spec['text'], steps)
        new, info = fit(old, generate, speed)
        folder.mkdir(mode=0o700, parents=True)
        patch = folder / 'patch.wav'
        sf.write(patch, new, SR, subtype='PCM_24')
        # 连同前后句复听，不保存单独的音色参考样本。
        start = max(0, a-3*SR)
        context = segment(src, start, min(len(src), b+3*SR))
        sf.write(folder/'before.wav', context, SR, subtype='PCM_24')
        context[a-start:b-start] = new
        sf.write(folder/'after.wav', context, SR, subtype='PCM_24')
    report = dict(plan=spec, steps=steps, model=MODEL, **info, source_sha256=digest(source),
                  patch_sha256=digest(patch))
    (folder/'draft.json').write_text(json.dumps(report, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print('补读候选已生成，待复听', info)


def apply(source, folders, target):
    if os.path.lexists(target) or target.suffix.lower() != '.wav':
        raise ValueError('请使用新的 WAV 输出路径')
    source_sha = digest(source)
    total = sf.info(source).frames
    edits = []
    for folder in folders:
        patch = folder/'patch.wav'
        meta = json.loads((folder/'draft.json').read_text(encoding='utf-8'))
        if digest(patch) != meta['patch_sha256'] or source_sha != meta['source_sha256']:
            raise ValueError('候选或原音轨已改变，需重新核对')
        a, b = interval(meta['plan'], total, .35, 12)
        edits.append((a, b, patch))
    edits.sort()
    if not edits or any(x[1] > y[0] for x, y in zip(edits, edits[1:])):
        raise ValueError('缺少候选，或补读区间重叠')
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=target.parent) as tmp:
        copy = Path(tmp)/'result.wav'
        # FFmpeg 生成的 WAVEX 有附加元数据，libsndfile 无法就地改写。
        # 按 PCM 整数分块复制，避免未编辑区域经历量化或重采样。
        with sf.SoundFile(source) as original, sf.SoundFile(copy, 'w', SR, 1, 'PCM_24') as out:
            if (original.channels, original.samplerate, original.subtype) != (1, SR, 'PCM_24'):
                raise ValueError('原音轨格式不符')
            def keep_until(end):
                while original.tell() < end:
                    data = original.read(min(480000, end-original.tell()), dtype='int32')
                    if not len(data):
                        raise ValueError('干声提前结束')
                    out.write(data)
            for a, b, patch in edits:
                keep_until(a)
                with sf.SoundFile(patch) as src:
                    if (src.channels, src.samplerate, len(src)) != (1, SR, b-a):
                        raise ValueError('候选与原时间窗不匹配')
                    out.write(src.read(dtype='int32'))
                original.seek(b)
            keep_until(total)
        if sf.info(copy).frames != total:
            raise ValueError('接回后时长发生变化')
        os.link(copy, target)
    print(f'已写入独立副本，共 {len(edits)} 处。请同步核对逐字时间、画内文字和 SRT。')


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    sub = cli.add_subparsers(dest='cmd', required=True)
    gen = sub.add_parser('draft')
    gen.add_argument('source', type=Path)
    gen.add_argument('plan', type=Path)
    gen.add_argument('folder', type=Path)
    gen.add_argument('--models', type=Path, default=DEFAULT)
    gen.add_argument('--speed', type=float, default=1.)
    gen.add_argument('--steps', type=int, choices=[4, 8, 12, 16], default=8)
    use = sub.add_parser('apply')
    use.add_argument('source', type=Path)
    use.add_argument('folders', type=Path, nargs='+')
    use.add_argument('target', type=Path)
    args = vars(cli.parse_args())
    command = args.pop('cmd')
    (draft if command == 'draft' else apply)(**args)
