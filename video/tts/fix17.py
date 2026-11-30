"""本人录制 · 卷一第六章（下）（第十讲）：第三十五句原文“过去的岁月从你的今天得到了久暂的尺度”，通读和逐句两遍都念成了“永暂”。
录音里没有现成的“久暂”，所以用克隆声音合成（ZipVoice，本地）：样本用逐句念第三十五句开头的
“你的年岁终无穷尽，你的年岁永远是现在”（同一句原文、同一种念法），合成整句，
用的时候只取“得到了久”这一截：从“得”的成阻（前面“天”是元音结尾，“得”的成阻是一小段安静）到“暂”的成阻（塞擦音前面也有一小段安静），
前后“从你的今天”“暂的尺度”还是录音里本人的声音（audio/edit14.py）。每版用 Whisper 核对读音，挑读音对、时长最接近的。
用法：python3 tts/fix17.py → rec/fix17/jiuzan_t<k>.wav（每一版）、rec/fix17/jiuzan.wav（挑中的）
      python3 tts/fix17.py piece 起 止 [剪掉起 剪掉止] → rec/fix17/jiuzan_piece.wav：从挑中的那版里切出“得到了久”（两个成阻之间），响度对齐原来那一截；
      挑中的是第 16 版（语速 0.92）：piece 2.36 3.53 3.07 3.18（“久”前面的成阻原来有 0.18 秒，剪成 0.07 秒，跟本人说话的节奏接近）
"""
import os, re, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SRC = 'rec/part14_clean35.wav'
REF = (710.30, 715.40, '你的年岁终无穷尽，你的年岁永远是现在。')
TEXT = '过去的岁月，从你的今天得到了久暂的尺度。'
ORIG = (165.55, 169.95)                       # 通读里原来那一句
CUT = (168.030, 168.905)                      # 要换掉的那一截：“得”的成阻 → “暂”的成阻（“得到了永”）
os.makedirs('rec/fix17', exist_ok=True)
if sys.argv[1:2] == ['piece']:
    a, b = float(sys.argv[2]), float(sys.argv[3])
    y, ysr = sf.read('rec/fix17/jiuzan.wav', dtype='float64'); piece = y[int(a * ysr):int(b * ysr)]
    if len(sys.argv) > 5:                       # 再去掉中间一段（“久”前面成阻太长：在安静里剪掉一截，两边 5 毫秒交叉淡化）
        c0, c1 = int((float(sys.argv[4]) - a) * ysr), int((float(sys.argv[5]) - a) * ysr); n = int(0.005 * ysr)
        fade = np.linspace(1, 0, n); mid = piece[c0 - n:c0] * fade + piece[c1:c1 + n] * (1 - fade)
        piece = np.concatenate([piece[:c0 - n], mid, piece[c1 + n:]])
    x, sr = sf.read(SRC, dtype='float64'); orig = x[int(CUT[0] * sr):int(CUT[1] * sr)]
    rms = lambda v: np.sqrt(np.mean(v ** 2) + 1e-20); g = rms(orig) / rms(piece); piece = piece * g
    n = int(0.004 * ysr); piece[:n] *= np.linspace(0, 1, n); piece[-n:] *= np.linspace(1, 0, n)
    sf.write('rec/fix17/jiuzan_piece.wav', piece.astype(np.float32), ysr); print(f'piece {len(piece) / ysr:.3f}s（原来 {CUT[1] - CUT[0]:.3f}s），响度 ×{g:.2f}'); sys.exit()
sys.path.insert(0, 'tts'); import zipvoice as Z
x, sr = sf.read(SRC, dtype='float32')
r = x[int(REF[0] * sr):int(REF[1] * sr)]; sf.write('rec/fix17/ref.wav', r, sr)
Z.ref = lambda: (resample_poly(r, 24000, sr).astype(np.float32), 24000, REF[2])
from faster_whisper import WhisperModel
wm = WhisperModel('large-v3', device='cpu', compute_type='int8', download_root='models/whisper', cpu_threads=4)
from pypinyin import lazy_pinyin
han = lambda s: re.sub(r'[^一-鿿]', '', s); py = lambda t: ' '.join(lazy_pinyin(han(t)))
target = ORIG[1] - ORIG[0]
takes = []
SPEEDS = [float(v) for v in os.environ.get('SPEEDS', '1.0,1.0,1.0,1.0,0.95,0.95,1.05,1.05').split(',')]; K0 = int(os.environ.get('K0', '0'))
for k, sp in enumerate(SPEEDS, K0):
    y, ysr = Z.synth(TEXT, sp, 16)
    nz = np.where(np.abs(y) > 0.02 * np.abs(y).max())[0]; y = y[max(0, nz[0] - int(0.03 * ysr)):nz[-1] + int(0.08 * ysr)]
    segs, _ = wm.transcribe(resample_poly(y, 16000, ysr).astype(np.float32), language='zh', beam_size=5, condition_on_previous_text=False)
    got = ''.join(s.text for s in segs); ok = 'jiu zan' in py(got); d = len(y) / ysr
    print(f'take{k} speed {sp} {d:.2f}s (原来 {target:.2f}s)  {"OK " if ok else "?? "}{got}', flush=True)
    sf.write(f'rec/fix17/jiuzan_t{k}.wav', y, ysr); takes.append((k, ok, d))
ok = [t for t in takes if t[1]] or takes
pick = min(ok, key=lambda t: abs(np.log(t[2] / target)))
import shutil; shutil.copy(f'rec/fix17/jiuzan_t{pick[0]}.wav', 'rec/fix17/jiuzan.wav')
print(f'PICK take{pick[0]} {pick[2]:.2f}s')
