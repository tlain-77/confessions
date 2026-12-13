"""本人录制 · 卷一第十三章上（第十八讲）：念错、意思变了的几处，换成本人录音里念对的字（都找到了现成的，没有用合成）；
剪口在停顿、塞音/塞擦音的成阻里，或者擦音开头；接口 10 ms 交叉淡化；切点按每 10 ms 的响度、高频占比、音高（F0）定的。
  1–4) 诗篇七十八篇三十九节“他们不过是血气”，四处都念成了“气血”（通读第三句、逐句念第三句、讲解里引诗篇、“血气就是……”）：
     录音里没有念对的“血气”，就把两个字倒过来：“血”用第四处（句首“气血就是”里的“血”，后面接“就”的成阻，是句中的“血”，
     不带句末的气泡音），“气”用每一处自己的“气”（结尾 30–40 ms 淡出）。
  5) 通读第四句原文“不知哪一个埃涅阿斯”念成了“不如哪一个”：从“不”的成阻到“个”的成阻，换成逐句念第四句时的“不知哪一”。
  6) 通读第十句原文“却去追逐着受造物中最不堪的东西”念成了“追逐那受造者最不堪的”：从“追”的成阻到“最”的成阻，
     换成逐句念第十句时的“追逐着受造物中”。
  7) 约翰福音八章十二节“我是世界的光”念成了“世界上的光”：删掉“上”（从“上”的擦音开头到“的”开口）。
  8) 逐句念第七句原文“我背弃你而趋向邪途”念成了“趋向邪恶”：从“邪”的擦音开头到句末，换成通读时的“邪途”。
  9) 逐句念第八句原文“是为了使我以不随波逐浪为可耻”念成了“使我不以随波逐浪”（意思反了）：
     从“是”前面的停顿到句末，换成通读第八句时念对的“是为了使我以不随波逐浪为可耻”。
 10) 逐句念第四句“比了逼我背诵一个不知哪一个”，多念了一个“一个”：删掉（从“诵”的鼻音结束到“不”的成阻）。
 11) 雅各书四章九节“将喜笑变作悲哀”念成了“变为哀伤”：从“为”和“哀”之间的停顿到“伤”说完，换成前一句“愁苦、悲哀、哭泣”里的“悲哀”
     （“变为”照念的出字幕）。
 12) 讲解里再引第十句“因为不能阅读使我伤心的书本”念成了“文本”：从“伤”的擦音开头到句末，换成通读时的“伤心的书本”。
 13) 诗篇一篇一节“不站罪人的道路”念成了“恶人”：只换“恶”，换成“这是随着罪”里的“罪”（从“罪”的成阻到元音收尾，尾巴 15 ms 淡出）。
另外跟原句不一样、意思没变的（“即使在今天”“写出我想要的文字”“灵魂的食粮”“只知道哭狄多”“我已发了财”“喜悦耶和华的律法”
“活水的源泉”“更为正经”等），照念的出字幕；“嗯”这种口头的垫字只删字幕。
用法：python3 audio/edit22.py rec/part22_clean35.wav rec/part22_clean35m.wav → 改过的录音和 out/rec_part22m.json（识别结果跟着改）
"""
import json, sys
import numpy as np, soundfile as sf

