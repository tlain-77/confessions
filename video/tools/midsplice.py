"""只重渲成片里改过的几段（可以在中间），其余视频包、整条音轨原样拷贝，拼回一个完整的成片。
tools/headsplice.py 的推广：headsplice 只换开头一段，这里可以换任意多段。
  1. 改过的帧段（页面帧号，30fps）各自往外扩到原片的关键帧（x264 默认封闭 GOP：关键帧是 IDR，前后互不参考），重叠的并成一段；
  2. 每段里真正改过的帧用 render.mjs 按现在的页面重渲（高质量中间文件 crf 12）；同一段里没改的帧（扩到关键帧多出来的那些）
     直接从原片解码出来用——省掉大半渲染时间，代价是这几秒多编码一次（码率跟原片一样，看不出来）；
  3. 按原片 SEI 里记下的 x264 参数重新编码这一段：原片两遍编码就两遍编码（码率取原片这一段实际的码率），CRF 就用同一个 CRF；
     SPS/PPS 必须跟原片逐字节相同，不同就停下，不拼；
  4. 原片没改的部分（拷贝，inpoint/outpoint/duration 卡在关键帧上）+ 新段，按顺序接起来，再配上原片的音轨（拷贝）；
  5. 核对：参数头相同；总帧数相同；解码时间戳一直往前走；没改的视频包、所有音频包跟原片逐包 MD5、时间戳都相同；整片解码不报错。
用法：python3 tools/midsplice.py 页面 原片.mp4 输出.mp4 '<帧段 JSON>' [--offset 帧数] [--workers 3] [--tag 名字] [--full]
  帧段是页面上的帧号 [[a, b], …]（b 不含）；--offset：页面第 0 帧在成片里是第几帧（02 的第二页用）；
  --full：扩出来的帧也重渲，不从原片解码。
"""
import argparse, json, os, re, subprocess
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
ap = argparse.ArgumentParser()
ap.add_argument('page'); ap.add_argument('src'); ap.add_argument('dst'); ap.add_argument('ranges')
ap.add_argument('--offset', type=int, default=0); ap.add_argument('--workers', type=int, default=3); ap.add_argument('--tag', default=None)
ap.add_argument('--keep', action='store_true', help='保留中间文件')
ap.add_argument('--full', action='store_true', help='扩到关键帧多出来的帧也重渲')
ap.add_argument('--budget', type=float, default=410, help='成片最多多少 MB：重编各段的码率按原片这几段的码率等比放宽或收紧（发送上限 419.4 MB）')
ap.add_argument('--keep-crf', action='store_true', help='原片是 CRF 编码时仍用同一个 CRF 重编（新画细节多时成片会变大）')
A = ap.parse_args()
TAG = A.tag or A.page
W = f'out/ms_{TAG}'; os.makedirs(W, exist_ok=True)
run = lambda cmd, **k: subprocess.run(cmd, check=True, **k)
out = lambda cmd: subprocess.check_output(cmd).decode()
FPS = 30


