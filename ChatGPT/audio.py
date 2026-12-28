"""第 29 讲。用同一份剪口表重建旁白，再用原工程的 score2 生成伴奏。

依赖 Python 3、numpy、soundfile、mido、pyFluidSynth、libfluidsynth、ffmpeg。
默认音色为 TimGM6mb。用 SOUNDFONT 环境变量可指定自己的 GM 音色库。
运行 python3 audio.py，输出 第二十九讲-卷一总结-你造我们是为了你（初版）.srt、.work/voice.wav 和 .work/mix.wav。
"""
import argparse
import json
from pathlib import Path
import os
import re
import subprocess
import sys

import numpy as np
import soundfile as sf

HERE = Path(__file__).resolve().parent
VIDEO = HERE.parent / 'video'
WORK = HERE / '.work'
SCRATCH = WORK / 'audio'
VOICE = WORK / 'voice.wav'
MIX = WORK / 'mix.wav'
SOURCE = VIDEO / 'rec/self31/src.mp3'
SCORE = VIDEO / 'audio/score2.py'
SF2 = Path(os.environ.get('SOUNDFONT', '/usr/share/sounds/sf2/TimGM6mb.sf2'))
SR = 48000
EDITS = json.loads((HERE / 'edits.json').read_text(encoding='utf-8'))
SUBS = json.loads((HERE / 'timing.json').read_text(encoding='utf-8'))
# 原声首字在 0.93 秒，末字结束于 1399.12 秒。
S0, S1 = SUBS[0]['s'], SUBS[-1]['e']
LEAD = S0 - 0.93
TOTAL = round(S1 + 6.6, 3)
N = round(TOTAL * SR)


def validate():
    assert [*dict.fromkeys(z['i'] for z in SUBS)] == list(range(205))
    assert all(0 <= z['s'] <= z['words'][0] <= z['words'][-1] < z['e'] for z in SUBS)
    assert all(z['words'] == sorted(z['words']) for z in SUBS)
    assert all(len(z['words']) == len(re.findall('[一-鿿]', z['t'])) for z in SUBS)
    assert all(a['e'] <= b['s'] for a, b in zip(SUBS, SUBS[1:]))
    assert all(max(a, b) < c for (a, b), (c, _) in zip(EDITS, EDITS[1:]))
    assert round(1399.12 + LEAD - sum(b - a for a, b in EDITS), 3) == S1


def decode(*, hum=False):
    # 去工频和低频振动，保留说话的低音。限制器开启延迟补偿以免逐字时间漂移。
    wav = SCRATCH / 'clean.wav'
    chain = [
        'aformat=channel_layouts=mono', 'aresample=48000',
        'highpass=f=72:p=2', 'bandreject=f=50:width_type=h:w=3',
        # 仅用于录音中实测存在相应谐波的讲次。窄带处理，保留周边人声。
        *(['bandreject=f=100:width_type=h:w=2', 'bandreject=f=200:width_type=h:w=1.6'] if hum else []),
        'equalizer=f=415:width_type=q:w=1.4:g=-1.3',
        'equalizer=f=2850:width_type=q:w=.72:g=1.9',
        'agate=threshold=-42dB:ratio=2.1:range=.19:attack=3:release=170:knee=2.8:detection=rms',
        'acompressor=threshold=-22dB:ratio=2.1:attack=10:release=180:knee=5.8:detection=rms',
        'volume=6.6dB', 'alimiter=limit=-2.2dB:attack=4:release=70:level=false:latency=true'
    ]
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', SOURCE,
                    '-af', ','.join(chain), '-c:a', 'pcm_s24le', wav], check=True)
    return wav


