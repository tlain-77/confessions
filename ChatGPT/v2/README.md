# 《忏悔录》逐句精读 · 卷一结尾

## 第二十八讲　我的存在就是你所赐与的

[本人录音](../../video/rec/self30/src.mp3)　·　[原文与讲稿](../../video/tts/s33.json)　·　[下载字幕](../ep28/第二十八讲-我的存在就是你所赐与的.srt)

从 00:46 开始通读第二十章的九句原文。朱红首字和宋体正文按原文排印。底部字幕保留录音的实际用词，所以两处文字偶有不同。03:06 起，每句话先重读，再讲解。讲解中引用经文时，画面上方标出书名和章节。

| 时间 | 片中内容 |
| --- | --- |
| 00:00 | 从第十九章的孩子，到第二十章的感恩 |
| 00:46 | 通读九句 |
| 02:35 | 这一章的两半 |
| 03:06 | 第一句　我也感谢你 |
| 04:13 | 第二句　我存在，我有生命，我有感觉 |
| 06:20 | 第三句　我不愿受欺骗 |
| 07:36 | 第四句　哪一点不是可惊奇、可赞叹的呢？ |
| 08:40 | 第五句　这一切就是我 |
| 10:18 | 第六句　造我者本身原是美善 |
| 11:09 | 第七句　在受造之物中寻找 |
| 13:55 | 第八句　我的甘饴，我的光荣 |
| 15:03 | 第九句　你必定会保存我 |
| 16:41 | 回头看卷一 |
| 18:13 | 收尾的三句话 |

## 第二十九讲　你造我们是为了你

[本人录音](../../video/rec/self31/src.mp3)　·　[卷一总结讲稿](../../video/tts/s34.json)　·　[下载字幕](第二十九讲-卷一总结-你造我们是为了你.srt)

第 29 讲回顾卷一，按原讲稿保留所引经文。08:06 的风浪、12:40 的法官、21:06 的梨树，分别可以看人物如何应对环境变化、转身回应他人和接触道具。

| 时间 | 片中内容 |
| --- | --- |
| 00:00 | 卷一总结 |
| 00:59 | 一篇祷告 |
| 02:51 | 神是谁 |
| 05:55 | 我从哪里来 |
| 08:23 | 一个孩子的罪 |
| 14:35 | 神没有放手 |
| 19:07 | 收尾的三句话 |
| 20:49 | 下次，卷二 |

## 背景运动

第 28 讲有 129 场人物与原文动画、233 个背景镜头，第 29 讲有 124 场动画、286 个背景镜头。人物按录音中的词句做动作，画作另按[本人录制的分镜脚本](../../video/web/shots.js)排镜头。分句长于 6 秒时，优先在字幕停顿处换到同一幅画的局部。相邻两幅画重叠 0.7 秒，切换背景时，人物继续完成手里的动作。

全景和局部按原片的画面焦点轮换，镜头匀速推拉 6%，水平移动最多 140 像素，垂直移动最多 90 像素。小幅画作居中，四周以同一幅画的模糊图反向推拉。对应第 28、29 讲，背景镜头平均分别为 5.02 和 4.51 秒。

## 画面与声音

两讲共用原工程的 [FIG 关节动画](../../video/web/fig.js)、[画作](../../video/web/img/CREDITS.md)、[光束与微尘](../../video/web/bg.js)。对白、目光、落脚、取物和递物动作都由剪辑后录音中的字头定位。背景镜头读取原画的焦点和景深图，补充的景深图在本目录的 depth 下。绘制线稿时先做两倍采样，缩小后再合成柔光。画面上方用Noto Sans CJK SC标章节，原文用Noto Serif CJK SC，对话和短注用[霞鹜文楷](https://github.com/lxgw/LxgwWenKai)，拉丁文片名用 [Cormorant Garamond](https://github.com/google/fonts/tree/main/ofl/cormorantgaramond)。

第 28 讲的分镜、录音剪口、逐字时间表和 313 条字幕在 [ep28](../ep28) 中。第 29 讲新版分镜在本目录的 opening.js、child.js、grace.js 和 bookends.js 中，使用[原有剪口](../edits.json)和[同一份时间表](../timing.json)，371 条字幕按本次校对结果导出。配乐沿用工程的 [score2.py](../../video/audio/score2.py)。

## 本地构建

工作目录是仓库中的 ChatGPT。参考环境为 Debian 13、Python 3.12、Node.js、Chromium、FFmpeg 7.1 和 g++。还需要 fonts-noto-cjk、librsvg2-2、libcairo2、libfluidsynth3、timgm6mb-soundfont。请先取回上述两条本人录音以及 video/web、video/tts、video/audio 内的引用文件。

```bash
npm ci
python3 -m venv .work/venv
. .work/venv/bin/activate
python3 -m pip install -r requirements.txt
python3 -m pip install --no-deps opencv-python-headless==4.12.0.88
bash v2/fonts.sh
python3 audio.py
python3 ep28/audio.py
python3 v2/cinema.py --episode 28 --stills 1 6 23 30 49 84 102
python3 v2/cinema.py --episode 29 --stills 1 42 71 92 119
for ep in 29 28; do
    python3 v2/cinema.py --episode "$ep" --render
    python3 v2/export.py "$ep" assemble compact check
    python3 v2/parts.py "$ep"
    python3 v2/join.py "$ep"
done
```

输出为 1920 × 1080、30 帧每秒、BT.709、H.264 视频和 48 kHz 立体声 AAC。母版按 CRF 16 和 slow 预设编码。发布版另做两遍码率分配，保留音轨和 MP4 章节。母版在 master 下，渲染缓存和抽查帧在 .work/v3 下。每四个镜头保存一个片段，渲染中断后重跑命令即可接续。如有修改分镜，需清理涉及变更和两端转场的缓存片段后再渲染。

本次使用的景深图已随工程保存。需要补充新画时，先用 cinema.py 生成该讲分镜表，安装 onnxruntime，并将 [Depth Anything V2 Small 的 ONNX 文件](https://huggingface.co/onnx-community/depth-anything-v2-small/blob/main/onnx/model.onnx) 放在 .work/v2/models/depth.onnx 下，运行 `python3 v2/depth.py .work/v3/28-scenes.json`。
