"""本人录制 · 卷一第十章（第十五讲）：念错、意思变了的几处，换成本人录音里念对的字（这一讲都找到了现成的，没有用合成）；
剪口在停顿、塞音/塞擦音的成阻里，或者擦音开头；接口 10 ms 交叉淡化；念的是什么都用 Whisper large-v3 复核过。
  1) 通读第四句原文“喜听虚构的故事”念成了“喜欢虚构的故事”：整个分句换成逐句念第四句时的“喜听虚构的故事”（两头都在停顿里）。
  2) “是受造的意志离开了神”念成了“受造者的意识”（意思变了：罪出自意志）：换成后面念威斯敏斯特信条时“强迫受造者的意志”里的
     “受造者的意志”（从“是”的元音末尾、“受”的擦音开头，到逗号的停顿）。
  3) 雅各书一章十三节“神不能被恶试探”漏了“能”（念成“神不被恶试探”）：“不”换成“别人的软弱不能成为”里的“不能”
     （从“不”的成阻到“被”的成阻；那边从“不”的成阻到“成”的成阻之前）。
  4) 罗马书八章二十八节“叫爱神的人得益处”念成了“叫神爱的人得益处”（意思反了）：这一讲里没有念对的，
     第十二章的录音里念过同一节经文，换成那里的“叫爱神的人得益处”（两头都在逗号的停顿里，响度按前后的说话对齐）。
  5) 原文“尚未向你呼吁”念成了“尚未向你呼召”（“呼召”是神召人，这一段讲的正是两者的分别）：换成前面“第二种，是尚未向你呼吁的人们”里的
     “尚未向你呼吁”（从“尚”的擦音开头到“的”的成阻）。
  6) 收尾“神的意思是救人”念成了“神的意思是能救人”（讲稿这里原来有个错字“能是”，是讲稿的错）：“是能”换成前面“神的意思是救人”里的“是”
     （从“是”的擦音开头到“救”的成阻）。
另外跟原句不一样、意思没变的（“神创造一切”“相互效力”“耶和华神所赐你的地”“相互受荣耀”“按照神的定旨”“爱笑的父母”“嫉妒的老师”等），照念的出字幕。
用法：python3 audio/edit19.py rec/part19_clean35.wav rec/part19_clean35m.wav → 改过的录音和 out/rec_part19m.json（识别结果跟着改）
"""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

x, sr = sf.read(sys.argv[1], dtype='float64'); assert x.ndim == 1
S = lambda t: int(round(t * sr))
# (起, 止, 换成的片段, 交叉淡化毫秒, 说明)；片段是 (起, 止, 响度倍数 或 None=按两边一秒的说话对齐)、
# (文件, 响度倍数, 起, 止)（别的录音里的一段）或者 None=删掉
EDITS = [
    (87.440, 89.040, (605.800, 607.440, None), 10, '通读第四句 喜欢虚构的故事 → 喜听（逐句念第四句时的）'),
    (198.050, 199.260, (333.100, 334.380, None), 10, '受造者的意识 → 意志（取自“强迫受造者的意志”）'),
    (373.600, 373.720, (423.310, 423.615, None), 10, '雅各书一章十三节 神不被恶试探 → 神不能被（“不能”取自“软弱不能成为”）'),
    (579.460, 582.060, ('rec/part21_clean35.wav', None, 529.160, 531.000), 10, '罗马书八章二十八节 叫神爱的人 → 叫爱神的人（第十二章录音里念的）'),
    (961.100, 962.330, (904.200, 905.360, None), 10, '尚未向你呼召 → 呼吁（取自“第二种，是尚未向你呼吁的人们”）'),
    (992.830, 993.220, (284.885, 285.040, None), 10, '收尾 神的意思是能救人 → 是救人（“是”取自前面的“神的意思是救人”）'),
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

REC = json.load(open('out/rec_part19.json', encoding='utf-8')); SEG = REC['segments']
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
edit_tokens(32, sub('欢', '听', 87.67))
edit_tokens(65, sub('识', '志', 198.90))
edit_tokens(123, ins('不', '能', 373.52, 373.62))
edit_tokens(175, sub('神', '爱', 579.99)); edit_tokens(175, sub('爱', '神', 580.23))
edit_tokens(281, sub('召', '吁', 962.15))
edit_tokens(294, dele('能', 993.02))
for s in SEG:
    s['times'] = [round(M(t), 3) for t in s['times']]; s['start'] = round(M(s['start']), 3); s['end'] = round(M(s['end']), 3)
REC['duration'] = round(len(y) / sr, 3)
json.dump(REC, open('out/rec_part19m.json', 'w', encoding='utf-8'), ensure_ascii=False)
log.append(f'总长 {len(x) / sr:.3f} → {len(y) / sr:.3f} s')
print('\n'.join(log))
for i in [32, 65, 123, 175, 281, 294]: print(i, SEG[i]['start'], SEG[i]['text'])
