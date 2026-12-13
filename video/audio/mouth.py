"""去口水音：嘴里的咔哒、咂嘴、黏嘴的“滋”一下（一两毫秒、高频特别突出的尖脉冲，几下连着就是“滋滋”）。
找法和 audio/declick.py 一样（AR 线性预测：说话是可预测的，咔哒是突然冒出来的，残差里特别大），多了一步按前后语境分三类：
  · 爆破音、塞擦音的除阻：紧挨着前面的 10 ms 是停顿（跟附近的底噪差不多）或者成阻的“凹”（比再往前那个字低 6 dB 以上），
    后面 60 ms 里马上起来连着 8 ms 以上的声音（元音、送气、摩擦）——b p d t g k z c zh ch j q 的字头，不动。
    declick.py 不分这一类，会把它们 3.5 kHz 以上的那一点也抹掉，字头就钝了；降噪以后停顿极安静，连读里的短成阻比底噪高得多，
    所以“成阻”要跟前面那个字比，不能只跟底噪比（第十七讲里这样的字头有一两百处）。
    降噪以后（MODE=post）停顿里的还要更严一点：起来的声音得连着 24 ms 以上（元音、送气、摩擦），或者 150 ms 里接上元音——
    开口前常有一下咂嘴，后面跟着的只是另一下嘴里的杂音或者吸气，不是字头（第十八讲 938.4 s 那一下有 −10 dBFS）。
  · 停顿里的咔哒、咂嘴（前面安静、后面也没马上起来）：MODE=post（降噪以后）把这一下连同它周围那一小团嘴里的声音
    （安静中冒出来、不超过 40 ms 的一团）换成旁边一截一样响的底噪（两头 1.5 ms 等功率交叉淡化），不留静音的小洞；
    MODE=pre（降噪之前）只修高频。
  · 说话中间的爆点（前面有声音、不是成阻）：只修 3.5 kHz 以上那一半（LSAR 插值），元音的波形、声门脉冲原样不动；
    还要过“6–16 kHz 比前后 20 ms 高出 8 dB”这一关（元音、辅音没有这么突兀的超高频）。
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
# 分类用的平滑响度：10 ms 窗（盖住一个音高周期——2 ms 一格时元音里每个声门脉冲之间都会掉下去，“连着起来了”就判断不出来），2 ms 一跳
lvs = 10 * np.log10(np.convolve(bb ** 2, np.ones(ms(10)) / ms(10), 'same')[::H2] + 1e-14)[:len(lv)]; lvs -= np.percentile(lvs, 95)
# 底噪：整段里停顿的响度（5 百分位，不算数字静音）；底噪变了（比如开了空调）就用前后 5 秒里的 5 百分位，但最多比整段的高 6 dB
# ——连续说话的地方，附近几秒里最安静的也还是说话声，不能当底噪
G = float(np.percentile(lvs[lvs > -100], 5)); FB = int(5 * sr) // H2
_fl = np.array([np.percentile(lvs[max(0, i - FB):i + FB][lvs[max(0, i - FB):i + FB] > -100], 5) if (lvs[max(0, i - FB):i + FB] > -100).any() else G
                for i in range(0, len(lvs), 250)])
floor = np.minimum(np.repeat(_fl, 250)[:len(lvs)], G + 6)

lo_v = sosfiltfilt(butter(4, [70, 1000], 'bandpass', fs=sr, output='sos'), x)   # 看有没有元音（声带振动）用
def voiced_soon(b, fl0, within=150, need=3):                    # b 之后 within ms 里有没有连着 need×10 ms 的浊音（30 ms 一帧、10 ms 一跳，基频 80–400 Hz 的周期性 > 0.6）
    L, l0, l1, r = ms(30), ms(2.5), ms(12.5), 0
    for k in range(within // 10 + 1):
        a0 = b + ms(10 * k); f = lo_v[a0:a0 + L + l1]
        if len(f) < L + l1: return False
        ok = lvs[min(len(lvs) - 1, (a0 + L // 2) // H2)] > fl0 + 6
        if ok:
            u = f[:L] - f[:L].mean(); e0 = np.dot(u, u) + 1e-20
            ok = max(np.dot(u, v) / np.sqrt(e0 * (np.dot(v, v) + 1e-20)) for v in (f[t:t + L] - f[t:t + L].mean() for t in range(l0, l1, 4))) > 0.6
        r = r + 1 if ok else 0
        if r >= need: return True
    return False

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
    pre10 = float(np.median(lvs[max(0, (a - ms(14)) // H2):max(1, (a - ms(4)) // H2)]))   # 紧挨着前面的 10 ms（平滑窗不碰到这一下）
    k0, k1 = max(0, (a - ms(150)) // H2), max(1, (a - ms(15)) // H2)
    prev = float(np.percentile(lvs[k0:k1], 90))                 # 再往前（150–15 ms 之前）那个字的响处
    quiet = pre10 - fl0 < 8                                     # 前面跟附近的底噪差不多：停顿里
    closure = pre10 <= prev - 6                                 # 前面比上一个字低 6 dB 以上：成阻的“凹”（后面还得马上起来才算字头）
    nx = lvs[(b + ms(6)) // H2:(b + ms(60)) // H2]              # 后面 60 ms 里有没有连着 8 ms 以上起来的声音（元音、送气、摩擦）
    up = np.convolve((nx > max(pre10 + 10, fl0 + 12)).astype(float), np.ones(4), 'valid').max(initial=0) >= 4
    if up and quiet and MODE == 'post':                         # 停顿里的（降噪以后）还要再看一眼：真正的字头后面是元音、送气或摩擦，起来的声音
        ab = lvs[(b + ms(6)) // H2:(b + ms(90)) // H2] > max(pre10 + 10, fl0 + 12)   # 60 ms 里开始、连着 24 ms 以上，或者 150 ms 里接上元音；
        r, run = 0, 0                                           # 后面只跟着另一下嘴里的杂音（十来毫秒）、吸气的，是咂嘴
        for i, v in enumerate(ab):
            r = r + 1 if v else 0
            if v and i - r + 1 < ms(54) // H2: run = max(run, r)
        up = run >= ms(24) // H2 or voiced_soon(b, fl0)
    if (quiet or closure) and up:                               # 除阻（前面是停顿或成阻，后面马上起来）：字头，不动
        plos.append((a / sr, m / sr * 1000, pre10 - fl0, prev - pre10)); continue
    if quiet and MODE == 'post':                                # 停顿里的：连同周围那一小团一起换成底噪
        fl = fl0 + 10; i0, i1 = a // H2, b // H2; lim = ms(40) // H2 + 1
        while i0 > 0 and lv[i0 - 1] > fl and i1 - i0 <= lim: i0 -= 1
        while i1 < len(lv) - 1 and lv[i1 + 1] > fl and i1 - i0 <= lim: i1 += 1
        e0, e1 = edges(a, b)
        if (i1 - i0 + 1) * H2 > ms(40): s0, s1 = e0, e1             # 这一团太长（可能是气声、擦音）：只换这一下
        else: s0, s1 = min(e0, i0 * H2), max(e1, (i1 + 1) * H2)
        fills.append((s0, s1)); last_end = s1
        dipped.append((a / sr, (s1 - s0) / sr * 1000, pre10 - fl0, float(np.median(nx)) - fl0 if len(nx) else 0.0)); continue
    ctx = np.r_[vhf[a - ctxw:a], vhf[b + 1:b + 1 + ctxw]]       # 说话中间的（或 MODE=pre 时停顿里的）：只修高频
    rise = 10 * np.log10(np.mean(vhf[a:b + 1] ** 2) / (np.mean(ctx ** 2) + 1e-20) + 1e-20)
    if rise < 8.0: kept += 1; continue
    old = x[a:b + 1].copy(); lsar(a, b); last_end = b
    fixed.append((a / sr, m / sr * 1000, rise, 20 * np.log10(np.abs(old).max() + 1e-9), 20 * np.log10(np.abs(lp[a:b + 1] + y_hf[a:b + 1]).max() + 1e-9)))
y = lp + y_hf
# 修过的地方限在录音本身的频带里：MP3 原始录音 16 kHz 以上是空的，插值偶尔会在那里冒出一点原来没有的高频
_s = x[len(x) // 2 - min(len(x) // 2, 30 * sr):len(x) // 2 + min(len(x) // 2, 30 * sr)]   # 中间一分钟
_P = np.abs(np.fft.rfft(_s * np.hanning(len(_s)))) ** 2; _f = np.fft.rfftfreq(len(_s), 1 / sr)
_e = np.arange(0, sr / 2 - 250, 250); _d = np.array([10 * np.log10(_P[(_f >= e) & (_f < e + 250)].mean() + 1e-30) for e in _e])
top_band = _e[_d > np.median(_d[(_e >= 6000) & (_e < 12000)]) - 30].max() + 250     # 频谱密度比 6–12 kHz 低不到 30 dB 的最高处
if top_band < 0.45 * sr:
    yl = sosfiltfilt(butter(10, top_band, 'lowpass', fs=sr, output='sos'), y)
    for t, d, *_ in fixed:
        a0 = int(round(t * sr)) - ms(1); b0 = a0 + int(round(d * sr / 1000)) + ms(2); f = ms(0.5); w = np.linspace(0, 1, f)
        seg = yl[a0:b0].copy(); seg[:f] = y[a0:a0 + f] * (1 - w) + seg[:f] * w; seg[-f:] = seg[-f:] * (1 - w) + y[b0 - f:b0] * w; y[a0:b0] = seg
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
        + '\n'.join(f'放过 {t:9.3f}s  {d:4.1f} ms  前面比底噪高 {p:5.1f} dB、比上一个字低 {q:5.1f} dB（字头）' for t, d, p, q in plos) + '\n')
