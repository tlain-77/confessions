"""本人录制 · 卷一第十三章下（第十九讲）：两处念错的字，录音里没有念对的现成字，用克隆声音合成（ZipVoice，本地），只取一个字：
  zui) 原文“最先受的教育比较好得多”，通读、逐句念时都念成了“是先”：合成整句，只取“最”（从句首“最”的成阻/开口到“先”的擦音开头），
       换掉录音里的“是”；“先受的教育……”还是本人的声音（audio/edit23.py）。
  pou) 希伯来书四章十二节“都能刺入、剖开”念成了“抛开”：合成“都能刺入、剖开，连心中的……”，只取“剖”（从“剖”前的停顿到“开”的成阻），
       换掉录音里的“抛”；“开”还是本人的声音。
样本用通读时第十八句后半“那么谁都知道，凡是一个不完全丧失理智的人，将怎样答复？”（同一次录音，念原文的语气）。
每版用 Whisper 核对读音，读音对的里面挑时长最接近原来那一句的；挑中的那版存成 48 kHz（跟录音一样），给 audio/edit23.py 切。
用法：python3 tts/fix23.py [zui|pou ...] → rec/fix23/<名>_t<k>.wav（每一版）、rec/fix23/<名>.wav（挑中的，48 kHz）
"""
import os, re, sys, shutil
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SRC = 'rec/part23_clean35.wav'
REF = (137.60, 142.85, '那么谁都知道，凡是一个不完全丧失理智的人，将怎样答复？')
ITEMS = {   # 名: (合成的句子, 读音里必须有的拼音, 录音里原来那一句的时长)
    'zui': ('最先受的教育比较好得多。', 'zui xian shou de jiao yu', 2.2),
    'pou': ('都能刺入、剖开，连心中的思念和主意都能辨明。', 'ci ru pou kai', 5.9),
}
os.makedirs('rec/fix23', exist_ok=True)
sys.path.insert(0, 'tts'); import zipvoice as Z
x, sr = sf.read(SRC, dtype='float32')
r = x[int(REF[0] * sr):int(REF[1] * sr)]; sf.write('rec/fix23/ref.wav', r, sr)
Z.ref = lambda: (resample_poly(r, 24000, sr).astype(np.float32), 24000, REF[2])
from faster_whisper import WhisperModel
wm = WhisperModel('large-v3', device='cpu', compute_type='int8', download_root='models/whisper', cpu_threads=4)
from pypinyin import lazy_pinyin
han = lambda s: re.sub(r'[^一-鿿]', '', s); py = lambda t: ' '.join(lazy_pinyin(han(t)))
SPEEDS = [float(v) for v in os.environ.get('SPEEDS', '1.0,1.0,1.0,1.0,0.95,0.95,0.9,0.9').split(',')]
for name in (sys.argv[1:] or list(ITEMS)):
    text, need, target = ITEMS[name]; takes = []
    for k, sp in enumerate(SPEEDS):
        y, ysr = Z.synth(text, sp, 16)
        nz = np.where(np.abs(y) > 0.02 * np.abs(y).max())[0]; y = y[max(0, nz[0] - int(0.06 * ysr)):nz[-1] + int(0.08 * ysr)]
        segs, _ = wm.transcribe(resample_poly(y, 16000, ysr).astype(np.float32), language='zh', beam_size=5, condition_on_previous_text=False)
        got = ''.join(s.text for s in segs); ok = need in py(got); d = len(y) / ysr
        print(f'{name} take{k} speed {sp} {d:.2f}s (原来 {target:.2f}s)  {"OK " if ok else "?? "}{got}', flush=True)
        sf.write(f'rec/fix23/{name}_t{k}.wav', y, ysr); takes.append((k, ok, d))
    good = [t for t in takes if t[1]] or takes
    pick = min(good, key=lambda t: abs(np.log(t[2] / target)))
    y, ysr = sf.read(f'rec/fix23/{name}_t{pick[0]}.wav', dtype='float64')
    sf.write(f'rec/fix23/{name}.wav', resample_poly(y, sr, ysr).astype(np.float32), sr)
    print(f'PICK {name} take{pick[0]} {pick[2]:.2f}s', flush=True)
