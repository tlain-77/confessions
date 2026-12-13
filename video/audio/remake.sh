#!/bin/bash
# 从 rec/selfM/src.mp3 重新做出一讲的全部音频中间文件、页面时间轴和混音。
# 这些中间文件都不进 git（太大），换了容器、out/ 和 rec/ 里的中间文件丢了的时候，用这个一步步做回来。
# 用法：bash audio/remake.sh N selfM        例：bash audio/remake.sh 21 self19
#   N = 录音编号（rec/partN_*），selfM = 页面（web/selfM_data.js、build_selfM.py）
# 步骤（每一步的输出已经有了就跳过；要重做哪一步，先删掉它的输出）：
#   1) 单声道 44.1k → 去口水音（audio/mouth.py MODE=pre，保护字头）→ 去嗡声（dehum.py）
#      → DeepFilterNet3 限 35 dB + voice.py（prep_df.sh）→ rec/partN_clean35.wav → SenseVoice 识别 out/rec_partN.json
#   2) 修口误（audio/editN.py，有的话；有的要用到别的讲的 clean35，先把那一讲的第 1 步做了）→ rec/partN_clean35m.wav
#   3) 对齐（tts/align.py + rec/partN_fixed.txt）→ 收紧停顿（tighten.py）→ build（SRC=_tight）
#      → 段落之间留 1.7 秒（secgap.py）→ build（SRC=_tightg）→ web/selfM_data.js、out/selfM_data.json
#   4) 整段人声（voicetrack.py）→ 去口水音（mouth.py MODE=post：停顿里的咔哒、咂嘴换成底噪）→ 人声美化（beautify.py：去齿音、均衡、响度）
#      → 向下扩展（expand.py）→ 配乐（music_mix.py + score2.py，段落起点取自页面数据）→ out/selfM_mix.wav
set -eo pipefail
cd "$(dirname "$0")/.."
N=$1; M=$2; T0=$(date +%s)
say() { echo "[$N $(( $(date +%s) - T0 ))s] $*"; }
# 1)
[ -f rec/part$N.wav ] || ffmpeg -v error -y -i rec/$M/src.mp3 -af "pan=mono|c0=0.5*c0+0.5*c1" -ar 44100 rec/part$N.wav
[ -f rec/part${N}_mc.wav ] || MODE=pre python3 audio/mouth.py rec/part$N.wav rec/part${N}_mc.wav 16 out/mouth_pre_part$N.txt
[ -f rec/part${N}_dh.wav ] || python3 audio/dehum.py rec/part${N}_mc.wav rec/part${N}_dh.wav
[ -f rec/part${N}_clean35.wav ] || bash audio/prep_df.sh rec/part${N}_dh.wav $N 35
[ -f out/rec_part$N.json ] || python3 tts/transcribe.py rec/part${N}_clean35.wav out/rec_part$N.json | tail -1
say "前处理好了"
# 2)
if [ ! -f rec/part${N}_clean35m.wav ]; then
  if [ -f audio/edit$N.py ]; then python3 audio/edit$N.py rec/part${N}_clean35.wav rec/part${N}_clean35m.wav | tail -3
  else cp rec/part${N}_clean35.wav rec/part${N}_clean35m.wav; cp out/rec_part$N.json out/rec_part${N}m.json; fi
fi
# 3)
python3 tts/align.py out/rec_part${N}m.json rec/part${N}_fixed.txt out/aligned_part${N}_clean35m.json
SRC=_clean35m python3 audio/tighten.py $N
SRC=_tight python3 build_$M.py
python3 audio/secgap.py $N $M 1.7 | tail -1
SRC=_tightg python3 build_$M.py
say "时间轴好了"
# 4)
python3 audio/voicetrack.py rec/part${N}_tightg.wav out/${M}_data.json rec/${M}_voice.wav
MODE=post python3 audio/mouth.py rec/${M}_voice.wav rec/${M}_voice_m.wav 16 out/mouth_post_$M.txt
python3 audio/beautify.py rec/${M}_voice_m.wav rec/${M}_voice_b.wav
python3 audio/expand.py rec/${M}_voice_b.wav rec/${M}_voice_x.wav
SECS=$(python3 -c "
import json; d = json.load(open('out/${M}_data.json', encoding='utf-8')); c = d['cues']
print(','.join(['0'] + [f\"{c[i]['start']:.2f}\" for i in range(1, len(c)) if c[i]['sec'] != c[i - 1]['sec']]))")
SCORE=score2.py python3 audio/music_mix.py rec/${M}_voice_x.wav out/${M}_mix.wav "$SECS"
say "混音好了：out/${M}_mix.wav"
