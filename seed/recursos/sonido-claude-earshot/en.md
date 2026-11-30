---
title: "Give Claude ears: the sound workflow behind my reels"
summary: "Claude edits well but can't hear, which is why your videos sound bad. The 3 pieces I use in every reel: earshot so it can listen and measure, effects on every cut and ElevenLabs music with ducking under the voice. Commands, the ffmpeg mix and the prompt for Claude Code. Read the full guide here; the PDF (in Spanish) downloads with your free account."
---
Claude edits videos very well, but it can't hear: it picks effects and music without listening to them, and that's why the audio comes out wrong. This is the workflow I use in all my reels to fix it. It has three pieces: **earshot** so Claude can listen, an **effects bank** that puts a sound on every cut and **ElevenLabs music** that ducks on its own when you speak.

**Before you start:** you need Claude Code, Python 3.10 or later and ffmpeg. earshot is free and open source (MIT license). ElevenLabs music spends credits from your account.

=> [earshot on GitHub](https://github.com/Leonxlnx/earshot)

## The 3 pieces

| Piece | What it does | Cost |
|---|---|---|
| earshot (ears) | Listens to the audio, measures it (loudness, peaks) and tells Claude whether a sound fits | Free |
| Effects bank | 252 code-made effects; Claude puts a whoosh on every cut and a hit on every entrance | Free |
| ElevenLabs music | AI-made background music, mixed under the voice with ducking | ElevenLabs credits |

## Step 1. Install earshot

In the terminal (the name `earshot` on PyPI belongs to another project, which is why you install it from GitHub):

```
pip install torch --index-url https://download.pytorch.org/whl/cpu
pip install "earshot[listen,mcp] @ git+https://github.com/Leonxlnx/earshot"
earshot doctor --fetch
```

The last command downloads the listening models (around 1.1 GB). Then, inside Claude Code:

```
/plugin marketplace add Leonxlnx/earshot
/plugin install earshot@earshot
```

With that, Claude has the earshot skills and its MCP server.

## Step 2. Make Claude listen before deciding

These are the commands I use most. Claude runs them on its own when it has the skill:

| Command | What it's for |
|---|---|
| `earshot measure audio.wav` | Loudness (LUFS), peak and range |
| `earshot describe musica.mp3` | What kind of sound or music it is and its mood |
| `earshot timeline reel.mp4` | What is playing at each second of the video |
| `earshot rank "a soft whoosh" folder/` | Picks the best sound in a folder |

**Golden rule:** Claude should never tell you "it sounds good" without an earshot measurement behind it.

## Step 3. Effects on every cut

The earshot bank brings 252 effects stored as code (they are not recordings). You build a kit for your video and render it:

```
earshot kit init --preset crisp -o audio/kit.json
earshot kit render audio/kit.json --out audio/kit
```

Presets: `calm`, `crisp`, `minimal` and `launch`. I use `crisp`: a whoosh on cuts, a hit (land) when something comes in, a tick while typing and a pop on whatever appears. In SonidoClaude that was 75 effects placed on their frames.

## Step 4. ElevenLabs music with ducking

1. Generate the music in ElevenLabs Music. The prompt I used:

```
Instrumental background bed for a tech explainer reel, 55 seconds. Dark, modern, minimal electronic with a soft pulsing sub bass, warm analog synth pad and light crisp percussion, steady 100 BPM, confident and curious mood, no vocals, no big drops, no lead melody that competes with a voice; gentle build in the last 10 seconds and a clean ending.
```

2. Make two takes and ask Claude to compare them with `earshot describe`: keep the one that doesn't compete with the voice.
3. Mix it under the voice with ducking (the music lowers on its own when you speak). This is the mix I use with ffmpeg:

```
ffmpeg -i voz.wav -i efectos.wav -i musica.mp3 -filter_complex "[0:a]asplit=2[v][sc];[2:a]volume=-10dB[m0];[m0][sc]sidechaincompress=threshold=0.03:ratio=2:attack=40:release=450[m];[v][1:a][m]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5[a]" -map "[a]" mezcla.wav
```

That leaves the music at -10 dB and, when you speak, it drops about 6 dB more (measured on my reel). If it feels loud, try `volume=-13dB`.

## Step 5. Check the loudness before delivering

```
earshot measure mezcla.wav
```

Aim for around **-14 LUFS** and a peak below **-1 dBFS**. My latest reel came out at -14.2 LUFS with a -1.8 dBFS peak.

## The prompt for Claude Code

Paste this into Claude Code, with your video and your voice in the project folder:

```
I have a video and its voice track in this folder. Add sound with earshot:
1. List every cut, every element that comes in and every text being typed, with its second.
2. Build an earshot kit with the crisp preset and place a whoosh on every cut, a land on every entrance and ticks while typing.
3. Mix the voice, the effects and the background music (musica.mp3) at -10 dB with sidechain ducking under the voice.
4. Normalize to -14 LUFS with the peak below -1 dBFS.
5. Before telling me it's ready, measure the mix with earshot measure and earshot timeline and give me the numbers.
```

## What you should know

- The effects in the bank **are generated with code**, they are not real recordings. If you need recordings, look for licensed banks and check each license.
- earshot measures and describes, but it doesn't replace your ears: **listen to the final result** before publishing.
- Figures as of Nov. 28, 2026: earshot had 5,954 stars on GitHub and its version 1.0.0 came out on Nov. 20, 2026.
