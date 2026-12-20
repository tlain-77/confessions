#!/bin/bash
# 本人录制 · 第二十二讲（卷一第十六章上）：整段做成一个视频，不分段。
# 按 STEP 秒分块渲染（默认 45 秒一块：3 个浏览器一起截，再多机器忙不过来、浏览器会崩；30fps；已渲好的块跳过，可以断点续跑；每块核对帧数）。
# 分块直接按成片画质压（CRF 16，slow，--cfix 1：颜色换成 BT.709），接起来不再重压（只压一次，没有二次压缩的损失），
# 配上人声 + 配乐（out/self24_mix.wav）。不再限 400 MB，大小跟着画面走。
set -e
export TMPDIR=/dev/shm   # 浏览器（headless Chromium）的共享内存临时文件和每块的帧都放内存盘：放在 /tmp、out/ 会临时占掉一两 GB 磁盘
cd "$(dirname "$0")"
CK=out/ck30; mkdir -p $CK ../本人录制
NAME="24-第二十二讲-人世间习俗的洪流真可怕（本人录制）"
OUT=${OUT:-"../本人录制/$NAME.mp4"}   # 磁盘配额紧时可以指到内存盘
TOT=$(python3 -c "import json;print(json.load(open('out/self24_data.json'))['total'])")
: > $CK/list.txt
STEP=${STEP:-45}
for s in $(python3 -c "import math; print(' '.join(str(i * $STEP) for i in range(math.ceil($TOT / $STEP))))"); do
  f=$CK/self24_$s.mp4; to=$(python3 -c "print(round(min($s + $STEP, $TOT), 3))")
  if [ ! -f $f ]; then
    FRAMES_DIR=/dev/shm/frames_s24 PAGE=self24.html node render.mjs --fps 30 --workers ${WORKERS:-3} --crf ${CRF:-16} --preset ${PRESET:-slow} --cfix 1 --from $s --to $to --audio none --out $f.tmp.mp4 2>&1 | grep --line-buffered -v "warning"
    n=$(ffprobe -v error -count_packets -select_streams v:0 -show_entries stream=nb_read_packets -of csv=p=0 $f.tmp.mp4)
    want=$(python3 -c "import math; print(math.floor($to * 30 + .5) - math.floor($s * 30 + .5))")   # 跟 render.mjs 的 Math.round 一样（.5 进位）
    echo "CHUNK self24 $s frames $n (want $want)"; [ "$n" = "$want" ]
    mv $f.tmp.mp4 $f
  fi
  echo "file '$(basename $f)'" >> $CK/list.txt
done
rm -rf /dev/shm/frames_s24
[ -n "$CHUNKS_ONLY" ] && { echo CHUNKSDONE; exit 0; }   # 只渲分块（后台任务有两小时的上限：分块和最后的编码分开跑）
N=$(python3 -c "print(round($TOT * 30))"); echo "22: $TOT s, $N frames, video copied from chunks"
AF="afade=t=in:d=0.15,afade=t=out:st=$(python3 -c "print(round($TOT - 1.2, 2))"):d=1.2"
ffmpeg -nostdin -v error -y -f concat -safe 0 -i $CK/list.txt -i out/self24_mix.wav -map 0:v -map 1:a -c:v copy -af "$AF,apad" \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT.tmp.mp4"
n=$(ffprobe -v error -count_packets -select_streams v:0 -show_entries stream=nb_read_packets -of csv=p=0 "$OUT.tmp.mp4"); echo "frames $n (want $N)"; [ "$n" = "$N" ]
mv "$OUT.tmp.mp4" "$OUT"
ls -la "$OUT"; ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$OUT"
echo ALLDONE