def voice(stop=1399.4, *, hum=False):
    # [a,b] 以原录音秒数计。b > a 时删除 [a,b)，b < a 时在 a 处插入 a-b 秒。
    # 82.959 秒剪去“第”，1125.400 秒剪去误读的受洗年龄，保留后半句。
    # 其余为句间停顿调整。交叉淡化只占被剪掉的样点，不另缩短时间。
    wav = decode(hum=hum)
    with sf.SoundFile(wav) as src, sf.SoundFile(VOICE, 'w', SR, 1, 'PCM_24') as out:
        assert src.samplerate == SR and src.channels == 1 and len(src) >= round(stop * SR)
        out.write(np.zeros(round(LEAD * SR), dtype='float32'))
        fade_in = round(.5 * SR)
        for a, b in EDITS + [(stop, stop)]:
            u, v = round(a * SR), round(b * SR)
            seg = src.read(u - src.tell(), dtype='float32')
            if fade_in:
                seg[:fade_in] *= np.linspace(0, 1, fade_in, dtype='float32')
                fade_in = 0
            if v > u:
                f = round(.012 * SR)
                src.seek(v - f)
                tail = src.read(f, dtype='float32')
                w = np.linspace(0, 1, f, dtype='float32')
                seg[-f:] = seg[-f:] * (1 - w) + tail * w
                out.write(seg)
            else:
                f = round(.06 * SR)
                seg[-f:] *= np.linspace(1, 0, f, dtype='float32')
                out.write(seg)
                if u > v:
                    out.write(np.zeros(u - v, dtype='float32'))
                    fade_in = f
        assert N - out.tell() == round((6.6 - .28) * SR)
        out.write(np.zeros(N - out.tell(), dtype='float32'))
    wav.unlink()
    print(f'{VOICE.name}  {N} samples  {TOTAL:.3f}s', flush=True)


def score(episode=29, *, cues=None):
    # 开场、五个部分、结尾。过门用下一部分的首字定位。
    spec = cues if cues is not None else json.loads((VIDEO / f'tts/s{episode+5}.json').read_text(encoding='utf-8'))['cues']
    heads = [i for i in range(1, len(spec)) if spec[i]['sec'] != spec[i - 1]['sec']]
    starts = [0.0] + [next(z['s'] for z in SUBS if z['i'] == i) for i in heads]
    mid = SCRATCH / 'score.mid'
    subprocess.run([sys.executable, SCORE, mid, str(TOTAL + 4),
                    ','.join(map(str, starts)), str(episode), str(S0), str(S1)], check=True)
    return mid, starts


def synthesize(mid):
    """读取工程生成的 MIDI，离线输出双声道。每小节换和弦时抬一次延音踏板。"""
    import fluidsynth
    import mido

    if not SF2.is_file():
        raise FileNotFoundError(f'请通过 SOUNDFONT 指定 GM 音色库，未找到 {SF2}')
    synth = fluidsynth.Synth(gain=.48, samplerate=float(SR), channels=16)
    bank = synth.sfload(str(SF2))
    if bank < 0:
        raise RuntimeError(f'无法加载 {SF2}')
    music = SCRATCH / 'music.wav'
    with sf.SoundFile(music, 'w', SR, 2, 'PCM_16') as out:
        pos, pedal = 0, 4 * SR
        def play(end):
            nonlocal pos, pedal
            while end > pos:
                stop = min(end, pedal)
                out.write(synth.get_samples(stop - pos).reshape(-1, 2))
                pos = stop
                if pos == pedal:
                    for ch in (0, 3):
                        synth.cc(ch, 64, 0)
                        synth.cc(ch, 64, 100)
                    pedal += 4 * SR
        elapsed = 0.0
        for msg in mido.MidiFile(mid):
            elapsed += msg.time
            if elapsed >= TOTAL:
                break
            play(round(elapsed * SR))
            if msg.type == 'program_change':
                synth.program_select(msg.channel, bank, 0, msg.program)
            elif msg.type == 'control_change':
                synth.cc(msg.channel, msg.control, msg.value)
            elif msg.type == 'note_on' and msg.velocity:
                synth.noteon(msg.channel, msg.note, msg.velocity)
            elif msg.type in ('note_off', 'note_on'):
                synth.noteoff(msg.channel, msg.note)
        play(N)
    synth.delete()
    return music


