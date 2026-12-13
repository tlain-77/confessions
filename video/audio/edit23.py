"""本人录制 · 卷一第十三章下（第十九讲）：念错、意思变了的几处，换成本人录音里念对的（找得到现成的就用现成的）；
录音里没有的两个字（“最”“剖”）用克隆声音合成，只换那一个字（tts/fix23.py）。
剪口在停顿、塞音/塞擦音的成阻里，或者擦音开头；接口 10 ms 交叉淡化；切点按每 10 ms 的响度、高频占比、音高（F0）定的。
  1) 通读第一句“最先受的教育比较好得多”念成了“是先”：只换“是”（从“是”前面的停顿到“先”的擦音开头），换成合成的“最”。
  2) 逐句念第一句，同上。
  3) 通读第三句“我甘愿接受由于我过去流连歧途应受的谴责”念成了“惩罚”：从“惩”的成阻到句末，换成逐句念第三句时的“谴责”。
  4) 通读第五句“凡读过书的人都能正确答复”念成了“但凡读过书的人都能正常的答复”：整句（前后停顿之间）换成逐句念第五句时念对的那一句。
  5) 通读第七句“在我看来是一种讨厌的歌诀”多念了“更像”：删掉（从“更”的成阻到“是”的擦音开头）。
  6) 希伯来书四章十二节“都能刺入、剖开”念成了“抛开”：只换“抛”（从“抛”前面的停顿到“开”的成阻），换成合成的“剖”。
  7) 逐句念第二句“不愿忘掉阅读书写的知识”念成了“读书、阅读的知识”（漏了“书写”）：整句（前后停顿之间）换成通读时的
     “也不愿忘掉读书写字的知识”（意思一样，字幕照念的出）。
  8) 逐句念第七句“一一作二、二二作四”念成了“一一作一”：从“可是”前面的停顿到“作四”说完，换成通读第七句时念对的那一截。
另外跟原句不一样、意思没变的（“士兵”“这些虚构的故事诗”“哪样更妨碍生活”“比……还快”“明辨”“那个事”等），照念的出字幕；
识别错的（人名、“珍秘”“歌诀”“神能”“次序”等）按讲稿出字幕；“他”（其实是一口气）只删字幕。
用法：python3 audio/edit23.py rec/part23_clean35.wav rec/part23_clean35m.wav → 改过的录音和 out/rec_part23m.json（识别结果跟着改）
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
ZUI = ('rec/fix23/zui.wav', 0.035, 0.262)   # TTS 的“最”：从 z 起头前一点，到“先”的 x 起头
POU = ('rec/fix23/pou.wav', 1.495, 1.752)   # TTS 的“剖”：从 p 前的停顿，到“开”的 k 闭塞
# (起, 止, [片段...], 交叉淡化毫秒, 说明)；片段 = (源文件 或 None=录音本身, 源起, 源止, 响度倍数 或 None=按说话对齐[, 结尾淡出毫秒])；[] = 删掉
EDITS = [
    (54.740, 55.060, [(*ZUI, None)], 10, '通读第一句 是先 → 最先（合成的“最”）'),
    (92.335, 92.920, [(None, 387.668, 388.270, None, 30)], 10, '通读第三句 应受的惩罚 → 谴责（逐句念时的）'),
    (120.140, 123.150, [(None, 484.600, 487.120, None, 40)], 10, '通读第五句 但凡……正常的答复 → 凡……正确答复（逐句念时的整句）'),
    (154.275, 154.660, [], 10, '通读第七句 看来更像是 → 看来是（删“更像”）'),
    (191.930, 192.175, [(*ZUI, None)], 10, '逐句第一句 是先 → 最先（合成的“最”）'),
    (250.500, 250.752, [(*POU, None)], 10, '希伯来书4:12 刺入、抛开 → 剖开（合成的“剖”）'),
    (261.500, 264.620, [(None, 63.500, 66.720, None, 30)], 10, '逐句第二句 读书、阅读的知识 → 读书写字的知识（通读时的整句）'),
    (612.700, 615.700, [(None, 150.000, 153.060, None, 40)], 10, '逐句第七句 一一作一 → 一一作二（通读时的“可是当时一一作二、二二作四”）'),
]
EDITS.sort(key=lambda e: e[0])
for (a0, b0, *_), (a1, *_) in zip(EDITS, EDITS[1:]): assert b0 <= a1, (b0, a1)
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
    tmap.append((a, b, t_new0, t_new1))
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

REC = json.load(open('out/rec_part23.json', encoding='utf-8')); SEG = REC['segments']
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
    if getattr(fn, 'take', False): TAKEN.append(i)
TAKEN = []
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
    def f(toks, tms): k = near(toks, tms, old, t); del toks[k], tms[k]; return toks, tms
    return f
def take(j, a, b, s0, s1):
    """整句换成第 j 段（源 s0–s1 贴到 a–b）：字和时刻都用第 j 段的，时刻换算到 a–b 里（M 再映到新录音上，正好落在贴进来的位置）"""
    @at((a + b) / 2)
    def f(toks, tms):
        src = SEG[seg_at((s0 + s1) / 2)]; return list(src['tokens']), [a + (t - s0) * (b - a) / (s1 - s0) for t in src['times']]
    f.take = True
    return f
edit_tokens(15, sub('是', '最', 54.71))
edit_tokens(46, sub('是', '最', 191.81))
edit_tokens(23, sub('惩', '谴', 92.44)); edit_tokens(23, sub('罚', '责', 92.56))
edit_tokens(24, dele('他', 93.87))
edit_tokens(33, take(135, 120.140, 123.150, 484.600, 487.120))
edit_tokens(40, dele('更', 154.26)); edit_tokens(40, dele('像', 154.44))
edit_tokens(63, sub('抛', '剖', 250.60))
edit_tokens(66, take(17, 261.500, 264.620, 63.500, 66.720))
edit_tokens(178, sub('一', '二', 614.35))
for s in SEG:
    s['times'] = [round(M(t), 3) for t in s['times']]; s['start'] = round(M(s['start']), 3); s['end'] = round(M(s['end']), 3)
for i in TAKEN:                                                # 整句换过的：段的起止跟着贴进来的那一截
    s = SEG[i]; s['start'] = min(s['start'], s['times'][0]); s['end'] = max(s['end'], s['times'][-1])
REC['duration'] = round(len(y) / sr, 3)
json.dump(REC, open('out/rec_part23m.json', 'w', encoding='utf-8'), ensure_ascii=False)
log.append(f'总长 {len(x) / sr:.3f} → {len(y) / sr:.3f} s')
print('\n'.join(log))
for i in sorted(set(EDITED)): print(i, SEG[i]['start'], SEG[i]['end'], SEG[i]['text'])
