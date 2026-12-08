#!/bin/bash
# 本人录制 · 第十七讲（卷一第十二章）：整段做成一个视频，不分段。
# 按 STEP 秒分块渲染（默认 45 秒一块：中间的帧一块不到 1 GB；3 个浏览器一起截，再多机器忙不过来、浏览器会崩）（30fps；分块只是中间文件，用 crf 16 + fast；已渲好的块跳过，可以断点续跑；每块核对帧数），
# 接起来，配上人声 + 配乐（out/self19_mix.wav），两遍编码把整片压在 395 MB 左右（发送上限 400 MiB，画质优先）。
set -e
export TMPDIR=/dev/shm   # 浏览器（headless Chromium）的共享内存临时文件和每块的帧都放内存盘：放在 /tmp、out/ 会临时占掉一两 GB 磁盘
cd "$(dirname "$0")"
CK=out/ck25; mkdir -p $CK ../本人录制
NAME="19-第十七讲-但我的天主你却使之有益于我（本人录制）"
OUT=${OUT:-"../本人录制/$NAME.mp4"}   # 磁盘配额紧时可以指到内存盘
TOT=$(python3 -c "import json;print(json.load(open('out/self19_data.json'))['total'])")
: > $CK/list.txt
STEP=${STEP:-45}
for s in $(python3 -c "import math; print(' '.join(str(i * $STEP) for i in range(math.ceil($TOT / $STEP))))"); do
  f=$CK/self19_$s.mp4; to=$(python3 -c "print(round(min($s + $STEP, $TOT), 3))")
  if [ ! -f $f ]; then
    FRAMES_DIR=/dev/shm/frames_s19 PAGE=self19.html node render.mjs --fps 30 --workers ${WORKERS:-3} --crf ${CRF:-16} --preset ${PRESET:-fast} --from $s --to $to --audio none --out $f.tmp.mp4 2>&1 | grep --line-buffered -v "warning"
    n=$(ffprobe -v error -count_packets -select_streams v:0 -show_entries stream=nb_read_packets -of csv=p=0 $f.tmp.mp4)
    want=$(python3 -c "import math; print(math.floor($to * 30 + .5) - math.floor($s * 30 + .5))")   # 跟 render.mjs 的 Math.round 一样（.5 进位）
    echo "CHUNK self19 $s frames $n (want $want)"; [ "$n" = "$want" ]
    mv $f.tmp.mp4 $f
  fi
  echo "file '$(basename $f)'" >> $CK/list.txt
done
rm -rf /dev/shm/frames_s19
[ -n "$CHUNKS_ONLY" ] && { echo CHUNKSDONE; exit 0; }   # 只渲分块（后台任务有两小时的上限：分块和最后的编码分开跑）
N=$(python3 -c "print(round($TOT * 30))")
VB=$(python3 -c "print(int(395e6 * 8 / $TOT / 1000 - 134))"); echo "17: $TOT s, $N frames, video $VB kbps"
AF="afade=t=in:d=0.15,afade=t=out:st=$(python3 -c "print(round($TOT - 1.2, 2))"):d=1.2"
X="-c:v libx264 -preset slow -b:v ${VB}k -maxrate 7M -bufsize 14M -pix_fmt yuv420p -profile:v high -x264-params aq-mode=3"
IN="-f concat -safe 0 -i $CK/list.txt"
[ -n "$SKIP_PASS1" ] && [ -f $CK/p-0.log.mbtree ] || ffmpeg -nostdin -v error -y $IN -vf "fps=30,format=yuv420p" $X -pass 1 -passlogfile $CK/p -an -f null /dev/null
ffmpeg -nostdin -v error -y $IN -i out/self19_mix.wav -map 0:v -map 1:a -vf "fps=30,format=yuv420p" -af "$AF" $X -pass 2 -passlogfile $CK/p \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 128k -ar 48000 -shortest -movflags +faststart "$OUT.tmp.mp4"
mv "$OUT.tmp.mp4" "$OUT"
ls -la "$OUT"; ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$OUT"
echo ALLDONE
