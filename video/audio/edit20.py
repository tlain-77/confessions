"""本人录制 · 卷一第十一章（第十六讲）：念错、意思变了的几处，换成本人录音里念对的字（这一讲都找到了现成的，没有用合成）；
剪口在停顿、塞音/塞擦音的成阻里，或者擦音开头；接口 10 ms 交叉淡化；念的是什么都用 Whisper large-v3 复核过。
  0) 讲稿“几十年以后，已经当了主教的奥古斯丁”念成了“十年以后”：在“十”前面的停顿里补一个“几”，
     取自这一讲后面“可是接下来几句”的“几”（从“几”的成阻到“句”的成阻；第十二章录音里“几十”的“几”太短，Whisper 听不出来），响度按前后的说话对齐。
  1) 通读第十句原文“因为我的母亲是竭力使你”念成了“洁净使你”：“洁净”换成逐句念第十句时念对的“竭力”
     （两边都是从“竭/洁”的成阻到“使”的擦音开头）。
  2)、3) 讲稿“几十年后当了主教”“几十年后的奥古斯丁”两处都念成了“十几年后”（奥古斯丁小时候生病到写《忏悔录》隔了三十多年）：
     “十几”换成第十二章录音里“背了几十首古诗”的“几十”（从“几”的成阻到“首”的擦音开头），响度按前后的说话对齐。
  4) “下面我……我们会讲到”的重复：删掉第一个“我”和后面的停顿。
  5) 逐句念第十句原文“使我和他一样不信基督”前面有一声“嗯”，又念反成了“使他和我”（意思反了）：从“权力”后面的停顿起，
     整句换成通读时念对的“使我和他一样不信基督”（两头都在停顿里）。
  6) 彼得前书三章一节“若有不信从道理的丈夫”念成了“父亲”：换成逐句念第十句时“使她优于她的丈夫，”里的“丈夫”
     （从“丈”的成阻到逗号的停顿）。
  7) 逐句念第十一句原文“放松犯罪的羁绊”念成了“放纵罪恶的羁绊”：换成通读时念对的“放松犯罪的羁绊”（从“放”的擦音开头到问号的停顿）。
另外跟原句不一样、意思没变的（“许诺给我们的永生”“为我画上十字记号”“濒临死亡”“非常仰望你”“世界上的盐”“由他去吧”
“在神的国”“你手上的作品”等），照念的出字幕；“嗯”这种口头的垫字只删字幕。
用法：python3 audio/edit20.py rec/part20_clean35.wav rec/part20_clean35m.wav → 改过的录音和 out/rec_part20m.json（识别结果跟着改）
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

x, sr = sf.read(sys.argv[1], dtype='float64'); assert x.ndim == 1
S = lambda t: int(round(t * sr))
# (起, 止, 换成的片段, 交叉淡化毫秒, 说明)；片段是 (起, 止, 响度倍数 或 None=按两边一秒的说话对齐)、
# (文件, 响度倍数, 起, 止)（别的录音里的一段）或者 None=删掉
EDITS = [
    (51.645, 51.645, (866.370, 866.520, None), 10, '十年以后 → 几十年以后（补一个“几”，取自“接下来几句”）'),
    (180.270, 180.915, (728.920, 729.375, None), 10, '通读第十句 洁净使你 → 竭力使你（逐句念时的“竭力”）'),
    (268.705, 269.005, ('rec/part21_clean35.wav', None, 234.310, 234.545), 10, '十几年后当了主教 → 几十年后（“几十”取自第十二章录音）'),
    (437.695, 437.955, None, 10, '下面我……我们会讲到：删掉重复的“我”'),
    (723.700, 726.820, (174.950, 177.700, None), 10, '逐句念第十句 嗯……使他和我 → 使我和他一样不信基督（通读时的）'),
    (806.235, 806.860, (738.800, 739.350, None), 10, '彼得前书三章一节 不信从道理的父亲 → 丈夫（取自“使她优于她的丈夫，”）'),
    (848.445, 849.920, (208.495, 210.340, None), 10, '逐句念第十一句 放纵罪恶的羁绊 → 放松犯罪的羁绊（通读时的）'),
    (851.925, 852.305, ('rec/part21_clean35.wav', None, 234.310, 234.545), 10, '十几年后的奥古斯丁 → 几十年后（“几十”取自第十二章录音）'),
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
for k, (a, b, src, xfms, what) in enumerate(EDITS):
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

REC = json.load(open('out/rec_part20.json', encoding='utf-8')); SEG = REC['segments']
def edit_tokens(i, fn):
    s = SEG[i]; toks, tms = fn(list(s['tokens']), list(s['times'])); s['tokens'], s['times'] = toks, tms; s['text'] = ''.join(toks)
near = lambda toks, tms, old, t: min((j for j in range(len(toks)) if toks[j] == old), key=lambda j: abs(tms[j] - t))
def sub(old, new, t):
    def f(toks, tms): toks[near(toks, tms, old, t)] = new; return toks, tms
    return f
def ins(after, new, t, tn):
    def f(toks, tms): k = near(toks, tms, after, t); toks.insert(k + 1, new); tms.insert(k + 1, tn); return toks, tms
    return f
def dele(old, t):
    def f(toks, tms): k = near(toks, tms, old, t); del toks[k], tms[k]; return toks, tms
    return f
def pre(before, new, t, tn):
    def f(toks, tms): k = near(toks, tms, before, t); toks.insert(k, new); tms.insert(k, tn); return toks, tms
    return f
edit_tokens(19, pre('十', '几', 51.67, 51.58))
edit_tokens(60, sub('洁', '竭', 180.42)); edit_tokens(60, sub('净', '力', 180.54))
edit_tokens(86, sub('十', '几', 268.74)); edit_tokens(86, sub('几', '十', 268.92))
edit_tokens(137, dele('我', 437.71))
edit_tokens(223, sub('他', '我', 724.90)); edit_tokens(223, sub('我', '他', 725.44))
edit_tokens(249, sub('父', '丈', 806.33)); edit_tokens(249, sub('亲', '夫', 806.51))
edit_tokens(261, sub('纵', '松', 848.72)); edit_tokens(261, sub('罪', '犯', 849.02)); edit_tokens(261, sub('恶', '罪', 849.14))
edit_tokens(262, sub('十', '几', 851.90)); edit_tokens(262, sub('几', '十', 852.14))
for s in SEG:
    s['times'] = [round(M(t), 3) for t in s['times']]; s['start'] = round(M(s['start']), 3); s['end'] = round(M(s['end']), 3)
REC['duration'] = round(len(y) / sr, 3)
json.dump(REC, open('out/rec_part20m.json', 'w', encoding='utf-8'), ensure_ascii=False)
log.append(f'总长 {len(x) / sr:.3f} → {len(y) / sr:.3f} s')
print('\n'.join(log))
for i in [19, 60, 86, 137, 223, 249, 261, 262]: print(i, SEG[i]['start'], SEG[i]['text'])
