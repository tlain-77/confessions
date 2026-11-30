"""本人录制 · 卷一第六章（中）（第九讲）：撒母耳记上 16:7“人是看外貌”念成了“人是看外表”。
录音里别处没有现成的“外貌”，所以用克隆声音合成（ZipVoice，本地）：样本用紧接着念的诗篇 139:4
“耶和华啊，我舌头上的话，你没有一句不知道的”（同一段经文、同一种念法），合成“人是看外貌；”，
用的时候只取“看外貌”这一截（从“看”的成阻处起：前面“是”是元音结尾，“看”的成阻是一小段安静），
“人是”还是录音里本人的声音（audio/edit13.py）。每版用 Whisper 核对读音，挑读音对、时长最接近原来那一截的。
用法：python3 tts/fix16.py → rec/fix16/waimao_t<k>.wav（每一版）、rec/fix16/waimao.wav（挑中的）
      python3 tts/fix16.py piece 秒 → rec/fix16/waimao_piece.wav：从挑中的那版里，从“看”的成阻（秒）切到结尾，响度对齐原来那一截
"""
import os, re, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SRC = 'rec/part13_clean35.wav'
REF = (415.75, 420.45, '耶和华，我舌头上的话，你没有一句不知道的。')
TEXT = '人是看外貌；'
ORIG = (410.62, 411.95)                       # 原来那一句（到停顿）
CUT = (411.14, 411.95)                        # 要换掉的那一截：“看”的成阻 → 句末
os.makedirs('rec/fix16', exist_ok=True)
if sys.argv[1:2] == ['piece']:
    y, ysr = sf.read('rec/fix16/waimao.wav', dtype='float64'); piece = y[int(float(sys.argv[2]) * ysr):]
    x, sr = sf.read(SRC, dtype='float64'); orig = x[int(CUT[0] * sr):int(CUT[1] * sr)]
    rms = lambda a: np.sqrt(np.mean(a ** 2) + 1e-20); g = rms(orig) / rms(piece); piece = piece * g
    n = int(0.005 * ysr); piece[:n] *= np.linspace(0, 1, n); m = int(0.02 * ysr); piece[-m:] *= np.linspace(1, 0, m)
    sf.write('rec/fix16/waimao_piece.wav', piece.astype(np.float32), ysr); print(f'piece {len(piece) / ysr:.3f}s, 响度 ×{g:.2f}'); sys.exit()
sys.path.insert(0, 'tts'); import zipvoice as Z
x, sr = sf.read(SRC, dtype='float32')
r = x[int(REF[0] * sr):int(REF[1] * sr)]; sf.write('rec/fix16/ref.wav', r, sr)
Z.ref = lambda: (resample_poly(r, 24000, sr).astype(np.float32), 24000, REF[2])
from faster_whisper import WhisperModel
wm = WhisperModel('large-v3', device='cpu', compute_type='int8', download_root='models/whisper', cpu_threads=4)
from pypinyin import lazy_pinyin
han = lambda s: re.sub(r'[^一-鿿]', '', s); py = lambda t: ' '.join(lazy_pinyin(han(t)))
target = ORIG[1] - ORIG[0]
takes = []
for k, sp in enumerate([1.0, 1.0, 1.0, 1.0, 0.95, 0.95, 1.05, 1.05]):
    y, ysr = Z.synth(TEXT, sp, 16)
    nz = np.where(np.abs(y) > 0.02 * np.abs(y).max())[0]; y = y[max(0, nz[0] - int(0.03 * ysr)):nz[-1] + int(0.08 * ysr)]
    segs, _ = wm.transcribe(resample_poly(y, 16000, ysr).astype(np.float32), language='zh', beam_size=5, condition_on_previous_text=False)
    got = ''.join(s.text for s in segs); ok = py(got) == py(TEXT); d = len(y) / ysr
    print(f'take{k} speed {sp} {d:.2f}s (原来 {target:.2f}s)  {"OK " if ok else "?? "}{got}', flush=True)
    sf.write(f'rec/fix16/waimao_t{k}.wav', y, ysr); takes.append((k, ok, d))
ok = [t for t in takes if t[1]] or takes
pick = min(ok, key=lambda t: abs(np.log(t[2] / target)))
import shutil; shutil.copy(f'rec/fix16/waimao_t{pick[0]}.wav', 'rec/fix16/waimao.wav')
print(f'PICK take{pick[0]} {pick[2]:.2f}s')
