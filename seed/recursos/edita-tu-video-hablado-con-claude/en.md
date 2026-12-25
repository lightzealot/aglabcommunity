---
title: "Edit your talking video with Claude, word by word"
summary: "Record yourself talking and Claude cuts you out, turns you black and white and animates every word on its second, with no video editor. Step-by-step prompts; the PDF is in Spanish and downloads with your free account."
---
Record yourself talking, hand the video to Claude and you get a piece with your silhouette in black and white, changing backgrounds and every word landing right when you say it. You don't open any editor: Claude writes the video as code and exports it to MP4.

> Recipe tested on Windows 10 on December 24, 2026 with a 5-second clip: transcribing took 3 s, cutting out the person 55 s (no graphics card) and exporting about 20 s.

## How it works

| Step | What happens | With |
|---|---|---|
| 1 | Gets every word with its exact second | faster-whisper |
| 2 | Cuts you out of the background | HyperFrames |
| 3 | Turns you black and white without losing transparency | FFmpeg |
| 4 | Picks one scene per idea and waits for your approval | Claude |
| 5 | Animates each word on its second and exports | HyperFrames |

The video is processed on your PC; Claude runs in the cloud, so you need internet. The only paid part is your Claude plan with access to Claude Code.

## Before you record

- One single take, good light, 15 to 30 seconds.
- Light clothes: dark ones vanish in the black scenes.
- Better standing or on a chair with no headrest: the cutout includes the chair.
- Leave air above your head; the text goes there.

## Step 1. Set up the folder

Install the Claude app, open the Code tab, choose to work on your computer and create a folder with your video inside, named `crudo.mp4`. Paste this:

```
Set up this folder to edit talking-head video. Check whether I have Node.js 22 or newer, FFmpeg, Python and Google Chrome, and tell me what is missing before installing it.
Create a Python environment right here and install faster-whisper together with "av<19" (audio reading fails with av 19).
Create a vertical 1080x1920, 30 fps project with: npx hyperframes init pieza
Finish with a list of what is working. Don't edit anything yet.
```

## Step 2. Words and cutout

```
Work with crudo.mp4:
1. Transcribe it in the language I speak with faster-whisper and save palabras.json with every word, its start and its end. Show me the text so I can fix names and brands.
2. Cut me out of the background: npx hyperframes remove-background crudo.mp4 -o recorte.webm
3. With FFmpeg turn the cutout black and white, raise the contrast a bit and keep the transparency (read the file with libvpx-vp9).
4. Show me a frame of the cutout on red so I can check the edges.
```

## Step 3. The visual script

This is the difference between a caption and an edit: every image comes from what you say.

```
Read palabras.json and propose one scene per idea, in a table: second, sentence, strong word, background and image.
Style: only cream paper (#ECE8DD), black and one red (#C4003A). Me always in black and white.
Alternate: paper with a red circle behind me, a black room with the giant blurred word behind, full red, and scenes without me with a single object.
The image must act out the word: if I say "cut", split the text in two; if I say "thousands", fill the screen.
Don't change a single word of what I said. Don't render until I approve the table.
```

Need photos for the scenes without you? Ask your image generator with this base:

```
Editorial black and white photograph, deep blacks, fine grain, a single crimson red accent, no text or logos, vertical 9:16. Scene: [one red locker among white lockers]
```

## Step 4. Animate and export

```
Build the piece in HyperFrames with the approved table:
- Every word comes in at its exact second from palabras.json: from blurry to sharp in 0.2 s.
- Supporting words thin and small; the strong word in bold and twice the size.
- Scene change: a sideways wipe with 0.2 s motion blur, right when the sentence starts.
- Lower my silhouette so the text never covers my face.
- Keep the text away from the edges covered by Instagram and TikTok.
- Use my full original voice.
Run npx hyperframes check, show me a sheet of frames and, once I approve, export to MP4.
```

## Extra. The monitor with Claude working

In the reel the piece is shown inside a monitor, next to the chat, the raw video and the timeline. It's a mock-up: a second composition that recreates the process, not a screen recording.

```
Make another vertical composition: a monitor on a dark desk with a red glow. Inside, on the left the scene thumbnails; in the middle a chat that explains each decision with the raw video below it; on the right the finished piece; at the bottom, the timeline with the playhead. All synced to the same voice and tilted in perspective, like the screen.
```

## If something fails

- **`metadata_errors` while transcribing:** install the compatible version with `pip install "av<19"`.
- **HyperFrames asks for whisper-cpp or CMake:** you don't need it; you already transcribe with faster-whisper.
- **"GPU process isn't usable" while exporting:** make it use your Chrome. In PowerShell: `$env:HYPERFRAMES_BROWSER_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe"` and export again.
- **The text covers your face:** ask "lower my silhouette about 500 pixels".
- **Lots of changes:** send them all in one message; you spend less.
