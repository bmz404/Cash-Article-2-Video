# 配音、配乐和分轨

## 定稿转声音

优先使用用户已有、可合法使用的音色。提供者不固定。已连接的 HeyGen、Cartesia 等工具仅在实际支持纯音频并有授权时使用，取回无音乐的单人声，转写后走通用录音路径。没有连接不要声称已接通。内置 ElevenLabs 适配器使用 /v1/text-to-speech/{voice_id}/with-timestamps，只向服务发送批准的文本。不要把密钥贴进对话、工程或日志。用户在自己的环境设 ELEVENLABS_API_KEY、ELEVENLABS_VOICE_ID，模型可用 ELEVENLABS_MODEL 覆盖。没有配置时可选已授权连接、用户上传配音或离线试音，不得自动换成机械声。

将定稿拆为字幕短句，按序写 UTF-8 approved.json，如 ["只改一个音。",{"pause":3},"其他声部保持原样。"]。不要加入场记和括号提示。连续多句一次合成，在 pause 处留精确空档。执行 python -B scripts/voice.py approved.json audio --provider elevenlabs。取 audio/take.wav 与 timing.json。音色或词句变更注意不要重复扣费。服务失败先检查是否已有有效的返回文件。无授权不重试付费请求。离线校时可用 pip install espeakng-loader 后 --provider preview，中文机械声仅供预览且需标明，不能默认作商业成品。

把 timing.json 的 voice、words、mute 合入 plan.json，按 plan 文件位置调整相对路径。核对转写和实际发音，words 为空或时钟漂移时对生成文件重新 ASR。实录或其他配音可用与音频对应的 srt，保留源录音。不要截掉字头字尾。试听源另存，勿混进口播。支持原声中已包含示例的情形，先说明隔离限制。现场录屏音频默认不导入。特殊源音频的归属按用户明确要求处理。

## 配乐参考（可选）

仅在选择配乐时使用。参考音频单独保存，记录用户指定的时间段、偏好和不想保留的特征。无法读取时如实说明，允许换文件或用文字描述。没有参考时按视频内容与用户偏好设计，不强制补传。

用户选定 Demo 或完整版后，先试听或分析指定段落，再给 ReelCue 写本片配乐要求。说明听感和依据，包括情绪与紧迫感、律动与听感快慢、鼓点密度与重音、低频力度、主音色、铺垫与爆发位置。检查半速与倍速听感，不能只匹配 BPM。将这些特征对应到本片的钩子、操作演示、关键结果与留白，避开口播。按同等听感音量对比参考与成品，检查推进感、重拍和音色是否符合要求。不能实听时说明验证范围。短样获批后，完整版沿用确认过的风格和参考段落。

参考文件只用于分析，不直接混入视频或任一交付轨，不采样或照搬旋律。用户拒绝配乐或只选音效时跳过本节。

## 制作和交付

选定范围后执行。Demo 只处理指定时长并仅交付合成预览，按制作手册「限时预览」执行。第 3、4 步仅用于已选配乐的项目。

1. plan.json 需要 theme，优先使用 c01 至 c09，编号与九宫格一致。gold、blue、green、white 保留旧工程兼容。assets/themes.json 按背景、环境光、左光、右光、强调、渐变终色、亮面、面板、边光排列，每项六位小写十六进制，不带井号。改自定义色时在工程副本增加键，保留 gold 为颜色映射基准。珍珠白为深底银白高光。不要给实拍素材、实测频谱或状态灯整体染色。
2. 按制作手册执行 render.py，输出到内部 work，包含 Video.mp4、Voice.wav 和内部 cues.json。仅 sfx=true 时生成 SFX.wav。用户拒绝两项时设 sfx=false，无配乐时跳过第 3、4 步，直接执行第 5 步。Voice 以最终干声为准，仅重采样至 48 kHz 和补齐帧末不足 1/60 秒。先看样帧和动作表，按开场、讲解、证据、收束写配乐方案。
3. 找已安装的 ReelCue / RealQ，或取 https://github.com/bmz404/ReelCue 的完整副本，读取其 SKILL.md、references/tools.md、references/production.md，按需安装依赖。已验证 arrange 接口的版本为 35b07ed1bdf0af8915227f2a909de0b1c160292e。以 work/Video.mp4 为画面，Voice.wav 作为对白参考，cues.json 给出章节、动作、speech 和 mute。由 Agent 按 ReelCue 为本片单独编写并运行原创配乐脚本，依据内容推进、落点、留白和结尾设计音乐；素材需可用。不要假定 ReelCue 有一键作曲 CLI。不得复用固定配乐、采样参考曲、内嵌人声或重复混入音效。内部保留与画面等长、尚未避让口播的独立 raw-score.wav。按本任务的成片和分轨交付约定覆盖 ReelCue 默认混音交付。
4. 执行 python -B scripts/deliver.py work raw-score.wav /实际路径/ReelCue/scripts delivery。调用 ReelCue 的 duck_for_dialogue 和 insert_hard_stop，在口播下平滑降低配乐，在试听前淡出并严格留白。音乐超过一帧的长度差须回编曲处理。核对语音 / 音效 / 音乐各自独立，检查同一零点、每帧 800 个样本、峰值和静音区。内部临时叠听，留足总线余量，确保音乐支持情绪而且字头听得清。无实听条件就说明。任何依赖缺失先恢复，仍阻塞则交付可用部分并点明，不补伪造文件。

5. 所有分支都必须合成完整成片。含配乐时运行 python -B scripts/finalize.py delivery --music --sfx。只配乐去掉 --sfx。无配乐时运行 python -B scripts/finalize.py work，若仅配音效再加 --sfx。以实际已选的独立音轨混合一次，保持原始文件不变。默认复制无声视频流，音频为 48 kHz 立体声 AAC，峰值限幅。检查字幕同步、片尾、试听留白和对白清晰度。需要试听原声且用户已提供可用素材时，将其只放入最终混音相应窗口，不污染其他分轨，缺失时说明。不得将分轨或静音画面称为完整成片。
6. 仅在完整版交付时，第一项始终是 Final.mp4，其次为 Video.mp4、Voice.wav、所选 SFX.wav、所选 Music.wav。完整方案共五个独立文件，关闭配乐和音效时共三个。cues.json 等过程文件仅供内部使用。
