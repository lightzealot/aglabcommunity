---
title: "Your own motion graphics studio with Claude: 20 free repos"
summary: "The 20 free repositories to make animations with Claude Code, which one to use for each job and the 3 to start with. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
A studio charges **US$9,680** for a one-minute animated video (the median of 61 quotes). With **Claude Code** and these **20 free repositories** you can build your own studio. Here are all 20, what each one is for and where to start.

> Sources: stars and licenses, GitHub API, December 25, 2026 (over 538K combined). Price: Yum Yum Videos survey for a 60-second explainer, with a range of US$2,800 to US$27,000.

=> [See the price survey](https://www.yumyumvideos.com/blog/how-much-does-an-explainer-video-cost/)

## Start with three

Don't install all 20. These three already cover a full video, your logo and custom animations.

### 1. OpenMontage: the full video

You describe the video, it shows you the storyboard for approval and builds the final cut. You need **Python 3.10 or later, FFmpeg and Node.js 22**.

```
git clone https://github.com/OpenMontageInc/OpenMontage.git
cd OpenMontage
make setup
```

Open that folder in Claude Code and ask, for example: "Make a 60-second animated explainer about my product". On Windows without `make`, the README has the PowerShell commands.

### 2. Text-to-Lottie: your logo draws itself

```
npx skills add diffusionstudio/lottie
```

Ask: "Animate my logo.svg: draw the outline, then fill it, 2 seconds at 60 fps". Always give the length and the fps.

### 3. GSAP Skills: animations that don't break

```
npx skills add https://github.com/greensock/gsap-skills
```

These are the official ones. GSAP is free, including every plugin. Ask: "Use the GSAP Skills and find out why this animation stutters".

## All 20, and when to use each one

### Claude and its skills

| Repo | Use it for | Stars | License |
|---|---|---|---|
| [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | A full video from a description | 90.9K | AGPL-3.0 |
| [Emil Skills](https://github.com/emilkowalski/skills) | Interface animations with good taste | 68.0K | MIT |
| [GSAP Skills](https://github.com/greensock/gsap-skills) | Getting Claude to write GSAP correctly (official) | 20.4K | MIT |
| [Text-to-Lottie](https://github.com/diffusionstudio/lottie) | Animating your logo or an icon as Lottie | 5.9K | MIT |
| [Motion Design Skill](https://github.com/LottieFiles/motion-design-skill) | Timing and easing rules for Claude | 5.0K | MIT |

### Type and 2D

| Repo | Use it for | Stars | License |
|---|---|---|---|
| [Manim](https://github.com/3b1b/manim) | Explaining math, charts and diagrams | 98.1K | MIT |
| [React Bits](https://github.com/DavidHDev/react-bits) | Animated text, backgrounds and cards for the web | 55.0K | own terms, read it |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | Explainer videos written in code | 21.6K | MIT |
| [Paper Shaders](https://github.com/paper-design/shaders) | Liquid gradient backgrounds | 4.3K | Apache-2.0 |
| [Friction](https://github.com/friction2d/friction) | Animating vectors in a desktop app, no code | 2.2K | GPL-3.0 |

### 3D and particles

| Repo | Use it for | Stars | License |
|---|---|---|---|
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | 3D scenes in React | 34.6K | MIT |
| [Drei](https://github.com/pmndrs/drei) | Ready cameras, lights and materials for those scenes | 10.3K | MIT |
| [tsParticles](https://github.com/tsparticles/tsparticles) | Confetti, snow and fireworks | 9.2K | MIT |
| [globe.gl](https://github.com/vasturiano/globe.gl) | A 3D globe with routes and data | 3.3K | MIT |
| [three.quarks](https://github.com/Alchemist0823/three.quarks) | Explosions, fire and magic in three.js | 1.5K | MIT |

### Editing, voice and sound

| Repo | Use it for | Stars | License |
|---|---|---|---|
| [LosslessCut](https://github.com/mifi/lossless-cut) | Trimming heavy files with no quality loss | 47.5K | GPL-2.0 |
| [video-use](https://github.com/browser-use/video-use) | Letting Claude edit your footage | 32.7K | MIT |
| [Tone.js](https://github.com/Tonejs/Tone.js) | Making music and sound in code | 15.2K | MIT |
| [Kokoro](https://github.com/hexgrad/kokoro) | Voiceover with an open model | 11.0K | Apache-2.0 |
| [GL Transitions](https://github.com/gl-transitions/gl-transitions) | Ready-made video transitions | 2.3K | own terms, read it |

## Let Claude choose for you

Paste this into Claude Code and change the first line:

```
I want to make this video: [describe your video in one sentence].

These are the repositories you can use:
https://github.com/OpenMontageInc/OpenMontage
https://github.com/emilkowalski/skills
https://github.com/greensock/gsap-skills
https://github.com/diffusionstudio/lottie
https://github.com/LottieFiles/motion-design-skill
https://github.com/3b1b/manim
https://github.com/DavidHDev/react-bits
https://github.com/motion-canvas/motion-canvas
https://github.com/paper-design/shaders
https://github.com/friction2d/friction
https://github.com/pmndrs/react-three-fiber
https://github.com/pmndrs/drei
https://github.com/tsparticles/tsparticles
https://github.com/vasturiano/globe.gl
https://github.com/Alchemist0823/three.quarks
https://github.com/mifi/lossless-cut
https://github.com/browser-use/video-use
https://github.com/Tonejs/Tone.js
https://github.com/hexgrad/kokoro
https://github.com/gl-transitions/gl-transitions

1. Tell me which ones I really need for this video (3 at most) and why.
2. Read each README and license before installing anything, and warn me if any of them has extra costs.
3. Show me the commands and wait for my yes before running them.
4. Before animating, show me a storyboard with scenes and timings.
5. Make a 3-second test first. If it looks right, finish the video.
```

## What can cost money

- **Claude Code** needs a paid Claude plan or API credit.
- The repos are free, but the **AI video models** you connect to OpenMontage are billed separately. Their keys are optional.
- **OpenMontage is AGPL-3.0; Friction is GPL-3.0 and LosslessCut is GPL-2.0.** If you plan to modify and distribute that code, check their terms.
- **React Bits and GL Transitions** have their own terms: read them before using them in a product.

## If something doesn't work

- **The install fails on Windows:** the OpenMontage README recommends `npx --yes npm install` when you see `ERR_INVALID_ARG_TYPE`.
- **Claude ignores the skill:** close and reopen Claude Code, and name the skill in your request.
- **It looks like a template:** ask for the storyboard first, give it your colors and typeface, and change one scene at a time.
