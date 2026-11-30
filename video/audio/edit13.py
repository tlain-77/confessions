"""本人录制 · 卷一第六章（中）（第九讲）：念原文、经文时念错、意思变了的地方，换成同一份录音里念对的声音（或者克隆声音）。
剪口都在停顿里（或者闭塞音的成阻处），接口做 6–10 ms 交叉淡化；每一处念的是什么，都用 Whisper large-v3 复核过。
  1) 通读“曾是某一人”念成了“或是某一个人”：整句换成讲第二十三句时念的“曾是某一个人”（前后都是停顿）。
  2) 撒母耳记上 16:7“人是看外貌”念成了“人是看外表”：从“看”的成阻起换成克隆声音合成的“看外貌”（tts/fix16.py，
     样本是紧接着念的诗篇 139:4），“人是”还是本人的声音。
  3) 念第二十一句原文时“已经消逝的我”念成了“已经迷失的我”：“已经”后面正好顿了一下，从这一顿起到“的”的成阻，
     换成通读时念的“消逝”（从“消”的擦音起头，到“逝”的元音结束），“的我”还是原来的。
  4) 念第二十三句原文时“在这个时期以前我是怎样”念成了“在这个时期，以前的我是怎样的”（意思变了）：
     整句换成通读时念的“在这时期以前，我是怎样？”（前后都是停顿）。
另外几处念原文、经文时跟原句不一样、意思没变的（“感官”“一切”“造入腹中”“诸山未曾出生……造就”等），照念的出字幕。
用法：python3 audio/edit13.py rec/part13_clean35.wav rec/part13_clean35m.wav → 改过的录音和 out/rec_part13m.json（识别结果跟着改）
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

x, sr = sf.read(sys.argv[1], dtype='float64'); assert x.ndim == 1
S = lambda t: int(round(t * sr))
# (起, 止, 换成的片段, 交叉淡化毫秒, 说明)；片段是 (起, 止, 响度倍数 或 None=按两边的响度对齐) 或者 (文件, 响度倍数)
EDITS = [
    (216.600, 218.120, (948.540, 950.050, None), 10, '或是某一个人 → 曾是某一个人（通读）'),
    (411.140, 411.950, ('rec/fix16/waimao_piece.wav', 1.0), 6, '人是看外表 → 人是看外貌（合成）'),
    (809.760, 810.355, (193.080, 193.805, None), 8, '已经迷失的我 → 已经消逝的我（第二十一句；只换“迷失”，“的我”不动）'),
    (940.530, 944.850, (209.300, 212.750, None), 10, '在这个时期，以前的我是怎样的 → 在这时期以前，我是怎样（第二十三句）'),
]
rms = lambda a: np.sqrt(np.mean(a ** 2) + 1e-20)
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
        piece = np.r_[np.zeros(xf // 2), y * src[1], np.zeros(xf // 2)]; s0 = s1 = None; g = src[1]
    else:
        s0, s1, g = src; piece = x[S(s0) - xf // 2:S(s1) + xf // 2].copy()
        if g is None: g = rms(x[S(a):S(b)]) / rms(x[S(s0):S(s1)])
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

REC = json.load(open('out/rec_part13.json', encoding='utf-8')); SEG = REC['segments']; ORIG = json.loads(json.dumps(SEG))
def edit_tokens(i, fn):
    s = SEG[i]; toks, tms = fn(list(s['tokens']), list(s['times'])); s['tokens'], s['times'] = toks, tms; s['text'] = ''.join(toks)
def sub(old, new, near):
    def f(toks, tms):
        k = min((j for j in range(len(toks)) if toks[j] == old), key=lambda j: abs(tms[j] - near)); toks[k] = new; return toks, tms
    return f
edit_tokens(77, sub('或', '曾', 216.70))
edit_tokens(152, sub('表', '貌', 411.54))
edit_tokens(300, sub('迷', '消', 809.90)); edit_tokens(300, sub('失', '逝', 810.08))
# 整句换掉的：识别结果换成来源那一段的字，时刻按来源片段在新录音里的位置算
whole = {351: ([74], 209.300)}
newpos = {s0: t0 for s0, t0 in placed if s0 is not None}
for i, (srcs, s0) in whole.items():
    toks = [c for j in srcs for c in ORIG[j]['tokens']]; tms = [t for j in srcs for t in ORIG[j]['times']]
    SEG[i]['tokens'] = toks; SEG[i]['times'] = [round(newpos[s0] + (t - s0), 3) for t in tms]; SEG[i]['text'] = ''.join(toks)
    SEG[i]['start'] = round(newpos[s0] + (ORIG[srcs[0]]['start'] - s0), 3); SEG[i]['end'] = round(newpos[s0] + (ORIG[srcs[-1]]['end'] - s0), 3)
for i, s in enumerate(SEG):
    if i in whole: continue
    s['times'] = [round(M(t), 3) for t in s['times']]; s['start'] = round(M(s['start']), 3); s['end'] = round(M(s['end']), 3)
json.dump(REC, open('out/rec_part13m.json', 'w', encoding='utf-8'), ensure_ascii=False)
log.append(f'总长 {len(x) / sr:.3f} → {len(y) / sr:.3f} s')
print('\n'.join(log))
for i in [77, 152, 300, 351]: print(i, SEG[i]['text'])
