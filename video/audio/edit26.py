"""本人录制 · 卷一第十六章上（第二十二讲）：念错、意思变了的两处，换成本人录音里念对的（都找得到现成的，没有用合成的声音）。
剪口在停顿、塞音/塞擦音的成阻里，或者擦音开头；接口 10 ms 交叉淡化；切点按每 10 ms 的响度、高频占比、低频占比（鼻音）、音高（F0）定的。
两个识别（SenseVoice、Whisper）都听成这样，才算念错。
  1) 通读第三句原文“犯了真正的奸淫时有所借口”念成了“犯下真正的奸淫时所有的借口”（句子不通了）：
     “所有的”换成逐句念第三句时念对的“有所”（停顿里起，到“借”的成阻）。
  2) “诗篇讲到偶像，说：造他的要和他一样”念成了“诗篇里讲到神说”（像是在说神，意思变了）：
     “神”换成同一段录音里加尔文那句话的“偶像”（“造”和“偶”之间有一个清楚的低谷；“像”后面接“的”的成阻，结尾淡出 30 ms）。
另外跟原句、讲稿不一样、意思没变的（“谁能抵御你”“驱策雷电”“出生于同一泥潭”“七十多年前”“不要随众”“美善纯全”
“日光之下无新事”“这世上你们有苦难”“我们不是在你那里读了”“这样行事的人”“创造偶像的工厂”“奴隶交易”“前一半做完了”等），
照念的出字幕；识别错的按讲稿出字幕；“嗯”这种口头的垫字只删字幕。
用法：python3 audio/edit26.py rec/part26_clean35.wav rec/part26_clean35m.wav → 改过的录音和 out/rec_part26m.json（识别结果跟着改）
"""
import json, sys
import numpy as np, soundfile as sf

x, sr = sf.read(sys.argv[1], dtype='float64'); assert x.ndim == 1
S = lambda t: int(round(t * sr))
EXT = {}
def ext(path):
    if path not in EXT:
        y, ysr = sf.read(path, dtype='float64'); assert ysr == sr and y.ndim == 1; EXT[path] = y
    return EXT[path]
# (起, 止, [片段...], 交叉淡化毫秒, 说明)；片段 = (源文件 或 None=录音本身, 源起, 源止, 响度倍数 或 None=按说话对齐[, 结尾淡出毫秒])；[] = 删掉
EDITS = [
    (90.300, 90.780, [(None, 676.620, 676.995, None)], 10, '通读第三句 犯下真正的奸淫时所有的借口 → 时有所借口（逐句念时的“有所”：停顿里起，到“借”的成阻）'),
    (1035.808, 1036.200, [(None, 880.870, 881.180, None, 30)], 10, '诗篇115:8 诗篇里讲到神说 → 讲到偶像说（加尔文那句的“偶像”：“造”“偶”之间的低谷起，到“的”的成阻，淡出 30 ms）'),
]
EDITS.sort(key=lambda e: e[0])
for (a0, b0, *_), (a1, *_) in zip(EDITS, EDITS[1:]): assert b0 <= a1, (b0, a1)
def rms_speech(a):
    """只按说话的那些帧（比最响的帧低 30 dB 以内）算响度，停顿不算"""
    m = int(0.02 * sr); fr = a[:len(a) // m * m].reshape(-1, m); e = 10 * np.log10((fr ** 2).mean(1) + 1e-20)
    return np.sqrt(np.mean(fr[e > e.max() - 30] ** 2) + 1e-20)
out = [x[:S(EDITS[0][0])]]; tmap = [(0.0, EDITS[0][0], 0.0)]; log = []; TNEW = []
def append(seg, xf):
    """接到 out 后面：重叠 xf 个样点做交叉淡化（前一段尾巴淡出、这一段开头淡入）"""
    if len(seg) == 0: return
    tail = out[-1]
    if xf > 0 and len(tail) >= xf and len(seg) >= xf:
        w = np.linspace(0, 1, xf); mix = tail[-xf:] * (1 - w) + seg[:xf] * w
        out[-1] = np.r_[tail[:-xf], mix]; out.append(seg[xf:])
    else: out.append(seg)
newlen = lambda: sum(len(o) for o in out)
for k, (a, b, pieces, xfms, what) in enumerate(EDITS):
    xf = S(xfms / 1000)
    out[-1] = np.r_[out[-1], x[S(a):S(a) + xf // 2]]              # 交叉淡化跨在切点两边
    t_new0 = (newlen() - xf // 2) / sr
    desc = []
    for src, s0, s1, g, *fo in pieces:
        y = x if src is None else ext(src)
        piece = y[max(0, S(s0) - xf // 2):S(s1) + xf // 2].copy()
        if g is None:                                             # 按前后一秒的说话对齐响度（合成的按整句）
            g = rms_speech(x[S(a - 1):S(b + 1)]) / (rms_speech(x[S(s0 - 1):S(s1 + 1)]) if src is None else rms_speech(y))
        piece *= g
        if fo:                                                    # 片段结尾淡出（后面接停顿或成阻，不能硬断）
            nf = S(fo[0] / 1000); e = len(piece) - xf // 2; piece[e - nf:e] *= np.linspace(1, 0, nf) ** 1.5; piece[e:] = 0
        append(piece, xf); desc.append(f'{src or "录音"} {s0:.3f}–{s1:.3f}（{(s1 - s0) * 1000:.0f} ms，×{g:.2f}）')
    t_new1 = (newlen() - xf // 2) / sr if pieces else t_new0
    tmap.append((a, b, t_new0, t_new1)); TNEW.append((a, t_new0, t_new1))
    nxt = EDITS[k + 1][0] if k + 1 < len(EDITS) else len(x) / sr
    append(x[S(b) - xf // 2:S(nxt)], xf)
    tmap.append((b, nxt, t_new1))
    log.append(f'{what}：{a:.3f}–{b:.3f}（{(b - a) * 1000:.0f} ms）换成 ' + (' + '.join(desc) if desc else '（删掉）'))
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

REC = json.load(open('out/rec_part26.json', encoding='utf-8')); SEG = REC['segments']
def seg_at(t):                                                    # 含 t 的那一段（没有就取最近的）
    return min(range(len(SEG)), key=lambda k: max(0.0, SEG[k]['start'] - t, t - SEG[k]['end']))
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
def dele(old, t):
    @at(t)
    def f(toks, tms): j = near(toks, tms, old, t); del toks[j]; del tms[j]; return toks, tms
    return f
def subs(old, news, t):
    @at(t)
    def f(toks, tms):
        j = near(toks, tms, old, t); toks[j:j + 1] = list(news); tms[j:j + 1] = [tms[j] + k * 0.12 for k in range(len(news))]; return toks, tms
    return f
edit_tokens(27, sub('所', '有', 90.40)); edit_tokens(27, sub('有', '所', 90.52)); edit_tokens(27, dele('的', 90.70))
edit_tokens(371, subs('神', '偶像', 1035.88))
for s in SEG:
    s['times'] = [round(M(t), 3) for t in s['times']]; s['start'] = round(M(s['start']), 3); s['end'] = round(M(s['end']), 3)
REC['duration'] = round(len(y) / sr, 3)
json.dump(REC, open('out/rec_part26m.json', 'w', encoding='utf-8'), ensure_ascii=False)
log.append(f'总长 {len(x) / sr:.3f} → {len(y) / sr:.3f} s')
print('\n'.join(log))
for i in sorted(set(EDITED)): print(i, SEG[i]['start'], SEG[i]['end'], SEG[i]['text'])
