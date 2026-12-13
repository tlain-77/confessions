"""本人录制 · 卷一第十四章（第二十讲）：念错、意思变了的几处，换成本人录音里念对的（找得到现成的就用现成的）；
录音里没有能用的“血”，用克隆声音合成，只换那一个字（tts/fix24.py）。
剪口在停顿、塞音/塞擦音的成阻里，或者擦音开头；接口 10 ms 交叉淡化；切点按每 10 ms 的响度、高频占比、低频占比（鼻音）、音高（F0）定的。
  1) 通读第四句“甜蜜的希腊神话故事”漏了“神话”：在“腊”和“故”之间（“故”的成阻里）插进逐句念第四句时的“神话”
     （从“神”的擦音开头到“的”的成阻）。
  2) 通读第七句“我自己的意志促引我产生概念”念成了“意识”（意思变了）：只换“识”，换成逐句念第七句时的“志”
     （从擦音开头到停顿，结尾淡出）。“是我自己的”“引使我”照念的出字幕。
  3) 逐句念第六句“在乳母们哄逗下”念成了“母乳”（意思变了）：从“母”的鼻音开头到“的”的成阻，换成通读时的“乳母”。
  4) 加拉太书三章二十四节“律法是我们训蒙的师傅”念成了“蒙训”：两个字倒过来——先放这里的“训”（擦音开头到“的”开口前），
     再放这里的“蒙”（从鼻音开头稍后一点到“训”的擦音开头）。
  5) 收尾第三句“律法是训蒙的师傅”，同上（念成了“蒙训”）。
  6) 罗马书三章二十节“所以凡有血气的”念成了“气血”：“血”用合成的（tts/fix24.py 第 4 版，从 x 的擦音开头到元音收尾，
     音量 ×0.88：元音跟前后的“有”“气”一样响、擦音介于本人的 x 和 q 之间），
     “气”还是这里的（从“有”收尾后的成阻开始到元音收尾，结尾 15 ms 淡出）；Whisper 听出来是“凡有血气的”。
  7) 讲荷马时自己加的一句“讲的就是特洛伊战争和战后的故事”，“特洛伊”说成了“伊洛克”（两个识别都听成这样）：
     换成第十九讲录音里本人说的“特洛伊”（rec/part23_clean35.wav，“特洛伊战争比迦太基建城早了好几百年”，从“特”前面的成阻到“伊”收尾），
     接在“是”后面的小停顿和“战”的成阻之间；音量 ×0.80（那里的“特洛伊”在句首、念得重，压到跟前后的“是”“战”一样）。
  8) 第九句讲解“甚至殉道者受的酷刑”念成了“殉道者所说的酷刑”（意思变了，两个识别都听成“所说的”）：
     “说”换成逐句念第九句原文时的“受”（“殉道者所受的酷刑”，从 sh 的擦音开头到“的”的成阻）。
另外跟原句不一样、意思没变的（“对讴歌”“编写的”“真的讨厌”“国外文字”“非常的艰苦”“撒了一层”“不认识”“恐吓”“折磨”
“乳母的”“共同的笑语”“受到强迫责罚”“学说一些话”“比因之被迫”“遵行更有效果”“殉道者”“律法能渗入”“趋向你的身畔”
“吩咐你们的话”“为要我学习”“在神的面前”等），照念的出字幕；识别错的（“荷马”“留心”“辛酸”“有益”“宴安鸩毒”“称义”等）
按讲稿出字幕；“嗯”“啊”“对”这种口头的垫字只删字幕。
用法：python3 audio/edit24.py rec/part24_clean35.wav rec/part24_clean35m.wav → 改过的录音和 out/rec_part24m.json（识别结果跟着改）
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
XUE = ('rec/fix24/xue.wav', 1.004, 1.240)   # TTS 的“血”（第 4 版）：x 的擦音 1.00 起，元音到 1.24 收（后面是它自己“气”的成阻）
# (起, 止, [片段...], 交叉淡化毫秒, 说明)；片段 = (源文件 或 None=录音本身, 源起, 源止, 响度倍数 或 None=按说话对齐[, 结尾淡出毫秒])；[] = 删掉
EDITS = [
    (69.965, 69.965, [(None, 256.222, 256.630, None, 15)], 10, '通读第四句 希腊故事 → 希腊神话故事（插进逐句念时的“神话”）'),
    (103.500, 103.970, [(None, 385.795, 386.175, None, 40)], 10, '通读第七句 意识 → 意志（逐句念时的“志”）'),
    (338.185, 338.530, [(None, 87.135, 87.545, None)], 10, '逐句第六句 母乳 → 乳母（通读时的）'),
    (659.715, 660.205, [(None, 659.955, 660.205, None), (None, 659.740, 659.950, None)], 10, '加拉太书3:24 蒙训 → 训蒙（两个字倒过来）'),
    (692.740, 693.195, [(*XUE, 0.88), (None, 692.752, 693.005, 1.0, 15)], 10, '罗马书3:20 气血 → 血气（合成的“血” + 这里的“气”）'),
    (214.555, 214.925, [('rec/part23_clean35.wav', 466.170, 466.578, 0.80)], 10, '荷马那句 伊洛克战争 → 特洛伊战争（第十九讲录音里的“特洛伊”）'),
    (578.850, 578.978, [(None, 527.865, 528.022, None)], 10, '第九句讲解 殉道者所说的酷刑 → 所受的（逐句念原文时的“受”）'),
    (755.290, 755.765, [(None, 755.540, 755.765, None), (None, 755.290, 755.538, None)], 10, '收尾第三句 蒙训 → 训蒙（两个字倒过来）'),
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

REC = json.load(open('out/rec_part24.json', encoding='utf-8')); SEG = REC['segments']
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
edit_tokens(35, sub('识', '志', 103.52))
edit_tokens(104, sub('母', '乳', 338.26)); edit_tokens(104, sub('乳', '母', 338.44))
edit_tokens(208, sub('蒙', '训', 659.76)); edit_tokens(208, sub('训', '蒙', 659.94))
edit_tokens(219, sub('气', '血', 692.82)); edit_tokens(219, sub('血', '气', 693.00))
edit_tokens(68, sub('伊', '特', 214.56)); edit_tokens(68, sub('克', '伊', 214.86))
edit_tokens(177, sub('说', '受', 578.86))
edit_tokens(237, sub('蒙', '训', 755.31)); edit_tokens(237, sub('训', '蒙', 755.49))
for s in SEG:
    s['times'] = [round(M(t), 3) for t in s['times']]; s['start'] = round(M(s['start']), 3); s['end'] = round(M(s['end']), 3)
# 插进来的“神话”：录音里原来没有这两个字，时刻直接按插进来的位置给（“神”“话”在源里离开头 0.05、0.23 秒）
t_ins = next(n0 for a, n0, n1 in TNEW if a == 69.965)
hit = [j for j in range(len(SEG)) if '腊' in SEG[j]['tokens']]          # “希腊”的“腊”（找不到就按时刻插）
if hit: i = min(hit, key=lambda j: abs(SEG[j]['start'] - t_ins)); s = SEG[i]; k = s['tokens'].index('腊') + 1
else: i = seg_at(t_ins); s = SEG[i]; k = next((j for j, t in enumerate(s['times']) if t > t_ins), len(s['times']))
EDITED.append(i)
s['tokens'][k:k] = ['神', '话']; s['times'][k:k] = [round(t_ins + .05, 3), round(t_ins + .23, 3)]; s['text'] = ''.join(s['tokens'])
REC['duration'] = round(len(y) / sr, 3)
json.dump(REC, open('out/rec_part24m.json', 'w', encoding='utf-8'), ensure_ascii=False)
log.append(f'总长 {len(x) / sr:.3f} → {len(y) / sr:.3f} s')
print('\n'.join(log))
for i in sorted(set(EDITED)): print(i, SEG[i]['start'], SEG[i]['end'], SEG[i]['text'])
