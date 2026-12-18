# 制作手册

## 视觉与动作

原件在 assets/film.js、show.js、direct.js、studio.png、icons.js。以实际组件为准。以下为香槟金示例，实际按所选主题渲染。背景 #0b0b0c，倾斜暖灰椭圆光带随时间极慢漂移，右上轻微奶白散光。正文 #faf9f6，次级 #bcbab7，强调 #f7d6b2。Inter 与思源黑体 / Noto Sans CJK SC。章节栏 26 px，中心 y=63，下划线 120×3 在 y=93 用 520 ms 滑动；主体 y=148–865；字幕居中 y=976，48 px 粗体，108 ms 淡入、9 px 提升、底部渐暗。勿加第二组大字幕。

保留 glass 的暗底、17 px 局部背景模糊、双层渐变亮边、下落软影，主卡圆角 34–45。原点移入、旋转、漂浮和反光分层。弹簧位移 1−exp(−11.5t)×(cos(10t)+1.15sin(10t))。400 ms 左右的离场渐缩配合新层横移、微旋转与回弹。连续逻辑沿用同一对象；不要每句话切一次页。让指针先接近，按下后再改变音符、滑块或高亮。工具控件、选区、灯光、播放线、键入和行勾选要对上话里的动词。避免把原有微动效替换成整图推拉。

开头可用 intro 的三张真实器材卡聚合、播放胶囊、反问、AI 脉冲、矩阵和穿越。实录不匹配可拆 hook 和 matrix。字短、左对齐、两行，关键词用暖色。保留器材图与真实音乐操作，不要把教学做成抽象海报。跨领域用同材质的实际物件九宫格（正方形等分，无文字边框），并将开场播放条、图标和界面改成有关操作。

## 出片步骤

从技能包拷贝 assets、scripts 到本期独立工程。不要在已安装目录改当期文案。需要 Python 3、numpy、scipy、Pillow、playwright，FFmpeg/ffprobe、Chromium 和上述字体。缺浏览器时安装 playwright chromium 或指向可执行文件。Linux 无浏览器时也可在本期工程 npm install @sparticuz/chromium@131.0.1 后执行 export CHROME=$(node -e 'require("@sparticuz/chromium").executablePath().then(console.log)')。

1. 读 assets/spans.json 了解镜头类型与原动画秒域。下例只演示格式。用真实录音和校对时码写 plan.json。所有相对路径相对于 plan.json。
2. 运行 python -B scripts/render.py plan.json proof --proof。查看每镜头开头、中间、后段和 visible.txt，核对每一条可见文案，长文案分行、缩短或调整控件。额外查进出场、快速连点、字幕极值和最后一帧。切勿把示例标题、旧歌名、旧计数、文件路径、产品版本或预约口令带进新片。
3. 运行 python -B scripts/render.py plan.json work。每次用空的新目录。这是内部中间工程，继续按 audio.md 生成 Final.mp4 及所选分轨（全选五份，关闭配乐和音效三份）。所有轨道从零开始。原声末尾最多补不足一帧以对齐，每帧 800 个采样。检查 ffprobe、全片解码、所选音轨非预期静音和削波，必要时临时叠原声检查，检查文件不可交付。

```json
{
 "theme":"c06","voice":"take.m4a",
 "chapters":["动机","操作","结果"],
 "words":[[0.1,1.95,"我只想改一个音"],[2.1,5.4,"选中它，往上拖两个半音"],[5.7,8.1,"其他声部完全没动"]],
 "mute":[],
 "scenes":[
  {"at":0,"chapter":0,"kind":"hook","copy":{"AI 音乐":"这首歌","超级大革命":"只改一个音","音乐制作":"编曲"}},
  {"at":2,"chapter":1,"kind":"midi","dir":-1},
  {"at":5.6,"chapter":2,"kind":"point","title":["其他声部","保持原样","修改结果"],"art":3,"fx":[[0.08,"lock"]]}
 ]
}
```

## 字段和镜头选择

