"""用 Whisper large-v3 把整段录音再听一遍，按第一遍识别（SenseVoice）的段落对回去：每一段得到一个 Whisper 的读法，
校对稿时三方对照（第一遍识别、Whisper、讲稿），找出真的念错的地方。
窗口按段落边界切，每个窗口 15–28 秒（太短 Whisper 容易“编”字），字的时刻落在哪一段就归哪一段。
用法：[WP='这一讲的生词，……'] [ONLY='段号,段号,…'] python3 tts/whisper_segs.py rec/partN_clean35.wav out/rec_partN.json out/whisper_partN.json
"""
import sys, json, os
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
wav, recp, outp = sys.argv[1:4]
x, sr = sf.read(wav, dtype='float32'); x = x.mean(1) if x.ndim > 1 else x
x = resample_poly(x, 16000, sr).astype(np.float32); x = x / max(1e-9, np.abs(x).max()) * 0.9
segs = json.load(open(recp, encoding='utf-8'))['segments']
m = WhisperModel('large-v3', device='cpu', compute_type='int8', cpu_threads=4, download_root='models/whisper')
prompt = '以下是普通话的讲道录音，讲奥古斯丁《忏悔录》，使用简体中文。奥古斯丁，忏悔录，婴孩，饮乳，斥责，苛责，良莠，芟除，审慎，曲从，稚弱，加尔文，改革宗，尼哥底母，税吏。' + os.environ.get('WP', '')   # WP：这一讲另加的生词（逗号隔开）
wins, cur = [], []
for i, s in enumerate(segs):
    if cur and (s['end'] - segs[cur[0]]['start'] > 28 or (s['start'] - segs[cur[-1]]['end'] > .25 and segs[cur[-1]]['end'] - segs[cur[0]]['start'] > 15)):
        wins.append(cur); cur = []
    cur.append(i)
if cur: wins.append(cur)
res = {}
only = {int(v) for v in os.environ['ONLY'].split(',')} if os.environ.get('ONLY') else None   # 只听这几段所在的窗口（复核用）
for w in wins:
    if only and not (set(w) & only): continue
    a = max(0, segs[w[0]]['start'] - .25); b = segs[w[-1]]['end'] + .25
    out, _ = m.transcribe(x[int(a * 16000):int(b * 16000)], language='zh', beam_size=5, vad_filter=False, initial_prompt=prompt,
                          condition_on_previous_text=False, word_timestamps=True)
    words = [(a + wd.start, a + wd.end, wd.word) for sg in out for wd in (sg.words or [])]
    for i in w: res[i] = ''
    for ws, we, t in words:
        mid = (ws + we) / 2
        k = min(w, key=lambda i: 0 if segs[i]['start'] <= mid <= segs[i]['end'] else min(abs(mid - segs[i]['start']), abs(mid - segs[i]['end'])))
        res[k] += t
    print(f'{a:7.1f}-{b:7.1f} ' + ' | '.join(res[i] for i in w), flush=True)
json.dump({str(k): v for k, v in sorted(res.items())}, open(outp, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