x, sr = sf.read(sys.argv[1], dtype='float64'); assert x.ndim == 1
S = lambda t: int(round(t * sr))
XUE = (395.785, 396.050, None, 15)                 # 句中的“血”（第四处“气血就是”），结尾 15 ms 淡出
# (起, 止, [片段...], 交叉淡化毫秒, 说明)；片段 = (源起, 源止, 响度倍数 或 None=按两边一秒的说话对齐[, 结尾淡出毫秒])；[] = 删掉
EDITS = [
    (132.605, 133.200, [XUE, (132.605, 132.905, 1.0, 40)], 10, '诗篇78:39 通读 我是气血 → 血气'),
    (368.115, 368.700, [XUE, (368.115, 368.405, 1.0, 40)], 10, '诗篇78:39 逐句 我是气血 → 血气'),
    (391.680, 392.260, [XUE, (391.680, 391.955, 1.0, 40)], 10, '诗篇78:39 讲解引经 不过是气血 → 血气'),
    (395.525, 396.155, [XUE, (395.525, 395.785, 1.0, 30)], 10, '讲解 气血就是 → 血气就是'),
    (151.585, 152.445, [(426.610, 427.255, None)], 10, '通读第四句 不如哪一 → 不知哪一（逐句念时的）'),
    (222.650, 224.415, [(813.045, 814.885, None)], 10, '通读第十句 追逐那受造者 → 追逐着受造物中（逐句念时的）'),
    (607.365, 607.525, [], 10, '约翰福音8:12 世界上的光 → 世界的光（删“上”）'),
    (639.645, 640.300, [(194.935, 195.600, None)], 10, '逐句第七句 趋向邪恶 → 邪途（通读时的）'),
    (669.300, 674.000, [(208.170, 212.600, None)], 10, '逐句第八句 使我不以随波逐浪 → 以不（整句换成通读时的）'),
    (426.230, 426.570, [], 10, '逐句第四句 背诵一个不知 → 背诵不知（删多念的“一个”）'),
    (780.820, 781.430, [(777.755, 778.280, None)], 10, '雅各书4:9 变为哀伤 → 变为悲哀（前一句里的“悲哀”）'),
    (868.525, 869.450, [(234.715, 235.750, None)], 10, '讲解引第十句 伤心的文本 → 书本（通读时的“伤心的书本”）'),
    (747.440, 747.630, [(380.925, 381.130, None, 15)], 10, '诗篇1:1 不站恶人的道路 → 罪人（“随着罪”的“罪”）'),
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
    for s0, s1, g, *fo in pieces:
        piece = x[S(s0) - xf // 2:S(s1) + xf // 2].copy()
        if g is None: g = rms_speech(x[S(a - 1):S(b + 1)]) / rms_speech(x[S(s0 - 1):S(s1 + 1)])   # 按前后一秒的说话对齐响度
        piece *= g
        if fo:                                                    # 片段结尾淡出（后面接停顿或成阻，不能硬断）
            nf = S(fo[0] / 1000); e = len(piece) - xf // 2; piece[e - nf:e] *= np.linspace(1, 0, nf) ** 1.5; piece[e:] = 0
        append(piece, xf); desc.append(f'{s0:.3f}–{s1:.3f}（{(s1 - s0) * 1000:.0f} ms，×{g:.2f}）')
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

REC = json.load(open('out/rec_part22.json', encoding='utf-8')); SEG = REC['segments']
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
for i, tq, tx in [(33, 132.71, 132.89), (96, 368.20, 368.38), (103, 391.76, 391.94), (105, 395.57, 395.75)]:
    edit_tokens(i, sub('气', '血', tq)); edit_tokens(i, sub('血', '气', tx))
edit_tokens(36, sub('如', '知', 151.82))
edit_tokens(56, sub('那', '着', 223.16)); edit_tokens(56, sub('者', '物', 224.12)); edit_tokens(56, ins('物', '中', 224.12, 224.30))
edit_tokens(169, dele('上', 607.38))
edit_tokens(179, sub('恶', '途', 639.94))
edit_tokens(187, sub('神', '声', 668.94)); edit_tokens(187, sub('不', '以', 671.28)); edit_tokens(187, sub('以', '不', 671.46))
edit_tokens(113, dele('一', 426.25)); edit_tokens(113, dele('个', 426.37))
edit_tokens(225, sub('哀', '悲', 780.94)); edit_tokens(225, sub('伤', '哀', 781.06))
edit_tokens(256, sub('文', '书', 869.06))
edit_tokens(212, sub('恶', '罪', 747.50))
for s in SEG:
    s['times'] = [round(M(t), 3) for t in s['times']]; s['start'] = round(M(s['start']), 3); s['end'] = round(M(s['end']), 3)
REC['duration'] = round(len(y) / sr, 3)
json.dump(REC, open('out/rec_part22m.json', 'w', encoding='utf-8'), ensure_ascii=False)
log.append(f'总长 {len(x) / sr:.3f} → {len(y) / sr:.3f} s')
print('\n'.join(log))
for i in sorted(set(EDITED)): print(i, SEG[i]['start'], SEG[i]['text'])
