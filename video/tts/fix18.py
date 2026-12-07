"""本人录制 · 卷一第九章（第十四讲）：以弗所书六章四节“只要照着主的教训和警戒养育他们”，念成了“警戒教育他们”。
录音里没有现成的“养”，所以用克隆声音合成（ZipVoice，本地）：样本用通读时第二十九句里的
“因为有时由于愚昧无知，也能到此地步”，合成整句，用的时候只取“养育”这一截：
从“养”的开头（录音里“教”前面是塞擦音的成阻，一小段安静；换上的“养”从这段安静后面开口）到“他”的成阻（送气塞音前面也有一小段安静），
前后“警戒”“他们”还是录音里本人的声音（audio/edit18.py）。每版用 Whisper 核对读音，挑读音对、时长最接近的。
用法：python3 tts/fix18.py → rec/fix18/yangyu_t<k>.wav（每一版）、rec/fix18/yangyu.wav（挑中的）
      python3 tts/fix18.py piece 起 止 → rec/fix18/yangyu_piece.wav：从挑中的那版里切出“养育”，响度对齐原来那一截
"""
import os, re, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SRC = 'rec/part18_clean35.wav'
REF = (158.30, 163.45, '因为有时由于愚昧无知，也能到此地步。')
TEXT = '只要照着主的教训和警戒养育他们。'
ORIG = (493.10, 496.90)                       # 录音里原来那一句（“只”开口到“们”说完）
CUT = (496.140, 496.485)                      # 要换掉的那一截：“教”的成阻 → “他”的成阻（“教育”）
os.makedirs('rec/fix18', exist_ok=True)
if sys.argv[1:2] == ['piece']:
    a, b = float(sys.argv[2]), float(sys.argv[3])
    y, ysr = sf.read('rec/fix18/yangyu.wav', dtype='float64'); piece = y[int(a * ysr):int(b * ysr)]
    x, sr = sf.read(SRC, dtype='float64'); near = x[int((CUT[0] - 1.2) * sr):int((CUT[1] + 0.4) * sr)]
    def rms_speech(v, fr=0.02):
        m = int(fr * (ysr if v is piece else sr)); f = v[:len(v) // m * m].reshape(-1, m); e = 10 * np.log10((f ** 2).mean(1) + 1e-20)
        return np.sqrt(np.mean(f[e > e.max() - 30] ** 2) + 1e-20)
    g = rms_speech(near) / rms_speech(piece); piece = piece * g          # 按前后一秒多的说话对齐响度
    n = int(0.006 * ysr); piece[:n] *= np.linspace(0, 1, n); piece[-n:] *= np.linspace(1, 0, n)
    sf.write('rec/fix18/yangyu_piece.wav', piece.astype(np.float32), ysr); print(f'piece {len(piece) / ysr:.3f}s（原来 {CUT[1] - CUT[0]:.3f}s），响度 ×{g:.2f}'); sys.exit()
sys.path.insert(0, 'tts'); import zipvoice as Z
x, sr = sf.read(SRC, dtype='float32')
r = x[int(REF[0] * sr):int(REF[1] * sr)]; sf.write('rec/fix18/ref.wav', r, sr)
Z.ref = lambda: (resample_poly(r, 24000, sr).astype(np.float32), 24000, REF[2])
from faster_whisper import WhisperModel
wm = WhisperModel('large-v3', device='cpu', compute_type='int8', download_root='models/whisper', cpu_threads=4)
from pypinyin import lazy_pinyin
han = lambda s: re.sub(r'[^一-鿿]', '', s); py = lambda t: ' '.join(lazy_pinyin(han(t)))
target = ORIG[1] - ORIG[0]
takes = []
SPEEDS = [float(v) for v in os.environ.get('SPEEDS', '1.0,1.0,1.0,1.0,0.95,0.95,0.9,0.9').split(',')]; K0 = int(os.environ.get('K0', '0'))
for k, sp in enumerate(SPEEDS, K0):
    y, ysr = Z.synth(TEXT, sp, 16)
    nz = np.where(np.abs(y) > 0.02 * np.abs(y).max())[0]; y = y[max(0, nz[0] - int(0.03 * ysr)):nz[-1] + int(0.08 * ysr)]
    segs, _ = wm.transcribe(resample_poly(y, 16000, ysr).astype(np.float32), language='zh', beam_size=5, condition_on_previous_text=False)
    got = ''.join(s.text for s in segs); ok = 'jing jie yang yu ta men' in py(got); d = len(y) / ysr
    print(f'take{k} speed {sp} {d:.2f}s (原来 {target:.2f}s)  {"OK " if ok else "?? "}{got}', flush=True)
    sf.write(f'rec/fix18/yangyu_t{k}.wav', y, ysr); takes.append((k, ok, d))
ok = [t for t in takes if t[1]] or takes
pick = min(ok, key=lambda t: abs(np.log(t[2] / target)))
import shutil; shutil.copy(f'rec/fix18/yangyu_t{pick[0]}.wav', 'rec/fix18/yangyu.wav')
print(f'PICK take{pick[0]} {pick[2]:.2f}s')
