---
title: "Reels made with code: the tools and the 6 prompts"
summary: "How I make 3D reels with Claude Code and raea without spending video tokens. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
Is editing taking all your nights? I didn't use any video generator in this reel: the characters, the office and the text are **code written by Claude Code** that my computer turned into video with **raea**. Here are the tools and the prompts, ready to copy.

> The 46 reels in the video are the ones I logged in my production record between November 26 and December 23, 2026. "Zero video tokens" refers to **this** reel: Claude does spend text tokens to write the code, and the voice comes from ElevenLabs.

## The tools

| Tool | What it does | Cost |
|---|---|---|
| **Claude Code** | Writes the script and the scene code, and reviews the result | Paid Claude plan |
| **raea** | Turns that code into video with your graphics card | Free |
| **ElevenLabs** | Provides both characters' voices | Depends on your plan |
| **ffmpeg** | Joins the audio and gets the file ready for Instagram | Free |
| **Local transcriber (Whisper)** | Gives the exact second of every word | Free |
| **Publishing panel** | Schedules the reel and answers the comments | Mine is my own; use whichever Instagram automation tool you prefer |

=> [See raea on GitHub](https://github.com/shinyobjectz/raea)

=> [Step-by-step guide to install raea](https://comunidad.andresgomez.store/recursos/raea-render-gpu?lang=en)

## How it all connects

1. **Script:** Claude writes it and you approve it. This step matters most.
2. **Voice:** it is recorded first, because everything else follows it.
3. **Film:** Claude writes the scenes in React and raea draws them.
4. **Review:** a sheet of frames before the full render.
5. **Two versions:** one for your profile and one as a trial reel.
6. **Publishing:** you schedule it and set up the reply to the keyword.

## Prompt 1. Set up your studio

```
I want to set up a studio on this computer for making reels with code.
1. Check whether I have raea, ffmpeg and Python. For anything missing, tell me what it is and where it comes from, and ask before installing it.
2. Create this structure for each reel: ref/ (reference), audio/ (voice, effects, music), film/ (the React film), cover/ and guide/.
3. Create a RULES.md file with my brand: colors [your colors], typeface [your font], account [@youraccount] and my fixed rules.
4. Every time I correct you, write it down in RULES.md so the mistake is not repeated.
5. Finally, render a 3-second test and show me one frame.
```

## Prompt 2. The script

```
Write the script for a 45-second vertical reel about [topic] for [audience].
- The first line names a real pain, not a benefit. 12 words at most.
- It is a dialogue between two characters: [me] and [my assistant]. Short lines, the way people talk.
- Every figure has a source. If you can't verify it, leave it out.
- Close with a single action: "Comment [WORD]".
Give me two different hooks for the two versions and, for each line, what is on screen.
Don't produce anything until I approve.
```

## Prompt 3. The 3D film

```
Make the film in raea (React + TypeScript), 1080×1920 at 30 fps, with the approved script and audio/vo.wav.
- Transcribe the voice with word timings and cut the scenes on those timings, not by eye.
- 3D characters made of simple shapes: separate head, body and arms so they can be animated. The mouth opens with the volume of the voice.
- A lit place: an office at night, a window with a city, one warm light, one cool light, and depth of field.
- Change the shot on every line: wide, medium, close-up and three-quarter.
- Each card explains what is being said and moves with the voice.
Before the full video, render 12 frames on a single sheet and show them to me.
```

## Prompt 4. The captions

```
Add word-by-word captions to the film.
- Use the script text and only the timings from the transcription, so there are no spelling mistakes.
- 22 characters per line at most, bold type of 70 px or more, and the key word in my color.
- They must not cover the face, the cards or Instagram's buttons.
- A small label that says who is speaking.
```

## Prompt 5. The trial version

```
Make version B of the same reel to publish it as a trial reel. It has to be really different:
1. Another spoken hook and another cover.
2. Some stretches at 1.1x and others at 0.9x, without changing the pitch of the voice.
3. The scene mirrored, but never the text or the logos.
4. Another typeface and another text color.
5. A 1.15x push-in on some shots.
Generate both from the same file with one variable, without duplicating the film.
```

## Prompt 6. The review

```
Review the finished video as if you hadn't made it and give me a list of faults:
- One frame per second: is any text cut off, covered or smaller than 40 px?
- Is the closing word huge and still for at least 1.5 seconds?
- Does the character talk until the end, or does it freeze?
- Volume at -14 LUFS and music at least 15 dB below the voice.
- Does every figure on screen have a source?
Fix what fails and also tell me what you could not check.
```

## What you should know

- **The first time is slow.** Building the characters and the office takes the longest; after that you reuse them.
- **You need a graphics card** with DirectX 12 or Vulkan, or a Mac with Apple Silicon.
- **Don't publish without looking.** I approve the script and watch every video before it goes out.
- **Trial reels** are shown first to people who don't follow you. If your account doesn't have the option, publish only version A.
- **raea changes fast:** version 0.2.0 came out on December 13, 2026. If something doesn't match, ask Claude to read the installed documentation.
