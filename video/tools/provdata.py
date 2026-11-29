"""还没有录音时，按讲稿估一条临时时间轴，先把页面和动画搭起来、预览：python3 tools/provdata.py s14 self11
每个字按正常语速（默认每秒 3.9 个字，句间按清单里的 gap 停顿）排下去，开头留出“我是 tlain……”那句自我介绍。
数据格式跟真正对齐出来的一样（cues、chars、subs），等录音来了，用 build_selfNN.py 生成真的数据覆盖它就行；
场景表里的锚点都是说的话（不是秒数），会自动对到真的录音时刻上。"""
import json, re, sys
spec, name = sys.argv[1], sys.argv[2]
CPS = float(sys.argv[3]) if len(sys.argv) > 3 else 3.9
cues_in = json.load(open(f'tts/{spec}.json', encoding='utf-8'))['cues']
isw = lambda c: bool(re.match(r'[一-鿿0-9A-Za-z]', c))
chars, cues, subs = [], [], []
t = 3.5
intro = '我是tlain，那么我们继续来读《忏悔录》'
for c in intro:
    if isw(c): chars.append([c, round(t, 3)]); t += 1 / CPS
subs.append(dict(s=3.5, e=round(t, 3), t='我是tlain，那么我们继续来读《忏悔录》'))
t += 1.2
for c in cues_in:
    ws = [ch for ch in c['say'] if isw(ch)]
    s = t; ct = []
    for ch in ws:
        ct.append(round(t, 3)); chars.append([ch, round(t, 3)]); t += 1 / CPS
        if ch in '，；：、': t += 0.18
    e = t
    cues.append(dict(id=c['id'], sec=c['sec'], sub=c['sub'], say=c['say'], start=round(s, 3), end=round(e, 3), dur=round(e - s, 3), ct=ct))
    subs.append(dict(s=round(s, 3), e=round(e, 3), t=re.sub(r'["“”]', '', c['sub'])))
    t += c['gap'] + 0.15
total = round(t + 9.0, 2)
d = dict(total=total, off=0, rec_from=0, rec_to=1e9, provisional=True, cues=cues, subs=subs, chars=chars)
open(f'web/{name}_data.js', 'w', encoding='utf-8').write('window.EPD = ' + json.dumps(d, ensure_ascii=False) + ';\n')
json.dump(d, open(f'out/{name}_data.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(name, 'provisional total', total, 's,', len(cues), 'cues,', len(chars), 'chars')
