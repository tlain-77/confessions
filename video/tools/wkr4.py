"""查渲染时某几个浏览器（worker）跟其他的不一致：render.mjs 让 worker w 截第 f0+w、f0+w+4、…… 帧，
哪个浏览器那段时间状态不对（少一层光、一层画偏暗……），视频里就会每 4 帧里固定有一帧或两帧不一样——看起来是隔帧闪。
做法：每一帧减去前后 5 帧的加权平均（四个 worker 各占四分之一），剩下的差按“帧号 mod 4”分四组，
在 2 秒的窗口里比四组的平均：某几组一直偏亮/偏暗、组内又很稳定，就是 worker 不一致。一个、两个、三个 worker 不对都查得出来。
按 4×4 的小块比（160×88 的灰度图），局部的一团光也查得出来。
用法：python3 tools/wkr4.py <视频，或帧目录 f_%06d.jpg> [起始秒] [--json]   → 打印有问题的时段（秒）；--json 只打印 [[起, 止], ...]（从这个文件开头算）
"""
import sys, os, json, subprocess, numpy as np
src = sys.argv[1]; base = float(sys.argv[2]) if len(sys.argv) > 2 and not sys.argv[2].startswith('-') else 0.0
inp = ['-framerate', '30', '-i', os.path.join(src, 'f_%06d.jpg')] if os.path.isdir(src) else ['-i', src]
raw = subprocess.run(['ffmpeg', '-v', 'error', *inp, '-vf', 'scale=160:88,format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
F = np.frombuffer(raw, np.uint8).reshape(-1, 88, 160).astype(np.float32)
B = F.reshape(len(F), 22, 4, 40, 4).mean((2, 4))                       # 22×40 个小块
n = len(B); W, HOP = 60, 30
S = np.zeros_like(B); S[2:-2] = (0.5 * B[:-4] + B[1:-3] + B[2:-2] + B[3:-1] + 0.5 * B[4:]) / 4
D = B - S
bad = []
for a in range(2, n - 2 - W + 1, HOP):
    idx = np.arange(a, a + W); g = [idx[idx % 4 == k] for k in range(4)]
    M = np.stack([D[gk].mean(0) for gk in g])                          # 4 × 22 × 40
    sd = np.sqrt(np.mean([D[gk].var(0) for gk in g], 0)) + 1e-6
    rng = M.max(0) - M.min(0)
    score = rng / (sd / np.sqrt(len(g[0])) + 0.4)
    k = np.unravel_index(np.argmax(np.where(rng > 2.5, score, 0)), score.shape)
    if rng[k] > 2.5 and score[k] > 8:
        off = M[:, k[0], k[1]]
        bad.append((a, a + W, float(rng[k]), float(score[k]), k, [round(float(x), 1) for x in off]))
spans = []
for a, b, *_ in bad:
    if spans and a <= spans[-1][1]: spans[-1][1] = b
    else: spans.append([a, b])
if '--json' in sys.argv:
    print(json.dumps([[round(a / 30, 2), round(b / 30, 2)] for a, b in spans]))
else:
    for a, b, r, s, k, off in bad: print(f'  t={base + a / 30:8.2f}-{base + b / 30:8.2f}s  块{tuple(int(x) for x in k)}  差{r:4.1f}  稳{s:5.1f}  四组 {off}')
    print(f'{src}: {n} 帧；{len(bad)} 个窗口有 worker 不一致' + ('' if not spans else '：' + ', '.join(f'{base + a / 30:.1f}–{base + b / 30:.1f}s' for a, b in spans)))
