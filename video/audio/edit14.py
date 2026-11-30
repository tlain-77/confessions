"""本人录制 · 卷一第六章（下）（第十讲）：通读时念错、意思变了的几句原文，换成逐句讲解时念对的那一遍（同一句、同一种念法）；
“久暂”两遍都念成了“永暂”，用克隆声音合成的“得到了久”换掉（tts/fix17.py）。剪口都在停顿里或者闭塞音的成阻处，接口 4–10 ms 交叉淡化；
念的是什么都用 Whisper large-v3 复核过。
  1) 通读第二十八句“唯以我记忆不所及……从妇女的验证中”：整句换成逐句时念的“我以我记忆所不及……从妇女的证实中……前尘影事”。
  2) 通读第三十三句“因为最高的存在既是最高的生命”：换成逐句时念的“……亦即是最高的生命”。
  3) 通读第三十四句“有你，从不会有过去的今天”：换成逐句时念的“在你，从不会有过去的今天”。
  4) 通读第三十四句“因为一切都在你的掌握之中……”：换成逐句时念的“因为这一切都在你的掌持之中，除非你把持它们，便没有今古”。
  5) 通读第三十五句“你的年岁终无尽时……”：换成逐句时念的“你的年岁终无穷尽，你的年岁永远是现在”。
  6)、7) 通读和逐句的“得到了永暂的尺度”：从“得”的成阻到“暂”的成阻，换成合成的“得到了久”。
逐句时念的那几段，停顿里的底噪比通读高（降噪在后面几段压得没那么狠），所以从逐句取的片段都只取说话那一截（开口前 40 ms 到说完后 80 ms），
两头的停顿还是通读自己的；响度只按说话的那些帧对齐。
另外几处跟原句不一样、意思没变的（“能来自哪儿”“源泉”“二合一”等，两遍都这样念），照念的出字幕。
用法：python3 audio/edit14.py rec/part14_clean35.wav rec/part14_clean35m.wav → 改过的录音和 out/rec_part14m.json（识别结果跟着改）
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

x, sr = sf.read(sys.argv[1], dtype='float64'); assert x.ndim == 1
S = lambda t: int(round(t * sr))
# (起, 止, 换成的片段, 交叉淡化毫秒, 说明)；片段是 (起, 止, 响度倍数 或 None=按两边的响度对齐) 或者 (文件, 响度倍数)
EDITS = [
    (80.250, 96.110, (217.805, 232.835, None), 10, '通读第二十八句 唯以我记忆不所及/验证 → 逐句时念的'),
    (127.240, 131.900, (482.585, 486.715, None), 10, '通读 因为最高的存在既是最高的生命 → 亦即是'),
    (135.520, 139.200, (582.085, 585.205, None), 10, '通读 有你从不会有过去的今天 → 在你'),
    (143.790, 151.690, (589.830, 595.900, None), 10, '通读 因为一切都在你的掌握之中…… → 这一切都在你的掌持之中……'),
    (152.460, 158.820, (710.585, 715.245, None), 10, '通读 你的年岁终无尽时 → 终无穷尽'),
    (168.030, 168.905, ('rec/fix17/jiuzan_piece.wav', None), 4, '通读 得到了永暂 → 久暂（合成）'),
    (723.970, 724.920, ('rec/fix17/jiuzan_piece.wav', None), 4, '逐句 得到了永暂 → 久暂（合成）'),
    # 讲解里的口误（讲稿是“祂不是走到明天才去想办法的”，录音里两遍识别都是“走到今天”）：只换“今”这一个字，
    # 用前一句“你担心的明天”里本人念的“明”（从“的”的元音过渡到 m 开始，到“天”的送气之前）；后面的“天”还是原来的
    (864.845, 865.048, (860.505, 860.748, None), 8, '讲解 走到今天 → 走到明天（口误）'),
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

REC = json.load(open('out/rec_part14.json', encoding='utf-8')); SEG = REC['segments']; ORIG = json.loads(json.dumps(SEG))
def edit_tokens(i, fn):
    s = SEG[i]; toks, tms = fn(list(s['tokens']), list(s['times'])); s['tokens'], s['times'] = toks, tms; s['text'] = ''.join(toks)
def sub(old, new, near):
    def f(toks, tms):
        k = min((j for j in range(len(toks)) if toks[j] == old), key=lambda j: abs(tms[j] - near)); toks[k] = new; return toks, tms
    return f
edit_tokens(58, sub('永', '久', 168.82))
edit_tokens(259, sub('永', '久', 724.81))
edit_tokens(309, sub('今', '明', 864.89))
# 整句换掉的：识别结果换成来源那一段的字，时刻按来源片段在新录音里的位置算；被一起换掉的段清空
whole = {29: ([76, 77], 217.805), 45: ([174], 482.585), 46: ([175], 482.585), 48: ([213], 582.085), 52: ([216], 589.830), 55: ([257], 710.585)}
for i in [30, 31, 49, 53, 54, 56]: SEG[i]['tokens'], SEG[i]['times'], SEG[i]['text'] = [], [], ''
newpos = {s0: t0 for s0, t0 in placed if s0 is not None}
for i, (srcs, s0) in whole.items():
    toks = [c for j in srcs for c in ORIG[j]['tokens']]; tms = [t for j in srcs for t in ORIG[j]['times']]
    SEG[i]['tokens'] = toks; SEG[i]['times'] = [round(newpos[s0] + (t - s0), 3) for t in tms]; SEG[i]['text'] = ''.join(toks)
    SEG[i]['start'] = round(newpos[s0] + (ORIG[srcs[0]]['start'] - s0), 3); SEG[i]['end'] = round(newpos[s0] + (ORIG[srcs[-1]]['end'] - s0), 3)
for i, s in enumerate(SEG):
    if i in whole: continue
    s['times'] = [round(M(t), 3) for t in s['times']]; s['start'] = round(M(s['start']), 3); s['end'] = round(M(s['end']), 3)
json.dump(REC, open('out/rec_part14m.json', 'w', encoding='utf-8'), ensure_ascii=False)
log.append(f'总长 {len(x) / sr:.3f} → {len(y) / sr:.3f} s')
print('\n'.join(log))
for i in [29, 45, 46, 48, 52, 55, 58, 259]: print(i, SEG[i]['text'])
