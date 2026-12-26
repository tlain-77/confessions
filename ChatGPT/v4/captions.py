"""在入队副本中同步补读后的字头、画内字幕和外置字幕。字头由复听人员核对。"""
import json
import re


def update(root, ep, srt, patch):
    spec = json.loads(patch.read_text(encoding='utf-8'))
    if spec['episode'] != ep or not spec['changes']:
        raise ValueError('字幕修改表没有对应讲次的改动')
    timing = root / ('ep28/timing.json' if ep == 28 else 'timing.json')
    rows = json.loads(timing.read_text(encoding='utf-8'))
    display = root / 'v2/subs.json'
    subs = [r['t'] for r in rows] if ep == 28 else json.loads(display.read_text(encoding='utf-8'))
    blocks = srt.read_text(encoding='utf-8').strip().split('\n\n')
    if len(rows) != len(subs) or len(rows) != len(blocks):
        raise ValueError('时间表、画内字幕与 SRT 条数不一致')
    seen = set()
    for entry in spec['changes']:
        n = entry['number']
        if not 1 <= n <= len(rows) or n in seen:
            raise ValueError(f'字幕序号越界或重复 {n}')
        seen.add(n)
        k = n - 1
        before, text, words = entry['before'], entry['after'], entry['words']
        row = rows[k]
        lines = blocks[k].split('\n')
        if (len(lines) != 3 or lines[0] != str(n) or lines[2] != before or subs[k] != before):
            raise ValueError(f'第 {n} 条与当前版不符')
        if (not words or len(re.findall('[一-鿿]', text)) != len(words) or '\n' in text
                or not all(row['s'] <= t < row['e'] for t in words)
                or any(a >= b for a, b in zip(words, words[1:]))):
            raise ValueError(f'第 {n} 条需要每个汉字一个递增的起始秒数，且落在原时间窗内')
        row.update(t=text, words=words)
        subs[k] = lines[2] = text
        blocks[k] = '\n'.join(lines)
    timing.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding='utf-8')
    if ep == 29:
        display.write_text(json.dumps(subs, ensure_ascii=False, indent=2), encoding='utf-8')
    srt.write_text('\n\n'.join(blocks)+'\n', encoding='utf-8')
    return sorted(seen)
