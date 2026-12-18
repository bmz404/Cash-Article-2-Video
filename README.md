# Cash-Article-2-Video

**English** · [简体中文](README.zh-CN.md) · [MIT License](LICENSE)

Turn an X article, thread, or draft into a narrated tutorial. Pick one idea, approve the script, and review a 15- or 20-second cut before committing to the full video.

![Nine color themes with the ReelCue Studio workspace](assets/palettes.jpg)

## Try it

Clone the project into your agent’s skills directory. For Codex with the default home directory, run the following in a terminal.

```bash
git clone https://github.com/bmz404/Cash-Article-2-Video.git ~/.agents/skills/cash-article-to-video
```

Open a new session, paste your article, and ask:

> Use $cash-article-to-video. Suggest distinct tutorial topics, recommend one, and wait for me to choose.

The first step only needs the article. If the agent cannot open the link, paste the full text. The included instructions are written in Chinese. The agent follows your conversation language. Specify the narration language if it differs.

## From article to final cut

1. **Pick the lesson.** Choose one topic. Review the hook, practical steps, and closing line in your own speaking style.
2. **Set the timing.** Upload your recording or approve a supported synthetic voice. The recorded words and pauses drive the captions and edits.
3. **Choose the look.** Pick a palette from 01–09 or provide your own colors. Upload the clips and images viewers should see, or reserve space for later inserts.
4. **Choose the sound.** Opt into an original [ReelCue](https://github.com/bmz404/ReelCue) score and motion-synced effects. A short reference clip helps communicate energy, groove, and texture. It stays out of the final mix.
5. **Review or render.** Choose the full video, a 15-second demo, or a 20-second demo. A demo stops for feedback. Approve it to continue with the full edit.

## Files you receive

| File | Contents |
| --- | --- |
| **Final.mp4** | Captioned H.264 video with the selected audio mixed in |
| Video.mp4 | The same picture with no audio stream |
| Voice.wav | Narration |
| SFX.wav | Optional sound effects |
| Music.wav | Optional score |

All tracks start at 00:00. The default canvas is 1920 × 1080 at 60 fps. With both sound options off you get the first three files. A preview returns a single playable MP4.

## Rendering locally

The agent prepares the timeline and runs the tools in a separate working directory. Use Python 3.10+, FFmpeg with ffprobe, Chromium, Inter, and Noto Sans CJK SC. From the repository root, run this smoke test in a Python virtual environment.

```bash
python -m pip install -r requirements.txt
python -m playwright install chromium
export CHROME="$(python -c 'from playwright.sync_api import sync_playwright; p=sync_playwright().start(); print(p.chromium.executable_path); p.stop()')"
python -B scripts/palette_grid.py preview.jpg
```

This generates the nine-theme preview without a paid account. If Chromium is already installed, set CHROME to its executable instead. Keep that setting available to the rendering agent.

For recorded speech, provide timed captions or an available transcription tool. Optional ElevenLabs synthesis uses ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID from your environment. Keep credentials and personal media out of the repository. External providers may charge fees. ReelCue is installed separately and requires a compatible agent to arrange music.

[Agent workflow](SKILL.md) · [Rendering guide](references/production.md) · [Audio guide](references/audio.md)

## License and credits

The project is free and open source under the [MIT License](LICENSE). [Lucide icons](assets/Lucide-LICENSE.txt) retain their own notices. The palettes are based on a snapshot of [Coolors Trending](https://coolors.co/palettes/trending). The workspace preview uses [ReelCue Studio](https://github.com/bmz404/ReelCue). Use media and voices you have permission to use.
