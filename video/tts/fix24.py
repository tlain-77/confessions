"""本人录制 · 卷一第十四章（第二十讲）：一处念错的字，录音里没有能用的现成字，用克隆声音合成（ZipVoice，本地），只取一个字：
  xue) 罗马书三章二十节“所以凡有血气的”念成了“气血”。录音里只有这一个“血”，在“气血”的后一个字，音低、带气泡音，
       挪到前面当“血气”的头一个字不像去声；所以合成“所以凡有血气的，……”，只取“血”（从“血”的擦音开头到“气”的成阻），
       “气”还是本人的声音（audio/edit24.py）。
样本用讲解里引的诗篇一一九篇七十一节“又说：我受苦是与我有益，为要我学习你的律例。”（同一次录音，念经文的语气）。
每版用 Whisper 核对读音，读音对的里面挑时长最接近原来那一句的；挑中的那版存成 48 kHz（跟录音一样），给 audio/edit24.py 切。
这一处最后按音高挑的（PICK=4）：第 4 版的“血”去声从 128 Hz 落到 84 Hz，跟本人同一句里的“面”（128→88）、“律”（145→93）一个样子，
擦音加元音 240 ms，接上本人的“气”最紧；第 2 版（按时长自动挑的）起点只有 108 Hz，不像去声。
PICK=<k> python3 tts/fix24.py xue：不重新合成，直接把第 k 版存成 rec/fix24/xue.wav。
用法：python3 tts/fix24.py [xue] → rec/fix24/<名>_t<k>.wav（每一版）、rec/fix24/<名>.wav（挑中的，48 kHz）
"""
import os, re, sys, shutil
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SRC = 'rec/part24_clean35.wav'
REF = (635.40, 641.95, '又说：我受苦是与我有益，为要我学习你的律例。')
ITEMS = {   # 名: (合成的句子, 读音里必须有的拼音, 录音里原来那一句的时长)
    'xue': ('所以凡有血气的，没有一个因行律法能在神面前称义。', 'xue qi de', 6.2),
}
os.makedirs('rec/fix24', exist_ok=True)
sys.path.insert(0, 'tts'); import zipvoice as Z
x, sr = sf.read(SRC, dtype='float32')
r = x[int(REF[0] * sr):int(REF[1] * sr)]; sf.write('rec/fix24/ref.wav', r, sr)
Z.ref = lambda: (resample_poly(r, 24000, sr).astype(np.float32), 24000, REF[2])
from faster_whisper import WhisperModel
wm = WhisperModel('large-v3', device='cpu', compute_type='int8', download_root='models/whisper', cpu_threads=4)
from pypinyin import lazy_pinyin
han = lambda s: re.sub(r'[^一-鿿]', '', s); py = lambda t: ' '.join(lazy_pinyin(han(t)))
SPEEDS = [float(v) for v in os.environ.get('SPEEDS', '1.0,1.0,1.0,1.0,0.95,0.95,0.9,0.9').split(',')]
for name in (sys.argv[1:] or list(ITEMS)):
    text, need, target = ITEMS[name]; takes = []
    if os.environ.get('PICK'):
        y, ysr = sf.read(f'rec/fix24/{name}_t{os.environ["PICK"]}.wav', dtype='float64')
        sf.write(f'rec/fix24/{name}.wav', resample_poly(y, sr, ysr).astype(np.float32), sr); print(f'PICK {name} take{os.environ["PICK"]}（指定）'); continue
    for k, sp in enumerate(SPEEDS):
        y, ysr = Z.synth(text, sp, 16)
        nz = np.where(np.abs(y) > 0.02 * np.abs(y).max())[0]; y = y[max(0, nz[0] - int(0.06 * ysr)):nz[-1] + int(0.08 * ysr)]
        segs, _ = wm.transcribe(resample_poly(y, 16000, ysr).astype(np.float32), language='zh', beam_size=5, condition_on_previous_text=False)
        got = ''.join(s.text for s in segs); ok = need in py(got); d = len(y) / ysr
        print(f'{name} take{k} speed {sp} {d:.2f}s (原来 {target:.2f}s)  {"OK " if ok else "?? "}{got}', flush=True)
        sf.write(f'rec/fix24/{name}_t{k}.wav', y, ysr); takes.append((k, ok, d))
    good = [t for t in takes if t[1]] or takes
    pick = min(good, key=lambda t: abs(np.log(t[2] / target)))
    y, ysr = sf.read(f'rec/fix24/{name}_t{pick[0]}.wav', dtype='float64')
    sf.write(f'rec/fix24/{name}.wav', resample_poly(y, sr, ysr).astype(np.float32), sr)
    print(f'PICK {name} take{pick[0]} {pick[2]:.2f}s', flush=True)
