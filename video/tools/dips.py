"""找“单帧突变”：某一帧（或连着两三帧）跟前后都差很多，而前后两帧彼此很像——浏览器那一下没画好（少一层、偏暗），
视频里就是闪一下。渲染时 worker 一致性（wkr4.py）查不出这种零星的一两帧，用这个查。
用法：python3 tools/dips.py <视频，或帧目录 f_%06d.jpg> [起始帧号] [--json]
  → 打印每一处（帧号、秒、长度、差多少）；--json 只打印要重截的帧号 [i, ...]（从这个文件开头算，0 起）
"""
import sys, os, json, subprocess, numpy as np
src = sys.argv[1]; base = int(sys.argv[2]) if len(sys.argv) > 2 and not sys.argv[2].startswith('-') else 0
inp = ['-framerate', '30', '-i', os.path.join(src, 'f_%06d.jpg')] if os.path.isdir(src) else ['-i', src]
raw = subprocess.run(['ffmpeg', '-v', 'error', *inp, '-vf', 'scale=64:36,format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, 36, 64).astype(np.float32)
m = fr.mean((1, 2)); out = []; hit = set()
for k in range(1, 4):
    for t in range(1, len(fr) - k):
        if any(t + j in hit for j in range(k)): continue
        a, b = fr[t - 1], fr[t + k]
        if np.abs(a - b).mean() > 1.2: continue
        ds = [np.abs(fr[t + j] - a).mean() for j in range(k)]
        if max(ds) > 3 and min(ds) > 2:
            out.append((t, k, max(ds))); hit.update(t + j for j in range(k))
# 画面在动的时候（前后两帧本身就不太像），上面那条查不出；再看整帧的平均亮度：
# 前后两帧一样亮，中间这一帧却整体暗了（或亮了）3 级以上——淡入淡出、闪光都是渐变的，不会只差这一帧
for t in range(1, len(fr) - 1):
    if t in hit: continue
    d = m[t] - (m[t - 1] + m[t + 1]) / 2
    if abs(m[t - 1] - m[t + 1]) < 1.0 and abs(d) > 3:
        out.append((t, 1, abs(d))); hit.add(t)
out.sort()
if '--json' in sys.argv:
    print(json.dumps(sorted(hit)))
else:
    for t, k, d in out: print(f'  frame {t + base:6d} (t={t / 30:7.2f}s) len {k} diff {d:5.1f}  Y {m[t - 1]:.1f}->{m[t]:.1f}->{m[t + k]:.1f}')
    print(f'{src}: {len(fr)} 帧；{len(out)} 处单帧突变')