- voice 是用户实录路径。words 为起止秒与字幕，或改用 srt 指向校对过的 UTF-8 SRT，二选一。chapters 为 1–6 个短章名。scenes 从 at=0 严格递增，chapter 从零开始，末镜头到音频末尾。秒数尽量贴 1/60 网格。按内容分配时长，避免极端拉伸，必要时拆镜或改 assets/direct.js 的局部时钟。dir 可置 -1，cut 为 true 时直切。
- intro、hook、matrix 需提供 copy 对照表。intro 还要替换“以后，还叫”“AI 音乐吗？”“一个问题”和 AI 节点。任何镜头都能用 copy 精确映射原字符串。复杂界面、动态数字、打字字符串及时间轴请直接在工程副本里改源码，改好可设 customized 为 true。检查原代码中所有固定文字，未提的删去。不要把文章当可执行代码。
- point、steps、agent 用 title 三元组（上行、下行、短标签），可选 detail、size。point 用 art 选 0–8 的器材。steps 用 labels 列 1–3 个步骤及可选 icons。agent 用 heading、action、labels 1–3 项。map、recap 需 5 个 labels，dilemma 需两个。recap 内的五段目标界面和按钮同步换新，只有操作吻合才用。
- codex 可给 reply 和 code（3 组操作名与短代码的二元组）。suno、tracks、files、midi、velocity、timbre、compare、transfer、split、rebuild、gallery、splice、desk、pedal、equalizer 是原生工具组件。splice 可给 query，别加商标。question、fan、invite、comment、course 都有原片特定文案，按需换。读 show.js 和 film.js 确认镜头要表达的行为再选。新界面沿用 shell、surf、glass、pop、cursor、sp 和同样的边距字号。
- images 是顶层的键到图片路径映射，镜头 sheet 可引用新九宫格键。still 的 image 引用单图键。footage 的 source 指视频，offset 指开始秒，保持原速和比例，不带源音频。优先输入高清无水印画面。证据页不遮住关键控件。
- listen 的 label、可选 tag、source 和 offset 决定播放器，波形采自指定音频，自动静音效。spectral、signal、output 的 source 和 offset 指向至少 8 秒的实测片段，用多分辨率 STFT、对数频轴、双声道峰值和移动游标。没有源音频就换镜头，不能拿示意波形冒充结果。
- mute 用秒对指定必须静音的窗口，包括所有试听。音效按原镜头动作时间缩放触发，默认降低 16 dB 再做尖峰控制及语音避让。fx 可逐镜覆盖，空数组即无新声音；要切断尾音用 mute。每项是镜头内进度 0 到小于 1 和声音名。tap 点选、lock 吸附、keys 打字、swipe 翻页、zoom 聚合、pop 回弹、glass 玻璃确认、motor 推子、dust 散开。不要每句加提示音，单独校准短动作的峰值时间。原片之外的新动作要按画面设计。

## Cash-Article-2-Video 配色预览

九款取自 https://coolors.co/palettes/trending 访问时页面前九组，按展示顺序固定，不代表全站累计点赞排名。assets/coolors.json 存原色、英文示范、各颜色用途；assets/themes.json 为常规场景映射，保留深底对比，浅色方案在封面使用深字。历史方案保留。品牌名严格写 Cash-Article-2-Video。模板选择图及品牌讲解默认只用英文，不用音乐素材。运行 python -B scripts/palette_grid.py preview.jpg 重建 4320×2430 预览。
镜头 editor 直接调用图中动态视频剪辑模板，theme 取 c01–c09，例 {"at":0,"chapter":0,"kind":"editor","number":"01","title":["Import an","article."],"showCaption":true}。仅为纯封面无口播时可隐藏字幕。默认用 assets/reelcue.png 的 ReelCue Studio 英文界面演示。可在 images.reelcue 指定实际剪辑画面。其他选题沿用剪辑动效，文案和素材按本期讲解更换，切勿把预览文案或音乐测试图带进无关主题。

## 限时预览

仅在用户选 Demo 时执行。以独立目录和计划副本工作。保留原始音频、校对稿、媒体及全片时间轴不变。以 60 fps 整帧确定开始时间 T 和时长 D。15 秒为 900 帧或 720000 个 48 kHz 采样帧，20 秒为 1200 帧或 960000 个采样帧。源片更短时先说明，按实际长度预览并标实长，不填黑、不拉伸。

1. 用 FFmpeg 从完整干声仅提取 [T,T+D) 的音频，在 48 kHz 下按样本裁剪，重设时间戳。示例为前 15 秒，ffmpeg -i Voice.wav -af "aresample=48000,atrim=start_sample=0:end_sample=720000,asetpts=PTS-STARTPTS" -c:a pcm_s24le preview.wav。
2. 只编排该窗口，plan.json 指向 preview.wav。将原字幕、素材偏移、静音区、动作与声音按窗口截取并平移到零。首镜从 0 开始，末镜结束于 D。跨界镜头对齐实际媒体位置，合并过短的尾镜。结尾不补虚假总结。保留选定主题和授权的音轨。
3. 只对短计划执行 render.py、所需声音制作和 finalize.py。选择配乐时 ReelCue 也只做这段，选择否时仅带口播。临时 Final.mp4 改名为对应 Demo 文件，检查时长、可解码性和音画同步。预览阶段用这里的单文件交付替代全片交付清单。不得覆盖完整版目录。
