# 卷一 · 第十八章到第十九章

| 分镜记录 | 原录音 | 讲稿 | 含片头片尾 | 前景场数 | 背景镜头 | 独立大字与纸页 | 经文同屏 | 其他动作 |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| [离开你，不是在双足的步履上](25/notes.md) | self27 | s30 | 18:21 | 105 | 234 | 49.8% | 5.0% | 45.2% |
| [比说错一个音更要紧的](26/notes.md) | self28 | s31 | 16:21 | 80 | 196 | 49.6% | 5.6% | 44.8% |
| [这是儿童的天真吗](27/notes.md) | self29 | s32 | 20:05 | 106 | 233 | 51.9% | 5.7% | 42.4% |

比例按正文时长统计。人物和道具共用一条时间轴，背景画作另按本人录制的脚本安排景深和推拉。各讲只有两场特别设计，具体用意、时间和触发词见分镜记录。每讲目录包含 `film.js`、`口播.json`、`timing.json`、`edits.json`、补读方案和带讲名的独立字幕。成片在魔搭 `llllla/confessions` 数据集的 `卷一` 目录，文件名与字幕对应。

## 重建顺序

以下命令仍在仓库的 `ChatGPT` 目录运行。先完成[制作流程](../制作流程.md)的环境配置和本地语音模型安装。需取回完整的 `video/web`、`video/tts`、`video/audio` 和上表三份实录；保留 `ChatGPT` 的所有公共脚本，用 Python 3.12 与 FFmpeg 7.1。在空的制作目录中开始，后台运行时不要修改脚本和素材。

### 一　定位口播

已有校好的 `timing.json` 和 `edits.json` 时跳过这一步。若改动录音，先用 SenseVoice 识别，再逐句对比。可从 `csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17` 取得 `model.int8.onnx` 与 `tokens.txt`。模型文件 SHA-256 为 `c71f0ce00bec95b07744e116345e33d8cbbe08cef896382cf907bf4b51a2cd51`。

```bash
python3 卷一/align.py 25 transcribe --model /本地的SenseVoice目录
python3 卷一/align.py 25 compare
# 复核 .work/book/25/diff.txt，按实录更新 卷一/25/口播.json
python3 卷一/align.py 25 build
```

`口播.json` 的数字键对应从 0 开始的原稿句序，竖线可标记人工分行。`repairs` 和 `reference` 使用原录音秒数。build 会将它们转换成成片秒数，导出逐字时间、SRT 和补读方案。差异清单依据拼音对齐，会有同音、拉丁语和口语误识，不能直接作替换清单。

### 二　声音清理与等长补读

```bash
for ep in 25 26 27; do
  python3 卷一/sound.py "$ep" clean
  python3 卷一/sound.py "$ep" draft
done
```

按 `.work/book/讲次/voice.json` 复听孤立短脉冲，核查字头与换气，必要时在 `口播.json` 的 `exclude` 数组加入要保护的成片秒数区间。三讲分别局部衰减 176、138、199 处短脉冲，数字仅表示检测器的操作次数。补读取本人同讲音色，候选都保留前后文。比较 `补读编号/before.wav` 和 `after.wav`，并用 `v4/listen.py` 辅助核对。模型再次运行时音色和时长可能略有变化，复听后才把认可的目录名传给混音步骤。下面是本次用到的目录。

```bash
python3 卷一/sound.py 25 mix --approved 补读1 补读2 补读3
python3 卷一/sound.py 26 mix --approved 补读1
python3 卷一/sound.py 27 mix --approved 补读1 补读2
```

接回时锁定总采样数，混音使用原工程配乐，输出 `verified.m4a` 和包含 SHA-256 的 `audio.json`。若不采用某处补读，须同步把字幕和画内用词改为实际口述。用 `ffmpeg -i .work/book/25/verified.m4a -af ebur128=peak=true -f null -` 检查响度与真峰值。

### 三　分镜和抽查

[动画接口](接口.md)列出手势、取物、整页文字、双栏和同屏经文的写法。每讲按讲稿句序完整覆盖，不允许重叠或漏句。`prove` 抽查每幕 31 个时刻的 SVG，检查字形边界、原文排版、画作、景深与遮罩。`sample` 的参数是场景起始句序，每幕抽查前、中、后三帧。检查图只写入本地缓存。

```bash
for ep in 25 26 27; do python3 卷一/director.py "$ep" prove; done
python3 卷一/director.py 25 sample 100 149
python3 卷一/director.py 26 sample 25 62
python3 卷一/director.py 27 sample 46 128
```

### 四　后台队列与发布

```bash
bash 卷一/jobs.sh start
bash 卷一/jobs.sh status
bash 卷一/jobs.sh status --json
```

队列按 25、26、27 串行。每四场保存一段无声视频，临时文件完成后再改名。中断后再次 start 即可接着做。每讲的 `render.log` 记载渲染到的秒数和帧率，`publish.log` 记载合成、上传与校验。进度按完成的镜头保守计算，镜头内不会匀速变化。修改分镜后需将该讲旧工作目录另存，再按新时间表制作，防止复用旧镜头。电脑关机或休眠时任务不会前进。

默认产物在 `master/卷一`。磁盘充裕时请保留无声缓存。可将 `FILM_TEMP` 指向独立的临时盘；空间紧张时设 `RECYCLE_SHOTS=1` 将在母版通过时长、帧数和完整解码检查后回收无声片段。合成后还会核对章节、音轨和同名 SRT。

有发布权限时，另签出数据集，使用 Git 凭据管理器登录。不要把令牌放进命令、URL、文档或日志。确认仓库的 MP4 已走 Git LFS。在以下两种方式中选择一种。

```bash
# 单讲。第一条只核对清单，第二条推送
python3 卷一/publish.py 25 --repo "$MS"
python3 卷一/publish.py 25 --repo "$MS" --push
# 或者整批。每讲检查通过后依次发布
bash 卷一/jobs.sh start --publish "$MS"
```

发布脚本只接受目标数据集的 master 分支，拒绝同名不同内容的文件。每讲高清 MP4 必须小于 3 GB。先核对 Git LFS 指针，推送后按 48 MiB 分区回读，逐字节核对整片及字幕，全部一致时才写 `published`。GitHub 保存这三讲的剧本、时间表、字幕、技术记录和可运行脚本。第 28、29 讲的旧分段下载方式继续有效。
