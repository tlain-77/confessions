# 《忏悔录》逐句精读

## 卷一结尾 · 第四版

| 讲次 | 讲名 | 时长 |
| --- | --- | --- |
| 第二十八讲 | 我的存在就是你所赐与的 | 19:30 |
| 第二十九讲 | 卷一总结 · 你造我们是为了你 | 21:29 |

[整讲下载说明与分段文件](成片/README.md)　·　[第四版分镜与经文](v4/README.md)　·　[章节时间表](v2/README.md)

两讲保持 1080p、每秒 30 帧。长经文居中排印，短经文与动作同屏。第 28 讲 08:01 的井边学字和第 29 讲 16:10 的浪子回家，都由同一组人物把一段故事演完。

[上一版下载说明与分段文件](https://github.com/tlain-77/confessions/tree/7e3ad7c539766edac2e13db9fc5cc8d36e3f3ce6/ChatGPT/成片)

<details>
<summary>第二十九讲初版存档</summary>

## 第二十九讲初版　卷一总结 · 你造我们是为了你

[![第二十九讲片头](cover.jpg)](第二十九讲-卷一总结-你造我们是为了你（初版）.mp4)

[看完整一讲](第二十九讲-卷一总结-你造我们是为了你（初版）.mp4)　·　[先看四段动作](第二十九讲-卷一总结-你造我们是为了你（初版节选）.mp4)　·　[下载配套字幕](第二十九讲-卷一总结-你造我们是为了你（初版）.srt)

本讲沿用[卷一总结口播稿](../讲稿/卷一/21-卷一总结.md)和[本人录音](../video/rec/self31/src.mp3)。全片约 21 分 29 秒，含片头片尾共 124 个场景，配有 371 条中文字幕。播放器支持 MP4 章节时，可以从下列各段直接开始。

| 时间 | 内容 |
| --- | --- |
| 00:00 | 卷一总结 |
| 00:59 | 一篇祷告 |
| 02:51 | 神是谁 |
| 05:55 | 我从哪里来 |
| 08:23 | 一个孩子的罪 |
| 14:35 | 神没有放手 |
| 19:07 | 收尾，三句话 |
| 20:49 | 下次，卷二 |

四段预览分别截自 00:20、04:08、08:06 和 21:06。可以看人物怎样从近看一棵树退到看整片林子，瓶碎后光怎样留下，船上人怎样随风浪变换姿势，以及少年怎样摇梨树、拾梨喂猪。

### 制作记录

火柴人、道具和背景沿用原工程的 [FIG](../video/web/fig.js) 与[馆藏画作](../video/web/img/CREDITS.md)。画名列在画面右上方。动作以实际口播为准。原声“卷一的第二十章”剪去多出的“第”，受洗年龄的口误剪去，在画面中注明公元 387 年、米兰、32 岁。保留原声的口语表达，如“你并不涣散”。原文件均未改写。

- `opening.js` 编排开头与前三部分，`child.js` 编排第四部分，`grace.js` 编排第五部分、收尾和卷二预告。片头片尾在 `bookends.js`。
- `timing.json` 按句保存起止秒数和各汉字的时间。句序 `i` 从 0 起，对应 [s34.json](../video/tts/s34.json) 中的分句。各镜头用 `T(句序, '词语')` 定位动作。
- `edits.json` 保存原声剪口。`audio.py` 处理旁白、导出字幕，并用原工程的 [score2.py](../video/audio/score2.py) 配乐。
- `stage.js` 和 `render.py` 调用原工程的 SVG 关节动画，`plate.cpp` 合成画面。高清文件为 1920 × 1080、24 帧每秒、H.264 和 AAC 双声道。

### 在 Linux 上重建

从本仓库根目录进入 `ChatGPT/`。需要原工程的 `video/web`、`video/audio`、`video/tts/s34.json` 及 `video/rec/self31/src.mp3`。使用 Python 3.11 或更新版本、Node.js 和 npm。Debian 系统还需安装 `chromium ffmpeg fonts-noto-cjk g++ librsvg2-2 libcairo2 libyuv0 libfluidsynth3 timgm6mb-soundfont`。

```bash
npm ci
python3 -m venv .work/venv
. .work/venv/bin/activate
python3 -m pip install -r requirements.txt
python3 render.py --check test
python3 build.py
python3 build.py compact
```

`python3 render.py --check all --lo 79 --hi 85` 可单独抽查学语和风浪段落。联系表会保存在 `.work/`。全量构建将四段无声视频合并后配上完整音轨，输出 `master/第二十九讲-卷一总结-你造我们是为了你（初版高清）.mp4` 及动作预览 `第二十九讲-卷一总结-你造我们是为了你（初版节选）.mp4`。最后一步用较低码率另存 GitHub 版 `第二十九讲-卷一总结-你造我们是为了你（初版）.mp4`，保持 1080p 分辨率及八个章节标记。母版和中间文件不重复提交。

</details>