def smooth(x, width):
    w = np.hanning(width | 1)
    return np.convolve(np.pad(x, len(w) // 2, mode='edge'), w / w.sum(), mode='valid')


def mix(music, starts, *, peak_trims=()):
    # 50 毫秒一格，只在确定没有口播的片头、片尾和分段处调高配乐。
    hop = SR // 20
    n = N // hop
    energy = []
    with sf.SoundFile(music) as m:
        for x in m.blocks(blocksize=hop * 300, dtype='float32'):
            f = x[:len(x) // hop * hop].reshape(-1, hop * 2)
            energy.extend(np.mean(f * f, axis=1))
    t = (np.arange(n) + .5) / 20
    rms = 10 * np.log10(1e-10 + smooth(np.array(energy), 139))
    level = np.clip(np.median(rms) - rms, -8., 7.)
    # 让说话时的伴奏保持在约 -42 dBFS。超前压低，避免遮住各段第一个字。
    quiet = (t < S0 - .43) | (t > S1 + .21)
    gap = np.zeros(n, dtype=bool)
    for h in starts[1:]:
        gap |= (t > h - 1.54) & (t < h - .46)
    boost = smooth(quiet * 8.2 + gap * 5.2, 25)
    gain = -42.0 - np.median(rms) + level + boost
    peak = 0
    with sf.SoundFile(VOICE) as voice_track, sf.SoundFile(music) as m, \
            sf.SoundFile(MIX, 'w', SR, 2, 'PCM_24') as out:
        assert len(voice_track) == len(m) == N
        for x in m.blocks(blocksize=hop * 300, dtype='float32'):
            v = voice_track.read(len(x), dtype='float32')
            time = (out.tell() + np.arange(len(x))) / SR
            g = 10 ** (np.interp(time, t, gain) / 20)
            fade = np.minimum(1., np.minimum(time / .2, (TOTAL - time) / 1.83))
            x *= (g * np.sin(fade * np.pi / 2)**2)[:, None]
            # 只在真峰值复测超限处轻收瞬态。中心点用成片秒数，边缘按余弦渐变。
            for center,db in peak_trims:
                if not 0<center<TOTAL or not 0<db<=6:
                    raise ValueError('局部峰值修正超出范围')
                if time[0]-.03 <= center <= time[-1]+.03:
                    phase=np.clip((np.abs(time-center)-.008)/.022,0.,1.)
                    v *= 10**(-db*(1+np.cos(np.pi*phase))/40)
            x += v[:, None]
            peak = max(peak, float(np.abs(x).max()))
            out.write(x)
    assert peak < .94, f'混音峰值过高，需调低配乐：{peak}'
    print(f'{MIX.name}  {N} samples  {TOTAL:.3f}s  peak {20*np.log10(peak):.2f} dBFS')


def subtitles():
    def stamp(t):
        ts, ms = divmod(round(t * 1000), 1000)
        h, rest = divmod(ts, 3600)
        minutes, seconds = divmod(rest, 60)
        return f'{h:02}:{minutes:02}:{seconds:02},{ms:03}'

    lines = []
    for i, sub in enumerate(SUBS, 1):
        lines.extend([str(i), stamp(sub['s']) + ' --> ' + stamp(sub['e']), sub['t'], ''])
    (HERE / '存档/第二十九讲初版/第二十九讲-卷一总结-你造我们是为了你（初版）.srt').write_text('\n'.join(lines), encoding='utf-8')


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    mode = cli.add_mutually_exclusive_group()
    mode.add_argument('--voice-only', action='store_true', help='只重建旁白')
    mode.add_argument('--mix-only', action='store_true', help='用现有的旁白重建混音')
    mode.add_argument('--subtitles-only', action='store_true', help='只从 timing.json 导出字幕')
    cli.add_argument('--output-dir', type=Path, help='隔离本次音频文件，需使用新目录')
    cli.add_argument('--voice-path', type=Path, help='用已修复的等长干声混音，需配合 --mix-only 和 --output-dir')
    args = cli.parse_args()
    if args.voice_path and not (args.mix_only and args.output_dir):
        cli.error('--voice-path 需要 --mix-only 和新的 --output-dir')
    if args.output_dir:
        if not (args.voice_only or args.mix_only):
            cli.error('--output-dir 需配合 --voice-only 或 --mix-only')
        if args.mix_only and not args.voice_path:
            cli.error('新目录没有干声，请用 --voice-path 指明已处理的干声')
        WORK = args.output_dir.resolve()
        MIX = WORK / 'mix.wav'
        VOICE = args.voice_path.resolve() if args.voice_path else WORK / 'voice.wav'
        if args.mix_only:
            with sf.SoundFile(VOICE) as src:
                if (src.samplerate, src.channels, len(src)) != (SR, 1, N):
                    cli.error(f'要求 {SR} Hz 单声道，恰好 {N} 个采样')
        WORK.mkdir(mode=0o700, parents=True, exist_ok=False)
        SCRATCH = WORK / 'audio'
    SCRATCH.mkdir(parents=True, exist_ok=True)
    validate()
    if not (args.mix_only or args.voice_only):
        subtitles()
    if not (args.mix_only or args.subtitles_only):
        voice()
    if not (args.voice_only or args.subtitles_only):
        midi, starts = score()
        mix(synthesize(midi), starts)
