"""人声美化（样点数不变，时间轴不动）：去齿音 + 均衡 + 统一响度。
量过第十七讲降噪后的录音（说话帧的长时平均频谱，跟标准长时语音频谱 LTASS 比）：
  · 4–8 kHz 比一般说话亮将近 10 dB，几乎全是“s/x/sh/c/q”这些齿音撑起来的（去掉齿音的峰以后就跟标准差不多）——听着刺、扎耳朵；
  · 200–630 Hz 比 1 kHz 多出 2–4 dB——发闷、发箱（话筒离嘴近、房间小）；
  · 1.2 kHz、2 kHz 两处各凹下去 2–3 dB——字不够往前、不够清楚。
所以：
  1) 去齿音：短时频谱（1024 点、256 点一跳），4.5–11 kHz 这一段的能量超过门限（说话帧里这一段响度的 80 百分位），
     而且这一帧确实是齿音（高频跟 300–3500 Hz 的元音段差不多响）时，只把 3 kHz 以上压下去（3 kHz→4 kHz 渐入），
     1:3，最多 −6 dB；压下去几乎立刻（一帧 5 ms），回来用 40 ms。元音的高频、说话的其他部分不动。
  2) 均衡（零相位，跟去齿音在同一遍短时频谱里乘上去）：350 Hz 附近 −2.5 dB（宽 1.2 个倍频程，去闷、去箱），
     2 kHz 附近 +2 dB（宽 1.2 个倍频程，字更清楚、更往前）。
  3) 响度：统一到 −17 LUFS（跟 voice.py 一样），真峰值限 −1.5 dBFS。
用法：python3 audio/beautify.py 输入.wav 输出.wav
"""
import sys, subprocess, re, os, tempfile
import numpy as np, soundfile as sf
from scipy.signal import stft, istft

src, dst = sys.argv[1], sys.argv[2]
x, sr = sf.read(src, dtype='float64'); x = x.mean(1) if x.ndim > 1 else x
N, H = 1024, 256
f, _, X = stft(x, sr, window='hann', nperseg=N, noverlap=N - H)
P = np.abs(X) ** 2

# 1) 去齿音
S = 10 * np.log10(P[(f >= 4500) & (f < 11000)].sum(0) + 1e-14)
V = 10 * np.log10(P[(f >= 300) & (f < 3500)].sum(0) + 1e-14)
speech = V > np.percentile(V, 40)
RATIO, MAXCUT, PCT = 3.0, 6.0, 80
thr = np.percentile(S[speech], PCT)
w = np.clip((S - V + 12) / 8, 0, 1)                              # 高频跟元音段差不多响（相差 4 dB 以内）才算齿音，差 12 dB 以上不算
g = -np.minimum(MAXCUT, np.maximum(0, S - thr) * (1 - 1 / RATIO)) * w
de = np.empty_like(g); c = 0.0
for i, v in enumerate(g):
    c = v if v < c else c + (v - c) * 0.12; de[i] = c                 # 回来：每帧走 12%（约 40 ms）
ramp = np.clip((f - 3000) / 1000, 0, 1)

# 2) 均衡：对数频率上的高斯形钟形（FWHM = 宽度）
lf = np.log2(np.maximum(f, 1.0))
def bell(f0, gain, bw): return gain * np.exp(-0.5 * ((lf - np.log2(f0)) / (bw / 2.355)) ** 2)
eq = bell(350, -2.5, 1.2) + bell(2000, 2.0, 1.2)

G = 10 ** ((eq[:, None] + de[None, :] * ramp[:, None]) / 20)
_, y = istft(X * G, sr, window='hann', nperseg=N, noverlap=N - H); y = y[:len(x)]

# 3) 响度
def lufs(path, af=None):
    cmd = ['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', (af + ',' if af else '') + 'ebur128=peak=true', '-f', 'null', '-']
    out = subprocess.run(cmd, capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', out)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', out)[-1])
tmp = tempfile.NamedTemporaryFile(suffix='.wav', delete=False, dir=os.path.dirname(os.path.abspath(dst))).name
sf.write(tmp, y.astype(np.float32), sr, subtype='FLOAT')
i0, _ = lufs(src); i1, _ = lufs(tmp)
subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', tmp, '-af',
                f'volume={-17.0 - i1:.2f}dB,alimiter=limit=-1.5dB:attack=4:release=60:level=false', '-ar', str(sr), '-ac', '1', '-c:a', 'pcm_s24le', dst], check=True)
os.remove(tmp)
i2, pk2 = lufs(dst)
print(f'{src} → {dst}: 齿音门限 {thr:.1f} dB，{100 * np.mean(de < -1):.1f}% 的帧压了 1 dB 以上（压的时候平均 {de[de < -1].mean() if (de < -1).any() else 0:.1f} dB）；'
      f'均衡 350 Hz −2.5 dB、2 kHz +2 dB；响度 {i0:.1f} → {i2:.1f} LUFS，峰值 {pk2:.1f} dBFS')
