# Cash-Article-2-Video

[English](README.md) · **简体中文** · [MIT 许可证](LICENSE)

把一篇 X 长文、推文串或草稿做成带口播和字幕的教学视频。先挑一个值得讲的选题，确认口播稿，再看 15 秒或 20 秒样片。风格满意后继续做全片。

![九套配色与 ReelCue Studio 工作台](assets/palettes.jpg)

## 快速开始

把仓库克隆到智能体的技能目录。使用默认目录的 Codex 用户可以在终端运行下面的命令。

```bash
git clone https://github.com/bmz404/Cash-Article-2-Video.git ~/.agents/skills/cash-article-to-video
```

新开一个对话，附上文章链接或正文，发送下面这句话。

> 使用 $cash-article-to-video，帮我把这篇长文做成抖音教学视频。先列出选题，推荐一个，然后等我选。

第一步只需要文章。如果链接无法读取，可以直接粘贴正文。

## 从文章到成片

1. **选题和定稿。** 只围绕一个方向，按你的说话习惯写好开头、实操步骤和结尾。
2. **确定口播。** 上传自己的录音，或确认使用支持的 AI 配音。字幕和剪辑跟随实际语速、停顿和临场改词。
3. **选配色和素材。** 从 01–09 选一套配色，也可以自带色卡。上传需要展示的视频或图片，素材未齐时可先预留展示卡片。
4. **决定是否配乐和加音效。** 选择 [ReelCue](https://github.com/bmz404/ReelCue) 配乐时，建议上传一段最接近目标风格的音频，帮助判断情绪、律动和音色。参考音频不会混入成片。
5. **选择制作范围。** 直接生成完整版，或先看 15 秒、20 秒样片。选择样片后会停下来等你审片，确认后才生成完整版。

## 交付文件

| 文件 | 内容 |
| --- | --- |
| **Final.mp4** | 带字幕和所选声音的完整成片 |
| Video.mp4 | 同画面的无声视频 |
| Voice.wav | 独立口播 |
| SFX.wav | 可选的音效 |
| Music.wav | 可选的配乐 |

默认横屏 1920 × 1080，60 帧每秒。所有轨道从 00:00 对齐。关闭配乐和音效时只交付前三项。样片阶段只提供一个可直接播放的 MP4。

## 本地渲染

智能体会在独立工作目录编排时间线并执行脚本。准备 Python 3.10 或更高版本、FFmpeg 和 ffprobe、Chromium、Inter 和 Noto Sans CJK SC 字体。在仓库根目录的 Python 虚拟环境中运行以下命令，验证能否生成九宫格。

```bash
python -m pip install -r requirements.txt
python -m playwright install chromium
export CHROME="$(python -c 'from playwright.sync_api import sync_playwright; p=sync_playwright().start(); print(p.chromium.executable_path); p.stop()')"
python -B scripts/palette_grid.py preview.jpg
```

生成九宫格无需付费账号。已安装 Chromium 时可把 CHROME 指向可执行文件，并确保渲染进程能读取该变量。

真人录音需要对应的时间码字幕或语音识别工具。使用可选的 ElevenLabs 配音时，在环境变量里设置 ELEVENLABS_API_KEY 和 ELEVENLABS_VOICE_ID。请勿提交密钥和个人素材。第三方服务可能收费。ReelCue 需单独安装，由智能体根据画面编写配乐。

[工作流程](SKILL.md) · [制作手册](references/production.md) · [声音与交付](references/audio.md)

## 许可与致谢

本项目采用 [MIT 许可证](LICENSE)，免费开源。[Lucide 图标](assets/Lucide-LICENSE.txt) 保留原许可声明。配色取自 [Coolors Trending](https://coolors.co/palettes/trending) 的页面快照。工作台示例来自 [ReelCue Studio](https://github.com/bmz404/ReelCue)。请使用你有权使用的素材和声音。
