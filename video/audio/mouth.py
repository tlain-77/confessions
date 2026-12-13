"""去口水音：嘴里的咔哒、咂嘴、黏嘴的“滋”一下（一两毫秒、高频特别突出的尖脉冲，几下连着就是“滋滋”）。
找法和 audio/declick.py 一样（AR 线性预测：说话是可预测的，咔哒是突然冒出来的，残差里特别大），多了一步按前后语境分三类
（“安静”是跟附近的底噪比：前后一秒半里最安静的那些时刻）：
  · 说话中间的爆点（前 25 ms 有声音）：只修 3.5 kHz 以上那一半（LSAR 插值），元音的波形、声门脉冲原样不动；
    还要过“6–16 kHz 比前后 20 ms 高出 8 dB”这一关（元音、辅音没有这么突兀的超高频）。
  · 停顿里的咔哒、咂嘴（前 25 ms 安静，后 30 ms 也安静）：MODE=post（降噪以后）把这一下连同它周围那一小团嘴里的声音
    （安静中冒出来、不超过 40 ms 的一团）换成旁边最安静的一截底噪（两头 1.5 ms 等功率交叉淡化），不留静音的小洞；
    MODE=pre（降噪之前）也只修高频。
  · 爆破音、塞擦音的除阻（前面是成阻的安静，后面 30 ms 里马上接送气、摩擦或元音）：b p d t g k z c zh ch j q 的字头，不动。
    declick.py 不分这一类，会把它们 3.5 kHz 以上的那一点也抹掉，字头就钝了（第十七讲的录音里 612 处里约有 180 处是这种）。
样点数不变，时间轴不动。
用法：[MODE=pre|post] python3 audio/mouth.py 输入.wav 输出.wav [K=16] [报告.txt]
"""
import os, sys
import numpy as np, soundfile as sf
from scipy.linalg import solve_toeplitz
from scipy.signal import lfilter, butter, sosfiltfilt
from scipy.ndimage import median_filter, maximum_filter1d

src, dst = sys.argv[1], sys.argv[2]
K = float(sys.argv[3]) if len(sys.argv) > 3 else 16.0
MODE = os.environ.get('MODE', 'post'); assert MODE in ('pre', 'post')
x, sr = sf.read(src, dtype='float64'); x = x.mean(1) if x.ndim > 1 else x
P, B = 32, 2048
ms = lambda v: int(round(v * sr / 1000))


def ar(seg, p=P):
    seg = seg - seg.mean(); r = np.correlate(seg, seg, 'full')[len(seg) - 1:len(seg) + p] / len(seg)
    r[0] = r[0] * 1.0001 + 1e-15
    return np.r_[1.0, -solve_toeplitz(r[:p], r[1:p + 1])]       # 预测误差滤波器 A(z)


def local(v, blk=256, size=9):                                  # 附近的典型大小（每 blk 点一块的中位数，再取前后几块的中位数）
    nb = len(v) // blk; med = np.array([np.median(v[i * blk:(i + 1) * blk]) for i in range(nb)])
    out = np.repeat(median_filter(med, size=size, mode='nearest'), blk)
    return np.r_[out, np.full(len(v) - len(out), out[-1])]


