"""本人录制 · 卷一第七章（下）（第十二讲）：念错、意思变了的几处，换成同一段录音里念对的字；
剪口都在闭塞音的成阻处、擦音或者停顿里，接口 8–10 ms 交叉淡化；念的是什么都用 Whisper large-v3 复核过。
  1) 通读第十六句“母亲和母乳自称”（乳母念成了母乳）：“和母乳”换成逐句时念的“和乳母”（从“和”的 h 到“自”的成阻处）。
  2) 逐句讲解“那个时代，一个母乳有时候要喂两个孩子”：“母乳”换成逐句第十六句里的“乳母”（从 r 的开头到“自”的成阻处）。
  3) 讲该隐时加的一句“该隐把他的哥哥亚伯杀死了”（亚伯是弟弟）：“哥哥”换成“不让弟弟吃饭”里的“弟弟”。
  4) 通读第二十一句“化育万类的至善者”（至美者念成了至善者）：“至善者”换成逐句时念的“至美者”（从“至”的成阻处到句末的停顿）。
另外几处跟原句不一样、意思没变的（“体验过”“嫉妒”“这是无罪吗”“这一切中”“这个年代”“孕育万类”“称颂你至高者的名”等），照念的出字幕。
用法：python3 audio/edit16.py rec/part16_clean35.wav rec/part16_clean35m.wav → 改过的录音和 out/rec_part16m.json（识别结果跟着改）
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

x, sr = sf.read(sys.argv[1], dtype='float64'); assert x.ndim == 1
S = lambda t: int(round(t * sr))
# (起, 止, 换成的片段, 交叉淡化毫秒, 说明)；片段是 (起, 止, 响度倍数 或 None=按两边的响度对齐) 或者 (文件, 响度倍数)
# 说话的那一截：在 [a, b]（两头都在停顿里）中间按能量找开口和说完的地方，往外放 40 ms / 80 ms
def speech(a, b):
    m = int(0.01 * sr); w = int(0.02 * sr); lo, hi = S(a - 0.3), S(b + 0.3)
    seg = x[lo:hi]; e = np.array([10 * np.log10(np.mean(seg[i:i + w] ** 2) + 1e-20) for i in range(0, len(seg) - w, m)])
    thr = np.percentile(e, 10) + 14; t = lambda k: (lo + k * m + w / 2) / sr
    ks = [k for k in range(len(e)) if a <= t(k) <= b and e[k] >= thr]
    return round(max(a, t(ks[0]) - 0.04), 3), round(min(b, t(ks[-1]) + 0.08), 3)
# (起, 止, 换成的片段, 交叉淡化毫秒, 说明)；片段是 (起, 止, 响度倍数 或 None=按两边的响度对齐)；整句/分句的起止先用 speech() 收到说话那一截
# 单个字的响度按前后一两秒的说话对齐（只按被换掉的那个字对齐的话，“生长”的“长”是低沉的三声，会把“成”压得太轻）
W = lambda a, b: speech(a, b)
EDITS = [
    (83.240, 83.900, (309.330, 310.080, None), 8, '通读 母亲和母乳自称 → 和乳母（逐句第十六句念的）'),
    (152.740, 153.480, (633.790, 634.500, None), 8, '通读 化育万类的至善者 → 至美者（逐句第二十一句念的）'),
    (229.780, 230.260, (309.660, 310.090, None), 8, '讲解 一个母乳有时候 → 乳母（逐句第十六句念的）'),
    (277.970, 278.420, (438.700, 438.955, None), 8, '讲解 该隐把他的哥哥亚伯 → 弟弟（“不让弟弟吃饭”）'),
]
rms = lambda a: np.sqrt(np.mean(a ** 2) + 1e-20)
def rms_speech(a):
    """只按说话的那些帧（比最响的帧低 30 dB 以内）算响度，停顿不算"""
    m = int(0.02 * sr); fr = a[:len(a) // m * m].reshape(-1, m); e = 10 * np.log10((fr ** 2).mean(1) + 1e-20)
    return np.sqrt(np.mean(fr[e > e.max() - 30] ** 2) + 1e-20)
out = [x[:S(EDITS[0][0])]]; tmap = [(0.0, EDITS[0][0], 0.0)]; log = []; placed = []
def append(seg, xf):
    """接到 out 后面：重叠 xf 个样点做交叉淡化（前一段尾巴淡出、这一段开头淡入）"""
    tail = out[-1]
    if xf > 0 and len(tail) >= xf and len(seg) >= xf:
        w = np.linspace(0, 1, xf); mix = tail[-xf:] * (1 - w) + seg[:xf] * w
        out[-1] = np.r_[tail[:-xf], mix]; out.append(seg[xf:])
    else: out.append(seg)
newlen = lambda: sum(len(o) for o in out)
for k, (a, b, src, xfms, what) in enumerate(EDITS):
    xf = S(xfms / 1000)
    if isinstance(src[0], str):                                  # 外部文件（已经切好、采样率可能不同）
        y, ysr = sf.read(src[0], dtype='float64'); y = y.mean(1) if y.ndim > 1 else y
        if ysr != sr: y = resample_poly(y, sr, ysr)
        g = src[1] if src[1] is not None else rms_speech(x[S(a):S(b)]) / rms_speech(y)
        piece = np.r_[np.zeros(xf // 2), y * g, np.zeros(xf // 2)]; s0 = s1 = None
    else:
        s0, s1, g = src; piece = x[S(s0) - xf // 2:S(s1) + xf // 2].copy()
        if g is None: g = rms_speech(x[S(a - 1):S(b + 1)]) / rms_speech(x[S(s0 - 1):S(s1 + 1)])   # 按前后一秒的说话对齐响度
        piece *= g
    out[-1] = np.r_[out[-1], x[S(a):S(a) + xf // 2]]              # 交叉淡化跨在切点两边
    t_new0 = (newlen() - xf // 2) / sr
    append(piece, xf)
    t_new1 = (newlen() - xf // 2) / sr
    tmap.append((a, b, t_new0, t_new1)); placed.append((s0, t_new0))
    nxt = EDITS[k + 1][0] if k + 1 < len(EDITS) else len(x) / sr
    append(x[S(b) - xf // 2:S(nxt)], xf)
    tmap.append((b, nxt, t_new1))
    src_txt = src[0] if s0 is None else f'{s0:.3f}–{s1:.3f}（{(s1 - s0) * 1000:.0f} ms）'
    log.append(f'{what}：{a:.3f}–{b:.3f}（{(b - a) * 1000:.0f} ms）换成 {src_txt}，响度 ×{g:.2f}')
y = np.concatenate(out)
sf.write(sys.argv[2], y.astype(np.float32), sr, subtype='PCM_24')

def M(t):
    for e in tmap:
        if len(e) == 3:
            a, b, n0 = e
            if a <= t < b: return n0 + (t - a)
        else:
            a, b, n0, n1 = e
            if a <= t < b: return n0 + (t - a) / (b - a) * (n1 - n0)
    return tmap[-1][2] + (t - tmap[-1][0])

REC = json.load(open('out/rec_part16.json', encoding='utf-8')); SEG = REC['segments']
def edit_tokens(i, fn):
    s = SEG[i]; toks, tms = fn(list(s['tokens']), list(s['times'])); s['tokens'], s['times'] = toks, tms; s['text'] = ''.join(toks)
def sub(old, new, near):
    def f(toks, tms):
        k = min((j for j in range(len(toks)) if toks[j] == old), key=lambda j: abs(tms[j] - near)); toks[k] = new; return toks, tms
    return f
edit_tokens(22, sub('母', '乳', 83.49)); edit_tokens(22, sub('乳', '母', 83.67))
edit_tokens(39, sub('善', '美', 153.06))
edit_tokens(58, sub('母', '乳', 229.86)); edit_tokens(58, sub('乳', '母', 230.10))
edit_tokens(75, sub('哥', '弟', 278.02)); edit_tokens(75, sub('哥', '弟', 278.20))
for s in SEG:
    s['times'] = [round(M(t), 3) for t in s['times']]; s['start'] = round(M(s['start']), 3); s['end'] = round(M(s['end']), 3)
json.dump(REC, open('out/rec_part16m.json', 'w', encoding='utf-8'), ensure_ascii=False)
log.append(f'总长 {len(x) / sr:.3f} → {len(y) / sr:.3f} s')
print('\n'.join(log))
for i in [22, 39, 58, 75]: print(i, SEG[i]['text'])