def extradata(path):
    txt = out(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_streams', '-show_data', path])
    lines = txt[txt.index('extradata=') + len('extradata='):].split('\n')[1:]
    hx = ''.join(l[10:49].replace(' ', '') for l in lines if l[:8].isalnum() and l[8:10] == ': ')
    return bytes.fromhex(hx)


def nframes(path):
    return int(out(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', path]).strip())


def packets(path):
    """[(pts 秒, dts 秒, 字节数, 是否关键帧)]，按解码顺序"""
    rows = []
    for l in out(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'packet=pts_time,dts_time,size,flags', '-of', 'csv=p=0', path]).split():
        f = l.split(',')
        rows.append((float(f[0]), float(f[1]), int(f[2]), 'K' in f[3]))
    return rows


def pkt_md5(path, stream):
    rows = [l.split(',') for l in out(['ffmpeg', '-v', 'error', '-i', path, '-map', f'0:{stream}', '-c', 'copy', '-f', 'framemd5', '-']).split('\n') if l and not l.startswith('#')]
    return [(int(r[2]), r[5].strip()) for r in rows]


def x264opts(path):
    """原片 SEI 里 x264 记下的参数。拼接过的片子里可能有好几份（比如开头用 CRF 补渲过），优先用两遍编码那份（正片主体）"""
    import mmap
    found = []
    with open(path, 'rb') as fh, mmap.mmap(fh.fileno(), 0, access=mmap.ACCESS_READ) as mm:
        i = mm.find(b'x264 - core')
        while i >= 0 and len(found) < 50:
            s = mm[i:mm.find(b'\x00', i)].decode('latin1')
            found.append(dict(kv.split('=', 1) for kv in s.split(' options: ')[1].split() if '=' in kv))
            i = mm.find(b'x264 - core', i + 1)
    assert found, '原片里找不到 x264 的参数'
    return next((o for o in found if o.get('rc') == '2pass'), found[0])



def init_qp(avcc):
    """avcC 里 PPS 的 pic_init_qp（两遍编码时 x264 按整段计划的平均 QP 定这个值，所以分段重编可能差 1）"""
    n = avcc[5] & 31; i = 6
    for _ in range(n): i += 2 + int.from_bytes(avcc[i:i + 2], 'big')
    ln = int.from_bytes(avcc[i + 1:i + 3], 'big'); nal = avcc[i + 3:i + 3 + ln]
    rb, z = bytearray(), 0
    for b in nal[1:]:
        if z >= 2 and b == 3: z = 0; continue
        rb.append(b); z = z + 1 if b == 0 else 0
    bits = ''.join(f'{b:08b}' for b in rb); pos = 0
    def u(k):
        nonlocal pos; v = int(bits[pos:pos + k], 2); pos += k; return v
    def ue():
        nonlocal pos; z = 0
        while bits[pos] == '0': z += 1; pos += 1
        pos += 1; return (1 << z) - 1 + (u(z) if z else 0)
    def se():
        k = ue(); return (k + 1) // 2 if k % 2 else -(k // 2)
    ue(); ue(); u(1); u(1); assert ue() == 0; ue(); ue(); u(1); u(2)
    return 26 + se()


def match_pps(base, tail, pl, br):
    """两遍编码时 PPS 的初始 QP 由第一遍定（第一遍码率越高、QP 越低），跟第二遍的目标码率无关。
    所以：第一遍的码率从这一段的码率开始试，每试一次只编第二遍的一帧看参数头；QP 高了加码率、低了减（对半找），
    直到参数头跟原片逐字节一样。第二遍正式编码还是用这一段原来的码率 br（带 VBV）。第一遍不带 VBV：
    第一遍只用来统计复杂度，码率上限只约束成片；带着上限的话，细节多的段第一遍平均 QP 压不下来，参数头就对不上。"""
    t = f'{W}/probe.mp4'; want = init_qp(A0); lo = hi = None; b1 = br
    for _ in range(20):
        run(base + ['-b:v', f'{b1}k', '-pass', '1', '-passlogfile', pl] + tail[len(vbv):] + ['-f', 'null', '/dev/null'])   # 第一遍不加 VBV：细节多的段要更高码率才能把平均 QP 压到原片的初始 QP
        run(base + ['-b:v', f'{br}k', '-pass', '2', '-passlogfile', pl, '-frames:v', '1'] + tail + [t])
        e = extradata(t); os.remove(t)
        if e == A0: return b1
        q = init_qp(e)
        if q == want: raise SystemExit(f'参数头除了初始 QP 还有别的不同：{e.hex()} / {A0.hex()}')
        if q > want: lo = b1
        else: hi = b1
        nb = int((lo * hi) ** .5) if lo and hi else int(b1 * 1.15 ** (q - want))
        print(f'    初始 QP {q}（原片 {want}），第一遍码率 {b1}k → {nb}k', flush=True)
        if nb in (lo, hi, b1): break
        b1 = nb
    raise SystemExit('调第一遍码率也对不上参数头')


O = x264opts(A.src)
N = nframes(A.src); A0 = extradata(A.src)
P = packets(A.src)
keys = sorted(round(p * FPS) for p, d, s, k in P if k)
kdts = {round(p * FPS): d for p, d, s, k in P if k}
size_at = {}
for p, d, s, k in P: size_at[round(p * FPS)] = s
col = out(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=color_primaries,color_transfer,color_space', '-of', 'csv=p=0', A.src]).strip().split(',')
print(f'{TAG}: 原片 {N} 帧，{len(keys)} 个关键帧；x264 rc={O.get("rc")} bitrate={O.get("bitrate")} crf={O.get("crf")} vbv={O.get("vbv_maxrate")}/{O.get("vbv_bufsize")} aq={O.get("aq")} deblock={O.get("deblock")}；色彩 {col}', flush=True)

# 1) 扩到关键帧
segs = []          # [ka, kb, [[a, b], …]]：关键帧段，和段里真正改过的帧
for a, b in json.loads(A.ranges):
    a, b = a + A.offset, min(N, b + A.offset)
    ka = max(k for k in keys if k <= a); kb = min([k for k in keys if k >= b] + [N])
    if segs and ka <= segs[-1][1]:
        segs[-1][1] = max(segs[-1][1], kb)
        if a <= segs[-1][2][-1][1]: segs[-1][2][-1][1] = max(segs[-1][2][-1][1], b)
        else: segs[-1][2].append([a, b])
    else: segs.append([ka, kb, [[a, b]]])
if A.full:
    for sg in segs: sg[2] = [[sg[0], sg[1]]]
tot = sum(b - a for a, b, _ in segs); ren = sum(b - a for _, _, r in segs for a, b in r)
S = sum(size_at.get(j, 0) for ka, kb, _ in segs for j in range(ka, kb)); total0 = os.path.getsize(A.src)
FAC = max(0.8, min(1.25, (A.budget * 1e6 - (total0 - S)) / S)) if S else 1.0
print(f'  {len(segs)} 段要重新编码，共 {tot} 帧（{tot / FPS:.1f} 秒，占 {tot / N * 100:.0f}%）；其中要重渲 {ren} 帧（{ren / FPS:.1f} 秒）', flush=True)
print(f'  原片 {total0 / 1e6:.1f} MB，这几段原来 {S / 1e6:.1f} MB；两遍编码，码率取原片各段 ×{FAC:.3f}（成片目标 ≤ {A.budget:.0f} MB）', flush=True)

# 2) 3) 每段：重渲 → 用原片参数编码
aq = O.get('aq', '3:1.00').split(':'); db = O.get('deblock', '1:0:0').split(':')
xp = f'aq-mode={aq[0]}:aq-strength={float(aq[1]) if len(aq) > 1 else 1.0}' + (f':deblock={db[1]},{db[2]}' if db[1:] != ['0', '0'] else '')
colorflags = []
if col[0] not in ('unknown', ''): colorflags += ['-color_primaries', col[0]]
if col[1] not in ('unknown', ''): colorflags += ['-color_trc', col[1]]
if col[2] not in ('unknown', ''): colorflags += ['-colorspace', col[2]]
vbv = ['-maxrate', f'{int(O["vbv_maxrate"])}k', '-bufsize', f'{int(O["vbv_bufsize"])}k'] if int(O.get('vbv_maxrate', '0')) else []
new = []
for i, (ka, kb, chg) in enumerate(segs):
    f = f'{W}/seg_{ka}_{kb}.mp4'
    if not (os.path.exists(f) and nframes(f) == kb - ka and extradata(f) == A0):
        raws = []
        for a, b in chg:
            raw = f'{W}/raw_{a}_{b}.mp4'
            if not (os.path.exists(raw) and nframes(raw) == b - a):
                t0, t1 = (a - A.offset) / FPS, (b - A.offset) / FPS
                run(f'FRAMES_DIR=out/frames_ms_{TAG} PAGE={A.page}.html node render.mjs --fps 30 --workers {A.workers} --crf 12 --preset fast --from {t0!r} --to {t1!r} '
                    f'--audio none --out {raw}.tmp.mp4 2>&1 | grep --line-buffered -v "^  \\|warning"', shell=True)
                os.replace(raw + '.tmp.mp4', raw); run(['rm', '-rf', f'out/frames_ms_{TAG}'])
            assert nframes(raw) == b - a, (raw, nframes(raw), b - a)
            raws.append(raw)
        # 这一段的画面：没改的帧从原片解码（精确到帧），改过的帧用重渲的；按顺序接成一条（每一块对应一个输入）
        ins, parts, cur = [], [], ka
        for (a, b), raw in zip(chg, raws):
            if a > cur: ins += ['-ss', f'{(cur - 0.5) / FPS:.6f}', '-i', A.src]; parts.append(a - cur)
            ins += ['-i', raw]; parts.append(b - a); cur = b
        if kb > cur: ins += ['-ss', f'{(cur - 0.5) / FPS:.6f}', '-i', A.src]; parts.append(kb - cur)
        fg = ''.join(f'[{j}:v]trim=end_frame={n},setpts=PTS-STARTPTS,fps=30,format=yuv420p[p{j}];' for j, n in enumerate(parts))
        fg += ''.join(f'[p{j}]' for j in range(len(parts))) + f'concat=n={len(parts)}:v=1:a=0[v]'
        base = ['ffmpeg', '-nostdin', '-v', 'error', '-y'] + ins + ['-filter_complex', fg, '-map', '[v]', '-c:v', 'libx264', '-preset', 'slow']
        tail = vbv + ['-pix_fmt', 'yuv420p', '-profile:v', 'high', '-x264-params', xp] + colorflags + ['-an']
        if O.get('rc') in ('2pass', 'abr') or not A.keep_crf:
            # 码率：原片这一段实际用了多少 × FAC（让新段的画质跟前后接得上，整片又不超过预算）。原片是 CRF 的也这样：
            # 同一个 CRF 重编，新换的画细节多，体积会涨三成多；两遍编码时参数头的初始 QP 由第一遍定，match_pps 会调到跟原片一样
            br = sum(size_at.get(j, 0) for j in range(ka, kb)) * 8 / ((kb - ka) / FPS) / 1000 * FAC
            br = max(600, min(int(O.get('vbv_maxrate', 7000)) * 0.9, br))
            pl = f'{W}/p_{ka}'
            match_pps(base, tail, pl, int(br))      # 第一遍（码率调到参数头跟原片一样）
            run(base + ['-b:v', f'{int(br)}k', '-pass', '2', '-passlogfile', pl] + tail + [f])
            for x in os.listdir(W):
                if x.startswith(f'p_{ka}'): os.remove(f'{W}/{x}')
        else:
            run(base + ['-crf', O['crf']] + tail + [f])
        assert nframes(f) == kb - ka, (f, nframes(f), kb - ka)
        assert extradata(f) == A0, ('参数头不同，不能直接拼', f, extradata(f).hex(), A0.hex())
        if not A.keep:
            for raw in raws: os.remove(raw)
    new.append((ka, kb, f))
    print(f'  段 {i + 1}/{len(segs)}：帧 {ka}–{kb}（{ka / FPS:.2f}–{kb / FPS:.2f} 秒，重渲 {sum(b - a for a, b in chg)} 帧）好了', flush=True)

# 4) 接起来
lst = f'{W}/list.txt'; L = []; prev = 0
src = os.path.abspath(A.src)
for ka, kb, f in new:
    if ka > prev:
        L.append(f"file '{src}'\n" + (f"inpoint {prev / FPS:.6f}\n" if prev else '') + f"outpoint {kdts[ka] - 0.3 / FPS:.6f}\nduration {(ka - prev) / FPS:.6f}\n")
    L.append(f"file '{os.path.abspath(f)}'\nduration {(kb - ka) / FPS:.6f}\n")
    prev = kb
if prev < N: L.append(f"file '{src}'\ninpoint {prev / FPS:.6f}\n")
open(lst, 'w').write(''.join(L))
tmp = A.dst + '.tmp.mp4'
# -copyts：照原片的时间戳写（不然 ffmpeg 会为了声音开头的 AAC 预读把整条视频往后挪 21 毫秒）
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-auto_convert', '0', '-i', lst, '-i', A.src, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-copyts', '-movflags', '+faststart', tmp])

# 5) 核对
assert extradata(tmp) == A0, '新成片参数头不对'
n2 = nframes(tmp); assert n2 == N, ('帧数不对', n2, N)
tb = lambda f: out(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=time_base', '-of', 'csv=p=0', f]).strip()
assert tb(tmp) == tb(A.src), (tb(tmp), tb(A.src))
T = int(tb(A.src).split('/')[1])
P2 = packets(tmp)
assert all(b[1] > a[1] for a, b in zip(P2, P2[1:])), '解码时间戳不是一直往前走'
assert sorted(round(p * FPS) for p, d, s, k in P2) == list(range(N)), '显示时间戳不是 0…N-1 帧'
inside = lambda fr: any(ka <= fr < kb for ka, kb, _ in new)
va = [(p, h) for p, h in pkt_md5(A.src, 'v') if not inside(round(p * FPS / T))]
vb = [(p, h) for p, h in pkt_md5(tmp, 'v') if not inside(round(p * FPS / T))]
same_v = va == vb
same_a = pkt_md5(A.src, 'a') == pkt_md5(tmp, 'a')
dec = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', tmp, '-f', 'null', '-'], capture_output=True, text=True).stderr.strip()
print(f'  没改的视频包 {len(va)} 个：{"逐包相同" if same_v else "不同！"}；音频包{"逐包相同" if same_a else "不同！"}；整片解码{"没有报错" if not dec else "报错：" + dec[:300]}', flush=True)
assert same_v and same_a and not dec
os.replace(tmp, A.dst)
if not A.keep:
    for _, _, f in new: os.remove(f)
print('OK', A.dst, os.path.getsize(A.dst), flush=True)
