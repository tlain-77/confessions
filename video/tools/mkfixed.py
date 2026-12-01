"""校对稿：把识别结果一段一段对到讲稿上，生成 rec/partN_fixed.txt（tts/align.py 用它把字对到录音的时间上，也是字幕的文字）。
跟讲稿一字不差的段（同音字已经按讲稿改过）：直接用讲稿里那一段，带讲稿的标点和引号；
有出入的段（哪怕只差一个字）：都列出来，人工判断——是识别错了（按讲稿）、是她念的跟讲稿不一样（照她念的出字幕），
还是念原文、经文念错了（要剪接修补，见 audio/editN.py）。人工改法写在 CORR 文件里（JSON：{"段号": "这一段的文字", ...}，
文字里可以用“|”分成几行；写 "" 就是删掉这一段，比如“嗯”“对”这种口头的垫字）。
用法：python3 tools/mkfixed.py out/rec_partN.json tts/sXX.json rec/partN_fixed.txt [corr.json]
      不带 corr.json 时只列出有出入的段（带时刻），不写文件。
"""
import json, re, sys, difflib
from pypinyin import lazy_pinyin
rec = json.load(open(sys.argv[1], encoding='utf-8'))
spec = json.load(open(sys.argv[2], encoding='utf-8'))
out_path = sys.argv[3]; corr = json.load(open(sys.argv[4], encoding='utf-8')) if len(sys.argv) > 4 else None
isw = lambda c: bool(re.match(r'[一-鿿0-9A-Za-z]', c))
py = lambda c: lazy_pinyin(c)[0] if re.match(r'[一-鿿]', c) else c
segs = [s['text'] for s in rec['segments']]
A = [(si, c) for si, s in enumerate(segs) for c in s if isw(c)]
# 讲稿：带标点的全文 P（用 sub，引号换成中文的），每个字在 P 里的位置
P = ''; B = []; BP = []; q = 0          # 引号整篇连续配对（一段引文可能跨好几句讲稿）
for cue in spec['cues']:
    sub = cue['sub']; say_w = [c for c in cue['say'] if isw(c)]
    if [c for c in sub if isw(c)] != say_w: sub = cue['say']
    s2 = ''
    for c in sub:
        if c == '"': s2 += '“' if q == 0 else '”'; q ^= 1
        else: s2 += c
    for c in s2:
        if isw(c): B.append(c); BP.append(len(P))
        P += c
sm = difflib.SequenceMatcher(None, [a[1] for a in A], B, autojunk=False)
amap = {}; same = {}
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    for k in range(i1, i2):
        if tag == 'equal': amap[k] = j1 + (k - i1); same[k] = True
        elif tag == 'replace' and i2 - i1 == j2 - j1:
            amap[k] = j1 + (k - i1); same[k] = py(A[k][1]) == py(B[amap[k]])
        else: amap[k] = None; same[k] = False
OPEN, CLOSE = '“‘《（', '，。？！；：、”’》）…—'
def span_text(j0, j1):
    a, b = BP[j0], BP[j1 - 1] + 1
    while a > 0 and P[a - 1] in OPEN: a -= 1
    while b < len(P) and P[b] in CLOSE: b += 1
    return P[a:b]
idx = {}
for k, (si, c) in enumerate(A): idx.setdefault(si, []).append(k)
lines, todo = [], []
for si, s in enumerate(segs):
    ks = idx.get(si, [])
    js = [amap[k] for k in ks if amap[k] is not None]
    clean = bool(ks) and all(same[k] for k in ks) and js and (max(js) - min(js) + 1 == len(ks))
    st = rec['segments'][si]['start']
    if corr is not None and str(si) in corr:
        t = corr[str(si)]
        if t: lines += [x for x in t.split('|') if x]
        continue
    if clean:
        lines.append(span_text(min(js), max(js) + 1)); continue
    ref = span_text(min(js), max(js) + 1) if js else ''
    todo.append((si, st, s, ref))
    lines.append(s)
if corr is None or todo:
    for si, st, s, ref in todo: print(f'{si:4d} {st:7.1f}  录：{s}\n              稿：{ref}')
    print(len(todo), '段有出入' + ('' if corr is None else '（没有写进 CORR，先照识别结果）'))
if corr is not None:
    lines = [l.replace("'", '') for l in lines]                 # 讲稿里引文中的单引号（'……'）字幕里不要
    lines = [re.sub('“+', '“', re.sub('”+', '”', l)) for l in lines]   # 段落开头的引号有时会重复（识别结果里带一个、讲稿里又补一个）
    open(out_path, 'w', encoding='utf-8').write('\n'.join(lines) + '\n'); print(len(lines), '行 →', out_path)
