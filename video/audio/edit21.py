"""本人录制 · 卷一第十二章（第十七讲）：念错、意思变了的几处，换成本人录音里念对的字（都找到了现成的，没有用合成）；
剪口在停顿、塞音/塞擦音的成阻里，或者擦音开头；接口 10 ms 交叉淡化；切点按每 10 ms 的响度、高频占比、音高（F0）定的。
  0) 通读第五句原文“可耻的光荣”念成了“可耻的荣光”：从“的”的成阻到“贪”前面的停顿，换成逐句念第五句时念对的“的光荣”。
  1) 歌罗西书三章二十三节“无论做什么，都要从心里做”念成了“无论什么时候都要”（意思变了）：
     “什么时候”换成第十一章录音里“现在做什么都”的“做什么”（从“做”的成阻到“都”的成阻，尾巴 20 ms 淡出），后面接原来的停顿和“都要”。
  2) 逐句念第四句原文“况且强迫我的人”念成了“胁迫”：只换“胁”这一个字，换成通读时的“强”（从“且”的元音结束到“迫”的成阻）。
  3) 逐句念第五句原文“何尝想到强迫我读书”念成了“胁迫”：同样只换“胁”，换成通读时的“强”（从“到”的元音结束到“迫”的成阻）。
  4) 马太福音十六章二十六节“赔上自己的生命”念成了“性命”：整个词换成这一讲后面“在你的生命里”的“生命”
     （从“生”的擦音开头到“里”之前，“命”的尾巴 40 ms 淡出），后面接原来的停顿。
另外跟原句不一样、意思没变的（“你对我们每个人的头发数目也是清楚的”“我虽年纪小”“自己会偷懒的错”等），照念的出字幕；
“嗯”这种口头的垫字只删字幕。
用法：python3 audio/edit21.py rec/part21_clean35.wav rec/part21_clean35m.wav → 改过的录音和 out/rec_part21m.json（识别结果跟着改）
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

x, sr = sf.read(sys.argv[1], dtype='float64'); assert x.ndim == 1
S = lambda t: int(round(t * sr))
# (起, 止, 换成的片段, 交叉淡化毫秒, 说明[, 片段结尾淡出毫秒])；片段是 (起, 止, 响度倍数 或 None=按两边一秒的说话对齐)、
# (文件, 响度倍数, 起, 止)（别的录音里的一段）或者 None=删掉
EDITS = [
    (88.745, 89.505, (350.515, 351.255, None), 10, '通读第五句 可耻的荣光 → 光荣（逐句念时的“的光荣”）'),
    (279.807, 280.670, ('rec/part20_clean35.wav', None, 891.058, 891.462), 10, '歌罗西书 无论什么时候都要 → 无论做什么，都要（“做什么”取自第十一章录音）', 20),
    (320.482, 320.700, (75.480, 75.802, None), 10, '逐句念第四句 况且胁迫我的人 → 强迫（通读时的“强”）'),
    (354.563, 354.890, (93.235, 93.690, None), 10, '逐句念第五句 何尝想到胁迫我读书 → 强迫（通读时的“强”）'),
    (402.037, 402.560, (537.155, 537.510, None), 10, '马太福音16:26 赔上自己的性命 → 生命（取自“在你的生命里”）', 40),
]
EDITS.sort(key=lambda e: e[0])
def rms_speech(a):
    """只按说话的那些帧（比最响的帧低 30 dB 以内）算响度，停顿不算"""
    m = int(0.02 * sr); fr = a[:len(a) // m * m].reshape(-1, m); e = 10 * np.log10((fr ** 2).mean(1) + 1e-20)
    return np.sqrt(np.mean(fr[e > e.max() - 30] ** 2) + 1e-20)
out = [x[:S(EDITS[0][0])]]; tmap = [(0.0, EDITS[0][0], 0.0)]; log = []
def append(seg, xf):
    """接到 out 后面：重叠 xf 个样点做交叉淡化（前一段尾巴淡出、这一段开头淡入）"""
    if len(seg) == 0: return
    tail = out[-1]
    if xf > 0 and len(tail) >= xf and len(seg) >= xf:
        w = np.linspace(0, 1, xf); mix = tail[-xf:] * (1 - w) + seg[:xf] * w
        out[-1] = np.r_[tail[:-xf], mix]; out.append(seg[xf:])
    else: out.append(seg)
newlen = lambda: sum(len(o) for o in out)
for k, (a, b, src, xfms, what, *fo) in enumerate(EDITS):
    xf = S(xfms / 1000)
    if src is None:                                              # 删掉 [a, b]：两边直接交叉淡化接上
        piece = np.zeros(0); g = 0.0; s0 = None
    elif isinstance(src[0], str):                                # 别的录音文件里的一段
        y, ysr = sf.read(src[0], dtype='float64'); y = y.mean(1) if y.ndim > 1 else y
        if ysr != sr: y = resample_poly(y, sr, ysr)
        s0, s1 = src[2], src[3]; y = y[S(s0) - xf // 2:S(s1) + xf // 2]
        g = src[1] if src[1] is not None else rms_speech(x[S(a - 1):S(b + 1)]) / rms_speech(y)
        piece = y * g
    else:
        s0, s1, g = src; piece = x[S(s0) - xf // 2:S(s1) + xf // 2].copy()
        if g is None: g = rms_speech(x[S(a - 1):S(b + 1)]) / rms_speech(x[S(s0 - 1):S(s1 + 1)])   # 按前后一秒的说话对齐响度
        piece *= g
    if fo and len(piece):                                        # 片段结尾淡出（句中取来的字放到停顿前面，不能硬断）
        nf = S(fo[0] / 1000); e = len(piece) - xf // 2; piece[e - nf:e] *= np.linspace(1, 0, nf) ** 1.5; piece[e:] = 0
    out[-1] = np.r_[out[-1], x[S(a):S(a) + xf // 2]]              # 交叉淡化跨在切点两边
    t_new0 = (newlen() - xf // 2) / sr
    append(piece, xf)
    t_new1 = (newlen() - xf // 2) / sr if len(piece) else t_new0
    tmap.append((a, b, t_new0, t_new1))
    nxt = EDITS[k + 1][0] if k + 1 < len(EDITS) else len(x) / sr
    append(x[S(b) - xf // 2:S(nxt)], xf)
    tmap.append((b, nxt, t_new1))
    src_txt = '（删掉）' if src is None else (f'{src[0]} {s0:.3f}–{s1:.3f}' if isinstance(src[0], str) else f'{s0:.3f}–{s1:.3f}') + f'（{(s1 - s0) * 1000:.0f} ms）'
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

REC = json.load(open('out/rec_part21.json', encoding='utf-8')); SEG = REC['segments']
def seg_at(t):                                                    # 含 t 的那一段（没有就取最近的）
    return min(range(len(SEG)), key=lambda k: 0 if SEG[k]['start'] - .3 <= t <= SEG[k]['end'] + .3 else min(abs(SEG[k]['start'] - t), abs(SEG[k]['end'] - t)))
EDITED = []
def edit_tokens(i, fn):
    """i 是当初那一版识别结果里的段号，只作说明；重新识别以后分段会变，所以按要改的时刻（fn.t）找段。
    识别结果里那个时刻附近没有要改的字（这一版识别本来就对了，或者认成了别的字）就跳过：识别结果只用来对齐，差一两个字没关系。"""
    i = seg_at(fn.t); s = SEG[i]
    try: toks, tms = fn(list(s['tokens']), list(s['times']))
    except ValueError: print(f'  识别结果里 {fn.t} s 附近没有要改的字，跳过'); return
    s['tokens'], s['times'] = toks, tms; s['text'] = ''.join(toks); EDITED.append(i)
def at(t):
    def deco(f): f.t = t; return f
    return deco
def near(toks, tms, old, t):                                     # 离 t 最近的那个 old（0.6 秒以内；没有就抛 ValueError，edit_tokens 跳过）
    j = min((j for j in range(len(toks)) if toks[j] == old), key=lambda j: abs(tms[j] - t))
    if abs(tms[j] - t) > 0.6: raise ValueError(old)
    return j
def sub(old, new, t):
    @at(t)
    def f(toks, tms): toks[near(toks, tms, old, t)] = new; return toks, tms
    return f
def ins(after, new, t, tn):
    @at(t)
    def f(toks, tms): k = near(toks, tms, after, t); toks.insert(k + 1, new); tms.insert(k + 1, tn); return toks, tms
    return f
def dele(old, t):
    @at(t)
    def f(toks, tms): k = near(toks, tms, old, t); del toks[k], tms[k]; return toks, tms
    return f
def pre(before, new, t, tn):
    @at(t)
    def f(toks, tms): k = near(toks, tms, before, t); toks.insert(k, new); tms.insert(k, tn); return toks, tms
    return f
edit_tokens(31, sub('荣', '光', 88.96)); edit_tokens(31, sub('光', '荣', 89.08))
edit_tokens(85, sub('什', '做', 279.76)); edit_tokens(85, sub('么', '什', 279.94)); edit_tokens(85, sub('时', '么', 280.06)); edit_tokens(85, dele('候', 280.24))
edit_tokens(98, sub('胁', '强', 320.54))
edit_tokens(109, sub('胁', '强', 354.62))
edit_tokens(119, sub('性', '生', 402.11))
for s in SEG:
    s['times'] = [round(M(t), 3) for t in s['times']]; s['start'] = round(M(s['start']), 3); s['end'] = round(M(s['end']), 3)
REC['duration'] = round(len(y) / sr, 3)
json.dump(REC, open('out/rec_part21m.json', 'w', encoding='utf-8'), ensure_ascii=False)
log.append(f'总长 {len(x) / sr:.3f} → {len(y) / sr:.3f} s')
print('\n'.join(log))
for i in sorted(set(EDITED)): print(i, SEG[i]['start'], SEG[i]['text'])
