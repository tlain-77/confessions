"""讲稿 md（讲稿/卷一/XX-第X章-X.md）→ 对齐用的分句清单 tts/sNN.json
用法：python3 tts/md2spec.py ../讲稿/卷一/06-第六章-中.md s14 '第九讲 · 我的幼年早已死去，而我还活着'
- 标题和开头的“念的时候注意……”说明（第一条 --- 以前）不念，跳过；
- “## 小节名”是小节（不念）；正文段落、> 引的原文都念；【】里的提示不念；
- 一段话按句号、问号、叹号切成句子，太短的句子（不到 9 个字）并到下一句。"""
import re, json, sys
md, name, title = sys.argv[1], sys.argv[2], sys.argv[3]
raw = open(md, encoding='utf-8').read()
body = raw.split('\n---\n', 1)[1]
han = lambda s: len(re.findall(r'[一-鿿]', s))
def say_of(s):
    s = re.sub(r'【[^】]*】', '', s)
    for q in '“”"《》「」 \n': s = s.replace(q, '')
    return s.strip()
def sub_of(s):
    s = re.sub(r'【[^】]*】', '', s).replace('\n', '')
    return s.strip()
cues, sec, n = [], None, 0
for block in re.split(r'\n\s*\n', body):
    b = block.strip()
    if not b: continue
    if b.startswith('## '): sec = b[3:].strip(); continue
    if b.startswith('>'):                                   # 引的原文：去掉 > 号，几段接起来
        b = '\n'.join(l for l in (re.sub(r'^>\s?', '', x) for x in b.split('\n')) if l.strip())
    b = re.sub(r'【[^】]*】', '', b).strip()
    if not han(b): continue
    parts = re.findall(r'[^。？！]+[。？！]+[”"」]?|[^。？！]+$', b)
    buf = ''
    for i, p in enumerate(parts):
        buf += p
        if han(buf) < 9 and i < len(parts) - 1: continue
        n += 1; last = i == len(parts) - 1
        cues.append(dict(id=f'c{n:03d}', sec=sec, sub=sub_of(buf), say=say_of(buf), gap=0.75 if last else 0.32)); buf = ''
for i, c in enumerate(cues[:-1]):
    if cues[i + 1]['sec'] != c['sec']: c['gap'] = 1.5        # 小节之间多停一会儿
json.dump(dict(title=title, cues=cues), open(f'tts/{name}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(cues), 'cues;', sum(han(c['say']) for c in cues), 'chars;', len({c['sec'] for c in cues}), 'sections')
