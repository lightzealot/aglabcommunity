---
title: "3 free video editors so you stop editing blind with Claude"
summary: "How to connect OpenChatCut, OpenFilm and HyperFrames to Claude Code so you see every cut before exporting and fix it by hand. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
You change one caption and have to wait for the whole video again. Meanwhile, you usually can't see a single cut. The fix isn't dropping Claude: it's giving it an **editor with a timeline** where you see what it does and correct it by hand.

> Source: each project's official GitHub README, checked on December 25, 2026. Stars, versions and plans may change.

## Which one is for you

| Editor | Use it for | License | Stars |
|---|---|---|---|
| **OpenChatCut** | Talking videos and interviews: pauses, repetition and captions. | AGPL-3.0 | Over 3,800 |
| **OpenFilm** | Videos made from scratch with Claude, watched live. | MIT | Over 11,300 |
| **HyperFrames** | Motion graphics, titles and animated charts. | Apache 2.0 | Over 113,000 |

**Not sure which one?** If you film yourself talking, start with OpenChatCut. No footage? OpenFilm. Want animation? HyperFrames.

## Before you start

- **Claude Code** installed and signed in.
- **Node.js 24**: it covers all three. (OpenFilm needs 22.2 or later and HyperFrames 22.19 or later.)
- **FFmpeg**, needed by OpenFilm and HyperFrames when you use them from Claude Code.

If you don't know what you have installed, paste this into Claude Code:

```
Check whether I have Node.js 24 and FFmpeg installed on this computer.
Tell me which version of each I have. If something is missing, explain how
to install it and ask for my permission before doing it.
```

## 1. OpenChatCut: cut talking videos

An open-source editor with real tracks. It transcribes your video, removes pauses and mistakes from the text, and adds captions that avoid covering the speaker. Every change can be undone.

**Step 1. Install it.** Download the app for Windows, Mac or Linux:

=> [Download OpenChatCut](https://github.com/0xsline/OpenChatCut/releases/latest)

These are early builds. The Mac one isn't signed yet, so your system may ask you to approve it the first time.

**Step 2. Teach it to Claude.** In your terminal:

```
npx skills add 0xsline/OpenChatCut
```

Then open OpenChatCut, go to **Settings → MCP** and keep that page in view: it shows the connection address and token. In Claude Code, type `Set up OpenChatCut` and it walks you through it. If you'd rather do it by hand, run this command, replacing `<TOKEN>` with yours:

```
claude mcp add --transport http -H "Authorization: Bearer <TOKEN>" openchatcut http://localhost:5199/api/external-mcp/mcp
```

**Step 3. Edit.** Open OpenChatCut, create a project, import your video and leave it open. Then paste this into Claude Code:

```
Start an OpenChatCut edit session with manual approval.
Read the project I have open and prepare a draft:
1. Remove long pauses and repeated sentences. Keep the last take.
2. Add short captions that don't cover my face.
3. Don't change anything else.
Submit the draft for review and wait for me to approve it in OpenChatCut
before telling me it's done.
```

**Step 4. You decide.** Review the proposal inside OpenChatCut and approve or reject it. If a cut is off, drag the clip. You do the export from the editor: Claude can't export in these sessions.

Transcription and the AI features inside the editor need their service configured. The timeline and manual editing work without it.

## 2. OpenFilm: watch the video being built

You and Claude work on the same film: you see each change as it happens, and Claude also sees what you move by hand. You can point at a clip, a moment or a caption and ask for the change right there.

**Easy option: the app.** It's available for Mac and Windows, comes with its own agent and also works with Claude Code.

=> [Download OpenFilm](https://openfilm.dev)

**Claude Code option.** Add the skill from your terminal:

```
npx skills add openfilm/openfilm
```

Or install it as a plugin by typing this inside Claude Code:

```
/plugin marketplace add openfilm/openfilm
/plugin install openfilm
```

Then ask for the video:

```
Use OpenFilm to make a 20-second vertical video about [YOUR TOPIC].
With music, large text and an ending that says [YOUR CALL TO ACTION].
Open it in the editor so I can watch while you build it.
Tell me when the first version is ready and don't export until I say so.
```

**To fix things by hand:** open the **Edit** editor, where you trim, split and move clips, or change text, colors and sizes. Your changes are saved apart from the code, so they stay even if Claude rewrites the shot. You can also take the timeline to Premiere Pro, DaVinci Resolve or Final Cut Pro.

## 3. HyperFrames: motion graphics you can touch up

Made by HeyGen, it turns HTML into video. Claude already writes HTML, so it's a natural fit. What you trim, split or move is saved in the same files Claude works from.

**Step 1. Give Claude the skills.** In your terminal (pick **Core Skills** from the list):

```
npx skills add heygen-com/hyperframes
```

**Step 2. Ask for your video:**

```
Using /hyperframes, create a 10-second vertical animation to introduce
[YOUR PRODUCT OR TOPIC], with a title that fades in,
one highlighted fact and subtle background music.
Open the preview and wait for my review before rendering.
```

**Step 3. Watch it and touch it up.** From the project folder:

```
npx hyperframes preview
npx hyperframes render
```

The first opens the preview with a timeline in your browser. The second creates the MP4: run it only once you like the result.

**Don't want to use the terminal?** HyperFrames Studio has a free plan, in the browser or as an app for Mac, Windows and Linux, and the app accepts your own Claude Code.

=> [See HyperFrames on GitHub](https://github.com/heygen-com/hyperframes)

## Your first video, step by step

1. Pick **just one editor** from the table. Don't install all three on the same day.
2. Try it with a short video, 30 to 60 seconds.
3. Ask for **one thing at a time**: cuts first, then captions, music last.
4. Look at the timeline after each change.
5. Fix small things by hand: moving a clip is faster than explaining it.
6. Export once, when everything is approved.

## If something goes wrong

- **Claude can't find OpenChatCut:** check that the app is open with your project on screen. The token changes every time OpenChatCut restarts: copy the new one from **Settings → MCP** and connect again. Check the address there too, since the port can change.
- **Don't share that token** or show it on screen if you're recording.
- **Claude doesn't use the skill you just installed:** close Claude Code and open it again.
- **Node version error:** run `node -v`. To run OpenChatCut from source it has to be 24.
- **FFmpeg not found:** install it and open a new terminal.
- **A change went wrong:** undo it in the editor before asking for another.

## What's free and what isn't

All three projects are open source and you can use them without paying. What may cost money is the AI: Claude Code uses your plan or your Anthropic key, and generating images, voices or video depends on the service you connect. HyperFrames Studio also offers an optional Pro plan.

**Start with one today.** Once you see your first cut on the timeline before exporting, you won't want to edit blind again.
