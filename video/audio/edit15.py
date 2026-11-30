"""本人录制 · 卷一第七章（上）（第十一讲）：念错、意思变了的几处原文和一处口误，换成同一段录音里念对的那一遍；
剪口都在停顿里（整句、整个分句）或者闭塞音的成阻处（单个字），接口 8–10 ms 交叉淡化；念的是什么都用 Whisper large-v3 复核过。
  1) 通读第五句“谁能向我追寻我的往事”：整句换成逐句时念的“……追述我的往事”。
  2) 逐句第十一句“我也从未看到一人不分良秀而一并芟除的”（莠念成了秀）：整个分句换成通读时念的（念的是 yǒu）。
  3) 逐句第十二句“但哭着要有害的东西”（少了“如”）：整个分句换成通读时念的“但如哭着要有害的东西”。
  4) 逐句第十二句后半“责罚他们不屈从我的意识，这种种行动在当时能视作为好事吗”：换成通读时念的“……我的意志。这种种行动在当时能视为是好事吗”。
  5) 结尾预告“奥古斯丁会讲到神的嫉妒”（口误，讲稿是“婴儿的嫉妒”）：“神”换成通读里“可见，婴儿的纯洁”的“婴儿”（从停顿到“的”之前）。
  6) 结尾预告“我是在罪业中生长的”（讲稿是“生成的”）：“长”换成“不要成就我的意思”里的“成”（从“成”的成阻到“就”的擦音之前；
     先试过“变成小孩子”的“成”，那个“成”念得轻，Whisper 听成了“争”）。
通读那几段停顿里的底噪比后面低十来 dB，所以整句、分句的替换只取说话那一截（开口前 40 ms 到说完后 80 ms，按能量自动找），
两头的停顿还是原处自己的；响度只按说话的那些帧对齐。
另外几处跟原句不一样、意思没变的（“出生一天的婴孩”“应受到斥责”“纯洁之物”“谦逊”“断不能”“审慎”念成 shěn zhèng 等），照念的出字幕。
用法：python3 audio/edit15.py rec/part15_clean35.wav rec/part15_clean35m.wav → 改过的录音和 out/rec_part15m.json（识别结果跟着改）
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
    (*W(95.46, 98.55), (*W(473.64, 476.70), None), 10, '通读 谁能向我追寻我的往事 → 追述（逐句时念的）'),
    (*W(624.13, 630.10), (*W(138.92, 143.81), None), 10, '逐句 一人不分良秀 → 良莠（通读时念的）'),
    (*W(759.94, 762.83), (*W(144.73, 147.27), None), 10, '逐句 但哭着要有害的东西 → 但如哭着要（通读时念的）'),
    (*W(774.36, 781.49), (*W(159.55, 166.47), None), 10, '逐句 不屈从我的意识……视作为好事 → 意志……视为是好事（通读时念的）'),
    (1071.310, 1071.585, (167.800, 168.115, 0.954), 8, '预告 讲到神的嫉妒 → 婴儿的嫉妒（口误）'),
    (1086.685, 1086.915, (853.630, 853.885, 0.823), 8, '预告 罪业中生长的 → 生成的（“不要成就我的意思”的“成”）'),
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
        if g is None: g = rms_speech(x[S(a):S(b)]) / rms_speech(x[S(s0):S(s1)])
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

REC = json.load(open('out/rec_part15.json', encoding='utf-8')); SEG = REC['segments']; ORIG = json.loads(json.dumps(SEG))
def edit_tokens(i, fn):
    s = SEG[i]; toks, tms = fn(list(s['tokens']), list(s['times'])); s['tokens'], s['times'] = toks, tms; s['text'] = ''.join(toks)
def sub(old, new, near):
    def f(toks, tms):
        k = min((j for j in range(len(toks)) if toks[j] == old), key=lambda j: abs(tms[j] - near)); toks[k] = new; return toks, tms
    return f
def ins_after(after, new, near, dt):
    def f(toks, tms):
        k = min((j for j in range(len(toks)) if toks[j] == after), key=lambda j: abs(tms[j] - near)); toks.insert(k + 1, new); tms.insert(k + 1, tms[k] + dt); return toks, tms
    return f
edit_tokens(328, sub('神', '婴', 1071.32)); edit_tokens(328, ins_after('婴', '儿', 1071.32, 0.16))
edit_tokens(331, sub('长', '成', 1086.67))
newpos = {round(s0, 3): t0 for s0, t0 in placed if s0 is not None}
def put(i, srcs, s0, keep=None):
    """第 i 段换成来源段的字（时刻按来源片段在新录音里的位置算）；keep：原来这一段在这个时刻以前的字保留"""
    s0 = round(s0, 3); kt, km = [], []
    if keep is not None:
        for t, tm in zip(ORIG[i]['tokens'], ORIG[i]['times']):
            if tm < keep: kt.append(t); km.append(round(M(tm), 3))
    toks = [c for j in srcs for c in ORIG[j]['tokens']]; tms = [t for j in srcs for t in ORIG[j]['times']]
    SEG[i]['tokens'] = kt + toks; SEG[i]['times'] = km + [round(newpos[s0] + (t - s0), 3) for t in tms]; SEG[i]['text'] = ''.join(SEG[i]['tokens'])
    SEG[i]['start'] = round(M(ORIG[i]['start']), 3) if keep is not None else round(newpos[s0] + (ORIG[srcs[0]]['start'] - s0), 3)
    SEG[i]['end'] = round(newpos[s0] + (ORIG[srcs[-1]]['end'] - s0), 3)
done = set()
for (a, b, (s0, s1, g), xf, what), (i, srcs, keep) in zip(EDITS[:4], [(34, [154], None), (199, [47], None), (236, [49], None), (240, [56], 774.2)]):
    put(i, srcs, s0, keep); done.add(i)
for i, s in enumerate(SEG):
    if i in done: continue
    s['times'] = [round(M(t), 3) for t in s['times']]; s['start'] = round(M(s['start']), 3); s['end'] = round(M(s['end']), 3)
json.dump(REC, open('out/rec_part15m.json', 'w', encoding='utf-8'), ensure_ascii=False)
log.append(f'总长 {len(x) / sr:.3f} → {len(y) / sr:.3f} s')
print('\n'.join(log))
for i in [34, 199, 236, 240, 328, 331]: print(i, SEG[i]['text'])
