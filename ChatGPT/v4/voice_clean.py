"""保守修复 48 kHz 单声道干声中的短脉冲，输出等长 WAV 和复听记录。

先用 --scan-only --report 预览。可重复指定 --exclude 12.31:12.56
以跳过局部修复，整轨均衡和增益仍会作用于该区间。时间以输入 WAV
为准。processed 适用于 --voice-only
生成的旁白，raw 适用于未做均衡、压缩的干声，clicks 仅处理短脉冲。
"""
import argparse
from contextlib import contextmanager, ExitStack
import json
import math
import os
from pathlib import Path
import subprocess
import tempfile

import numpy as np
import soundfile as sf

SR = 48000
BLOCK = SR * 8
HOP = 24                    # 0.5 毫秒
PAD = HOP * 64
PEAK_LIMIT = 10 ** (-2.5 / 20)
CHAINS = {
    # 原工程的 voice() 已做过高通、降噪门和压缩。这里只少量收住高频毛刺。
    'processed': ['equalizer=f=7300:width_type=q:w=1.1:g=-1.2'],
    'raw': ['highpass=f=65:p=2',
            'equalizer=f=370:width_type=q:w=1.1:g=-1',
            'equalizer=f=2600:width_type=q:w=.9:g=1.1',
            'acompressor=threshold=-20dB:ratio=1.6:attack=12:release=170:detection=rms'],
    'clicks': [],
}


def db(level):
    return round(20 * math.log10(max(float(level), 1e-7)), 2)


def windows(src):
    """分块读取，留出双侧参考区。块边缘跨越同一噪音时，分别写回各自的一半。"""
    for first in range(0, len(src), BLOCK):
        last = min(first + BLOCK, len(src))
        start = max(0, first - PAD)
        src.seek(start)
        data = src.read(last + PAD - start, dtype='float32')
        if not np.isfinite(data).all():
            raise ValueError('干声包含非有限数值')
        yield data, start, first, last


def transients(x, base, first, last):
    """二阶差分突出很短的高频突起。左右两侧都平静时才允许修复。"""
    n = len(x) // HOP
    if n < 100:
        return
    d = np.zeros(n * HOP, dtype='float32')
    z = x[:len(d)]
    d[1:-1] = z[:-2] - 2*z[1:-1] + z[2:]
    energy = np.mean(d.reshape(n, HOP)**2, axis=1, dtype='float64')
    # 对照前后各 10 ms 的能量，绕开中间的 2.5 ms。
    total = np.r_[0, np.cumsum(energy)]
    k = np.arange(48, n-48)
    flank = np.maximum(total[k-2]-total[k-22], total[k+23]-total[k+3]) / 20
    possible = ((energy[k] > 0.0001) & (energy[k] > 11*flank)
                & (energy[k] >= energy[k-1]) & (energy[k] > energy[k+1]))
    for j, background in zip(k[possible], flank[possible]):
        # 保留邻近 5 ms 内最大的一个突起。
        if energy[j-10:j+11].argmax() != 10:
            continue
        i = j*HOP + int(np.abs(d[j*HOP:(j+1)*HOP]).argmax())
        if not first <= base+i < last:
            continue
        # 边缘以外有持续擦音、声母爆破或元音时，列为复听候选。
        surround = np.r_[x[i-960:i-84], x[i+84:i+960]].reshape(2, -1)
        near = float(np.sqrt(np.max(np.mean(surround**2, axis=1))))
        excess = max(0., float(np.mean(d[i-48:i+48]**2)) - background)
        ratio = float(energy[j] / max(background, 1e-12))
        clear = (ratio >= 25 and near < .019 and excess > 3*background
                 and np.max(np.abs(surround)) < .075)
        yield int(base+i), clear, round(10*math.log10(ratio), 1), db(near)


def scan(src, timing, exclude, scan_only):
    # 保护逐字起音，包括声母前的吸气与闭塞释放。
    anchors = []
    if timing is not None:
        for row in json.loads(Path(timing).read_text(encoding='utf8')):
            anchors.extend([row['s'], *row['words']])
        if not anchors or not all(0 <= t < len(src)/SR for t in anchors):
            raise ValueError('逐字时间表与输入 WAV 不符')
    anchors = np.sort(anchors)
    events, levels = [], []
    peak = 0.
    for x, base, first, last in windows(src):
        y = x[first-base:last-base]
        peak = max(peak, float(np.abs(y).max()))
        for i in range(0, len(y), 2400):
            power = float(np.mean(y[i:i+2400]**2))
            if power > 1e-4:
                levels.append(power)
        for pos, clear, contrast, near in transients(x, base, first, last):
            t = pos / SR
            reason = 'isolated' if clear else 'speech_or_noise'
            if np.searchsorted(anchors, t-.085) < np.searchsorted(anchors, t+.045, side='right'):
                reason = 'word_onset'
            if any(a <= t+.0015 and b >= t-.0015 for a,b in exclude):
                reason = 'excluded'
            action = ('candidate' if scan_only else 'repair') if reason == 'isolated' else 'keep'
            events.append(dict(sample=pos, seconds=round(t, 6), contrast_db=contrast,
                               nearby_dbfs=near, reason=reason, action=action))
    return events, db(peak), db(math.sqrt(np.mean(levels))) if levels else None


