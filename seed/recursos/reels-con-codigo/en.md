---
title: "Reels made with code: tools, 6 prompts and how to connect Instagram"
summary: "How I make 3D reels with Claude Code and raea without spending video credits, how to connect your Instagram and how to analyze your own reels. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
Is editing taking all your nights? I didn't use any video generator in these reels: the characters, the places and the text are **code written by Claude Code** that my computer turned into video with **raea**. Here are the tools and the prompts, ready to copy.

> **Where the figures come from.** Office reel: the 46 reels are the ones I logged between November 26 and December 23, 2026. Gym reel: on December 26, 2026 I had 27 reels scheduled, and the Christmas one reached 76,510 views in about 16 and a half hours. "Zero tokens" and "not one video credit" refer to **these two** reels: Claude does spend text tokens to write the code, and the voice comes from ElevenLabs.

## The tools

| Tool | What it does | Cost |
|---|---|---|
| **Claude Code** | Writes the script and the scene code, and reviews the result | Paid Claude plan |
| **raea** | Turns that code into video with your graphics card | Free |
| **ElevenLabs** | Provides both characters' voices | Depends on your plan |
| **ffmpeg** | Joins the audio and gets the file ready for Instagram | Free |
| **Local transcriber (Whisper)** | Gives the exact second of every word | Free |
| **Publishing panel** | Schedules the reel and answers the comments | Mine is my own; below I explain how to connect Zernio, with 2 free accounts |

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

## Connect your Instagram to Claude

This lets Claude read your numbers and, if you approve it, schedule your reels. I publish with my own panel and use **Zernio** to read the metrics. Zernio is the route you can copy without coding anything.

1. Switch your Instagram to a **professional** account (creator or business). It doesn't work with a personal account.
2. Create your Zernio account and connect your Instagram there. The first 2 accounts are free (price checked on December 26, 2026).
3. Open the terminal and paste this command:

```
claude mcp add --transport http zernio https://mcp.zernio.com/v2/mcp
```

4. Open Claude Code, type `/mcp`, pick **zernio** and approve access in the browser. You don't have to paste any key.
5. Paste this prompt to check that everything works:

```
Use the Instagram connector I just installed. In this first session you will only read: don't publish, reply to or delete anything.
1. Tell me which account got connected and confirm that it is [@youraccount].
2. Show me my last 5 reels with date, views, likes, comments, saves and shares.
3. List what you can do with this connector and what you can't.
4. Write these rules in RULES.md:
   - Before publishing, scheduling or replying, show me the video, the text, the date and the time, and wait for my yes.
   - One yes covers a single post.
   - Never write my keys in a file or in the chat.
   - If a figure is missing, say so. Don't make it up.
```

To answer comments with an automatic message, Zernio has a feature called **Comments to DM**: you choose the word and the message people get when they comment it.

=> [Create a Zernio account](https://zernio.com/signup)

=> [Official connector documentation](https://docs.zernio.com/mcp)

## Analyze your own reels

This is the step that decides how the next video opens. With the connector ready, paste this:

```
Analyze my last 15 Instagram reels that have been up for more than 24 hours.
1. Make a table with date, first line, length, views, average watch time, saves and shares. Mark which ones are trial reels and compare them separately. If a figure is missing, write "no data".
2. Sort them by views and take the top 3.
3. Tell me what those 3 share that the others don't: how they open, what they talk about, how long they are and what is on screen in the first second.
4. Tell me what the bottom 5 have in common.
5. These are 15 videos, not proof: write each pattern as a hypothesis and say which figure supports it.
6. End with three short lists: what I repeat, what I stop doing and what I test in the next reel.
Save everything in analysis.md with today's date and read it before writing my next script.
```

**What came out for my account on December 26, 2026:** the three most viewed reels had 76,510, 10,491 and 6,736 views, and all three opened with an everyday annoyance: videos you can't find, five apps every morning, lost hours. That's why the gym reel starts with a phone that won't stop buzzing. It is a clue from 15 videos, not a rule: the next analysis may change it.

## What you should know

- **The first time is slow.** Building the characters and the places takes the longest; after that you reuse them.
- **You need a graphics card** with DirectX 12 or Vulkan, or a Mac with Apple Silicon.
- **Don't publish without looking.** I approve the script and watch every video before it goes out.
- **Trial reels** are shown first to people who don't follow you. If your account doesn't have the option, publish only version A.
- **raea changes fast:** version 0.2.0 came out on December 13, 2026. If something doesn't match, ask Claude to read the installed documentation.
