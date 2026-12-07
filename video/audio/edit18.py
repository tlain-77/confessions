"""本人录制 · 卷一第九章（第十四讲）：念错、意思变了的几处，换成同一段录音里念对的字（没有现成的才用克隆声音合成）；
剪口在塞音/塞擦音的成阻、停顿里，或者在两个相同元音之间；接口 10 ms 交叉淡化；念的是什么都用 Whisper large-v3 复核过。
  1) 通读第十二句“抱着宏伟的毅力”念成了“意志”：“意”跟“毅”同音不动，“志”换成紧接着下一句“惊怖战栗”里的“栗”
     （同是四声、前面也是四声；从“意”的元音末尾到句末的停顿，“栗”从“战”的鼻音收尾处到它说完）。
  2) 逐句第一句“多少欺骗”念成了“多少欺诈”：换成通读时念的“欺骗”。
  3) 创世记三章十七节“地必为你的缘故受咒诅”念成了“地必受你的缘故”：“受”换成逐句念第八句时“每逢你为了我的好”里的“为”
     （从“必”的元音 i 到“你”的鼻音开头；“为”前面也是元音 i，从“你”的 i 末尾取到“了”的边音开头）。
  4) 以弗所书六章四节“警戒养育他们”念成了“警戒教育他们”：录音里没有“养”，用克隆声音合成整句，
     只取“养育”这一截（tts/fix18.py：从合成里“戒”后面的小停顿到“他”的成阻），换掉录音里“教”的成阻到“他”的成阻。
  5) 逐句第八句“没有听从我的时，大人们”漏了“时”：“我的”后面换成通读时念的“的时”。
  6) 逐句第十二句“是否有人”念成了“是否有你”：整个分句换成通读时念的“是否有人怀着如此伟大的精神”。
  7) 逐句第十二句又一次“宏伟的意志”：同 1)，“栗”取逐句时紧接着念的“惊怖战栗”。
  8) “大人的目的……不对……是”说了一半重来：删掉重来前那一截（947.74–952.04，两头都在停顿里）。
另外跟原句不一样、意思没变的（“我是非常怕打”“喜欢游戏”“同样从事游戏者的惩罚”“我的父母嘲笑孩子”等），照念的出字幕。
用法：python3 audio/edit18.py rec/part18_clean35.wav rec/part18_clean35m.wav → 改过的录音和 out/rec_part18m.json（识别结果跟着改）
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

x, sr = sf.read(sys.argv[1], dtype='float64'); assert x.ndim == 1
S = lambda t: int(round(t * sr))
# (起, 止, 换成的片段, 交叉淡化毫秒, 说明)；片段是 (起, 止, 响度倍数 或 None=按两边一秒的说话对齐)、(文件, 响度倍数) 或者 None=删掉
EDITS = [
    (167.370, 167.860, (171.040, 171.300, None), 10, '通读第十二句 宏伟的意志 → 毅力（“栗”取自下一句“战栗”）'),
    (267.195, 267.800, (50.465, 51.075, None), 10, '逐句第一句 多少欺诈 → 欺骗（通读时念的）'),
    (474.810, 475.060, (672.585, 672.815, None), 10, '创世记三章十七节 地必受你的缘故 → 地必为你（“为”取自“你为了我的好”）'),
    (496.140, 496.485, ('rec/fix18/yangyu_piece.wav', 1.0), 10, '以弗所书六章四节 警戒教育他们 → 养育（克隆声音合成）'),
    (674.525, 674.760, (135.385, 135.860, None), 10, '逐句第八句 没有听从我的 → 我的时（通读时念的）'),
    (767.410, 770.820, (148.930, 152.210, None), 10, '逐句第十二句 是否有你 → 是否有人（通读时念的整个分句）'),
    (785.275, 785.880, (788.425, 788.780, None), 10, '逐句第十二句 宏伟的意志 → 毅力（“栗”取自紧接着的“战栗”）'),
    (947.740, 952.040, None, 10, '“大人的目的……不对……是”说了一半重来：删掉'),
]
EDITS.sort(key=lambda e: e[0])
rms = lambda a: np.sqrt(np.mean(a ** 2) + 1e-20)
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
    elif isinstance(src[0], str):                                # 外部文件（已经切好、采样率可能不同）
        y, ysr = sf.read(src[0], dtype='float64'); y = y.mean(1) if y.ndim > 1 else y
        if ysr != sr: y = resample_poly(y, sr, ysr)
        g = src[1] if src[1] is not None else rms_speech(x[S(a - 1):S(b + 1)]) / rms_speech(y)
        piece = np.r_[np.zeros(xf // 2), y * g, np.zeros(xf // 2)]; s0 = s1 = None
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
    src_txt = '（删掉）' if src is None else (src[0] if s0 is None else f'{s0:.3f}–{s1:.3f}（{(s1 - s0) * 1000:.0f} ms）')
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

REC = json.load(open('out/rec_part18.json', encoding='utf-8')); SEG = REC['segments']
def edit_tokens(i, fn):
    s = SEG[i]; toks, tms = fn(list(s['tokens']), list(s['times'])); s['tokens'], s['times'] = toks, tms; s['text'] = ''.join(toks)
def sub(old, new, near):
    def f(toks, tms):
        k = min((j for j in range(len(toks)) if toks[j] == old), key=lambda j: abs(tms[j] - near)); toks[k] = new; return toks, tms
    return f
def ins(after, new, near, t):
    def f(toks, tms):
        k = min((j for j in range(len(toks)) if toks[j] == after), key=lambda j: abs(tms[j] - near)); toks.insert(k + 1, new); tms.insert(k + 1, t); return toks, tms
    return f
edit_tokens(52, sub('意', '毅', 167.21)); edit_tokens(52, sub('志', '力', 167.33))
edit_tokens(75, sub('诈', '骗', 267.43))
edit_tokens(140, sub('D', '地', 474.18)); edit_tokens(140, sub('受', '为', 474.84))
edit_tokens(149, sub('教', '养', 496.19))
edit_tokens(210, ins('的', '时', 674.53, 674.70))
edit_tokens(245, sub('你', '人', 768.32))
edit_tokens(249, sub('意', '毅', 785.16)); edit_tokens(249, sub('志', '力', 785.28))
for i in (302, 303, 304, 305):                                   # 删掉的那一截：字也去掉（免得跟后面重说的“大人的目的不对，是”对混）
    SEG[i]['tokens'], SEG[i]['times'], SEG[i]['text'] = [], [], ''
for s in SEG:
    s['times'] = [round(M(t), 3) for t in s['times']]; s['start'] = round(M(s['start']), 3); s['end'] = round(M(s['end']), 3)
REC['duration'] = round(len(y) / sr, 3)
json.dump(REC, open('out/rec_part18m.json', 'w', encoding='utf-8'), ensure_ascii=False)
log.append(f'总长 {len(x) / sr:.3f} → {len(y) / sr:.3f} s')
print('\n'.join(log))
for i in [52, 75, 140, 149, 210, 245, 249, 306]: print(i, SEG[i]['text'])
