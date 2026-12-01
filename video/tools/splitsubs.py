"""校对稿里太长的行（一行就是一条字幕）在标点处断开：每条不超过 26 个字（跟 web/kit.js 给合成语音断字幕的规则一样），
断口在“，；：。？！、”后面，不在最后两个字；断开后每一条各自对时间（tts/align.py 按字对）。
用法：python3 tools/splitsubs.py rec/partN_fixed.txt   （原地改写）"""
import sys
MAX = 26
p = sys.argv[1]
lines = [l.rstrip('\n') for l in open(p, encoding='utf-8') if l.strip()]
out, n = [], 0
for t in lines:
    if len(t) <= MAX: out.append(t); continue
    cuts = [i + 1 for i, ch in enumerate(t) if ch in '，；：。？！、' and i < len(t) - 2]
    # 引号跟着前面的字走：断口后面紧跟的后引号留在上一条
    cuts = [k + 1 if k < len(t) and t[k] in '”’' else k for k in cuts]
    parts, frm = [], 0
    while len(t) - frm > MAX and cuts:
        best = [k for k in cuts if frm + 6 < k <= frm + MAX]
        k = best[-1] if best else next((k for k in cuts if k > frm), len(t))
        parts.append(t[frm:k]); frm = k
    parts.append(t[frm:])
    parts = [x for x in parts if x]
    out += parts; n += len(parts) > 1
open(p, 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(f'{len(lines)} → {len(out)} 行（断开 {n} 行）；最长 {max(map(len, out))} 字')