# 1) 残差和可疑点（同 declick.py）
e = np.zeros_like(x)
for s in range(0, len(x), B):
    a0, a1 = max(0, s - P), min(len(x), s + B)
    seg = x[max(0, s - B // 2):min(len(x), s + B + B // 2)]
    if len(seg) < 4 * P: continue
    e[s:a1] = lfilter(ar(seg), [1.0], x[a0:a1])[s - a0:]
ae = np.abs(e); loc = local(ae)
cand = np.where(ae > K * (loc / 0.6745 + 1e-7))[0]
regions = []
if len(cand):
    st = prev = cand[0]
    for c in cand[1:]:
        if c - prev > ms(1): regions.append((st, prev)); st = c
        prev = c
    regions.append((st, prev))

# 语境用的响度：200 Hz–15 kHz，2 ms 一格，相对于说话的响处（95 百分位）
top = min(15000, 0.45 * sr)
bb = sosfiltfilt(butter(4, [200, top], 'bandpass', fs=sr, output='sos'), x)
H2 = ms(2); lv = 10 * np.log10(np.convolve(bb ** 2, np.ones(H2) / H2, 'same')[::H2] + 1e-14)
lv -= np.percentile(lv, 95)
FB = int(0.75 * sr) // H2                                       # 附近的底噪：前后 0.75 秒里 10 百分位（每 50 格算一次）
_fl = np.array([np.percentile(lv[max(0, i - FB):i + FB], 10) for i in range(0, len(lv), 50)]); floor = np.repeat(_fl, 50)[:len(lv)]
def med(t0, t1):                                                # [t0, t1) 样点之间各格响度的中位数（一两下咔哒拉不动中位数）
    a, b = max(0, t0 // H2), max(1, t1 // H2); return float(np.median(lv[a:b])) if b > a else 0.0

lp = sosfiltfilt(butter(8, 3500, 'lowpass', fs=sr, output='sos'), x)
hf = x - lp
vhf = sosfiltfilt(butter(6, [6000, min(16000, 0.45 * sr)], 'bandpass', fs=sr, output='sos'), x)
h3 = np.abs(sosfiltfilt(butter(4, 3000, 'highpass', fs=sr, output='sos'), x))
env = maximum_filter1d(h3, size=max(3, ms(0.3))); hloc = local(h3)
y_hf = hf.copy(); fills = []
fixed, dipped, plos, skipped, kept = [], [], [], 0, 0
qlen, lim6, ctxw = ms(0.5), ms(6), ms(20)
last_end = -1


def lsar(a, b):
    A = ar(np.r_[y_hf[a - 1024:a], y_hf[b + 1:b + 1025]])
    s0, s1 = a - P, b + P + 1; seg = y_hf[s0:s1].copy(); n = len(seg); m = b - a + 1
    C = np.zeros((n - P, n))
    for i in range(n - P): C[i, i:i + P + 1] = A[::-1]
    unk = np.arange(P, P + m); kn = np.setdiff1d(np.arange(n), unk)
    y_hf[a:b + 1] = np.linalg.lstsq(C[:, unk], -C[:, kn] @ seg[kn], rcond=None)[0]


def fill(y, s0, s1):                                            # [s0, s1) 换成旁边一截跟附近底噪一样响的（前后 60 ms 里找），两头等功率交叉淡化
    L = s1 - s0; f = ms(1.5); best = None
    bg = min(np.mean(y[s0 - ms(12):s0 - ms(2)] ** 2), np.mean(y[s1 + ms(2):s1 + ms(12)] ** 2)) + 1e-14   # 两边较安静的那一边
    for g in range(ms(2), ms(60), ms(1)):
        for c in (s0 - g - L, s1 + g):
            if c - f < 0 or c + L + f > len(y): continue
            cand = y[c - f:c + L + f]; r = np.mean(cand ** 2) + 1e-14
            if np.max(cand ** 2) > 16 * bg: continue                  # 里面不能有别的咔哒
            d = abs(np.log(r / bg))
            if best is None or d < best[0]: best = (d, c)
    if best is None: return False
    c = best[1]; src = y[c - f:c + L + f].copy(); w = np.sin(np.linspace(0, np.pi / 2, f)) ** 2
    seg = y[s0 - f:s1 + f].copy(); g_in = np.r_[w, np.ones(L), w[::-1]]
    y[s0 - f:s1 + f] = seg * np.sqrt(1 - g_in) + src * np.sqrt(g_in)
    return True


H1 = ms(1); hl = 10 * np.log10(np.convolve(h3 ** 2, np.ones(H1) / H1, 'same')[::H1] + 1e-14)   # 3 kHz 以上，1 ms 一格
def edges(a, b):                                                # 咔哒真正的头尾：3 kHz 以上比两边底子高 6 dB 的那一段（往前最多 6 ms、往后最多 10 ms）
    bgf = np.median(np.r_[hl[(a - ms(30)) // H1:(a - ms(3)) // H1], hl[(b + ms(3)) // H1:(b + ms(30)) // H1]])
    i, k = a // H1, b // H1
    while i > (a - ms(6)) // H1 and hl[i - 1] > bgf + 6: i -= 1
    while k < (b + ms(10)) // H1 and hl[k + 1] > bgf + 6: k += 1
    return min(a, i * H1) - ms(0.5), max(b, (k + 1) * H1) + ms(0.5)


for a, b in regions:
    a = a - 8
    if a <= last_end: continue
    j, run = b, 0                                               # 量长度：3 kHz 以上的包络回到附近底子的 3 倍以下
    while j < a + lim6 and j < len(x) - 1:
        run = run + 1 if env[j] < 3.0 * hloc[j] / 0.6745 else 0
        if run >= qlen: break
        j += 1
    b = max(b + 8, j - run + ms(0.3)); m = b - a + 1
    if m > lim6 or a < 4000 or b > len(x) - 4000: skipped += 1; continue
    fl0 = floor[min(len(floor) - 1, a // H2)]
    pre, post = med(a - ms(27), a - ms(2)) - fl0, med(b + ms(2), b + ms(32)) - fl0
    if pre < 8:                                                 # 前面安静：停顿里的一下，或者爆破音的除阻
        nx = lv[(b + ms(2)) // H2:(b + ms(45)) // H2] - fl0      # 后面 45 ms 里有没有连着 6 ms 以上明显的声音（送气、摩擦、元音）
        soon = np.convolve((nx > 12).astype(float), np.ones(3), 'valid').max(initial=0) >= 3
        if post >= 8 or soon:                                   # 后面马上有送气、摩擦或元音：字头（或紧贴着字头），不动
            plos.append((a / sr, m / sr * 1000, pre, post)); continue
        if MODE == 'post':                                      # 停顿里的：连同周围那一小团一起换成底噪
            fl = fl0 + 10; i0, i1 = a // H2, b // H2; lim = ms(40) // H2 + 1
            while i0 > 0 and lv[i0 - 1] > fl and i1 - i0 <= lim: i0 -= 1
            while i1 < len(lv) - 1 and lv[i1 + 1] > fl and i1 - i0 <= lim: i1 += 1
            e0, e1 = edges(a, b)
            if (i1 - i0 + 1) * H2 > ms(40): s0, s1 = e0, e1         # 这一团太长（可能是气声、擦音）：只换这一下
            else: s0, s1 = min(e0, i0 * H2), max(e1, (i1 + 1) * H2)
            fills.append((s0, s1)); last_end = s1
            dipped.append((a / sr, (s1 - s0) / sr * 1000, pre, post)); continue
    ctx = np.r_[vhf[a - ctxw:a], vhf[b + 1:b + 1 + ctxw]]       # 说话中间的（或 MODE=pre 时停顿里的）：只修高频
    rise = 10 * np.log10(np.mean(vhf[a:b + 1] ** 2) / (np.mean(ctx ** 2) + 1e-20) + 1e-20)
    if rise < 8.0: kept += 1; continue
    old = x[a:b + 1].copy(); lsar(a, b); last_end = b
    fixed.append((a / sr, m / sr * 1000, rise, 20 * np.log10(np.abs(old).max() + 1e-9), 20 * np.log10(np.abs(lp[a:b + 1] + y_hf[a:b + 1]).max() + 1e-9)))
y = lp + y_hf
nf = sum(fill(y, s0, s1) for s0, s1 in fills)
sf.write(dst, y.astype(np.float32), sr, subtype='PCM_24')
mins = len(x) / sr / 60
msg = (f'{src} → {dst}: MODE={MODE} K={K:g}，修了 {len(fixed)} 处爆点（只修高频），{len(dipped)} 处停顿里的咔哒/咂嘴换成底噪，'
       f'放过 {len(plos)} 处爆破音字头；每分钟 {(len(fixed) + len(dipped)) / mins:.1f} 处；'
       f'{skipped} 处超过 6 ms 没动，{kept} 处超高频不突出（正常语音）没动')
print(msg)
if len(sys.argv) > 4:
    open(sys.argv[4], 'w', encoding='utf-8').write(
        msg + '\n' + '\n'.join(f'修   {t:9.3f}s  {d:4.1f} ms  超高频高出 {r:4.1f} dB  峰 {p0:6.1f} → {p1:6.1f} dBFS' for t, d, r, p0, p1 in fixed) + '\n'
        + '\n'.join(f'换底噪 {t:9.3f}s  {d:4.1f} ms  前 {p:5.1f} 后 {q:5.1f} dB（比底噪高）' for t, d, p, q in dipped) + '\n'
        + '\n'.join(f'放过 {t:9.3f}s  {d:4.1f} ms  前 {p:5.1f} 后 {q:5.1f} dB（比底噪高；字头）' for t, d, p, q in plos) + '\n')