def repaired(src, positions):
    # 只在孤立的 3 ms 内处理。用两边的局部均值插值，边缘余弦交叉淡化。
    radius = 72
    blend = np.hanning(2*radius + 1).astype('float32')**.5 * .94
    positions = np.asarray(positions)
    for x, base, first, last in windows(src):
        for k in positions[(positions >= first-radius) & (positions < last+radius)]:
            i = int(k) - base
            a, b = i-radius, i+radius+1
            line = np.linspace(x[a-16:a].mean(), x[b:b+16].mean(), b-a)
            x[a:b] += blend * (line-x[a:b])
        yield x[first-base:last-base]


def render(src, target, positions, profile, gain):
    if profile == 'clicks':
        with sf.SoundFile(target, 'w', SR, 1, subtype='PCM_24') as out:
            for x in repaired(src, positions):
                out.write(x)
        return
    filters = CHAINS[profile] + [f'volume={gain:.2f}dB',
        'alimiter=limit=-2.5dB:attack=4:release=80:level=false:latency=true']
    cmd = ['ffmpeg','-nostdin','-hide_banner','-v','error','-n','-threads','1',
           '-f','f32le','-ac','1','-ar',str(SR),'-i','pipe:0',
           '-filter_threads','1','-af',','.join(filters),'-c:a','pcm_s24le',str(target)]
    with subprocess.Popen(cmd, stdin=subprocess.PIPE) as proc:
        with proc.stdin:
            for x in repaired(src, positions):
                proc.stdin.write(x.astype('<f4',copy=False).tobytes())
        if proc.wait():
            raise RuntimeError('声轨处理失败，请查看 FFmpeg 报错')


def validate(path, frames, profile):
    with sf.SoundFile(path) as out:
        if (out.samplerate, out.channels, len(out)) != (SR, 1, frames):
            raise ValueError('采样率、声道数或旁白长度发生变化')
        peak = max(float(np.abs(x).max()) for x in out.blocks(blocksize=SR, dtype='float32'))
        if profile != 'clicks' and peak > PEAK_LIMIT + .00002:
            raise ValueError('输出样本峰值超过 -2.5 dBFS')
        return db(peak)


@contextmanager
def new_file(path):
    """先在同一文件系统上验证，再以不覆盖方式发布。"""
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=path.parent) as tmp:
        draft = Path(tmp) / path.name
        yield draft
        os.link(draft, path)


def clean(source, target, report, *, profile='processed', exclude=(), timing=None, scan_only=False):
    source, report = Path(source), Path(report)
    if (target is None) != scan_only:
        raise ValueError('仅扫描时省略输出 WAV，处理时请指定输出 WAV')
    target = None if scan_only else Path(target)
    if profile not in CHAINS:
        raise ValueError('不支持的处理方式')
    if target and (target.suffix.lower() != '.wav' or target.resolve() == report.resolve()):
        raise ValueError('请指定独立的 WAV 和报告路径')
    for p in (target, report):
        if p is not None and os.path.lexists(p):
            raise FileExistsError(f'输出已存在，请换一个新路径：{p}')
    with sf.SoundFile(source) as src:
        if src.format not in ('WAV','WAVEX','RF64') or src.samplerate != SR or src.channels != 1 or not len(src):
            raise ValueError('请传入非空、48 kHz、单声道 WAV 干声')
        exclude = list(exclude)
        if not all(0 <= a < b <= len(src)/SR for a,b in exclude):
            raise ValueError('保护区间需要满足 0 ≤ 起点 < 终点 ≤ 旁白长度')
        events, peak, active = scan(src, timing, exclude, scan_only)
        positions = [ev['sample'] for ev in events if ev['action']=='repair']
        limit = {'raw':6, 'processed':1.5, 'clicks':0}[profile]
        # 用 50 ms 有声帧估计旁白电平，限制整轨增益，避免静音被放大。
        gain = round(float(np.clip(-18-active, -limit, limit)), 2) if active is not None else 0.
        result = dict(source=source.name, profile=profile, sample_rate=SR, frames=len(src),
                      timing=Path(timing).name if timing else None,
                      exclude_seconds=[list(pair) for pair in exclude],
                      scan_only=scan_only, input_peak_dbfs=peak, active_rms_dbfs=active,
                      gain_db=0 if scan_only else gain, repair_count=len(positions),
                      candidate_count=sum(ev['reason']=='isolated' for ev in events),
                      events=events)
        with ExitStack() as pending:
            draft = pending.enter_context(new_file(report))
            if target:
                wav = pending.enter_context(new_file(target))
                render(src, wav, positions, profile, gain)
                result['output_peak_dbfs'] = validate(wav, len(src), profile)
            draft.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
        return result


def interval(spec):
    try:
        a, b = spec.split(':')
        return float(a), float(b)
    except ValueError as err:
        raise argparse.ArgumentTypeError('请按起始秒:结束秒填写') from err


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('source', type=Path)
    p.add_argument('target', type=Path, nargs='?')
    p.add_argument('--report', required=True, type=Path, help='新的 JSON 审计报告')
    p.add_argument('--profile', choices=CHAINS, default='processed')
    p.add_argument('--timing', type=Path, help='剪辑后干声对应的逐字 timing.json')
    p.add_argument('--exclude', type=interval,action='append', default=[], help='保护区间，单位为秒')
    p.add_argument('--scan-only', action='store_true', help='仅列出候选，不写 WAV')
    args = p.parse_args()
    if (args.target is None) != args.scan_only:
        p.error('处理时请指定输出 WAV，仅扫描时请省略输出 WAV')
    result = clean(**vars(args))
    print(json.dumps({k: v for k, v in result.items() if k != 'events'}, ensure_ascii=False))


if __name__ == '__main__':
    main()
