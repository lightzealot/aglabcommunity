---
title: "Print an articulated 3D dragon with Claude, even if you can't model"
summary: "Ask Claude Code for an articulated dragon in plain words and Sculta, a free open-source 3D engine, builds it. Prompt, steps, 3mf and source files. Full guide to read here; the PDF (in Spanish) downloads with your free account."
---
Want to 3D print something but don't know how to model? With **Claude Code** and **Sculta**, a free, open-source 3D engine built for AI agents, you ask for the object in plain words and get the file for your printer. This is the articulated dragon from the reel, with the prompt, the steps and the files.

## What you get

- The prompt to ask for the dragon.
- `dragon.3mf`: the model exported by Sculta, ready to open in your slicer.
- `dragon.sculta`: the model's code, so you can change sizes or parts.
- The guide as a PDF (in Spanish).

## What you need

- **Claude Code** (Codex, Cursor or Antigravity work too).
- **Node.js 18 or newer**.
- A 3D printer (or a print service) and its slicer.

## Step 1. Connect Sculta to Claude

Open Claude Code in the folder where you want your models and paste:

```
Run `curl -fsSL https://raw.githubusercontent.com/wrong-nebula/sculta/main/docs/agent-setup.md`, read all of it, and set up Sculta for me.
```

=> [Official Sculta repository on GitHub](https://github.com/wrong-nebula/sculta)

## Step 2. Ask for the dragon

```
With Sculta, make me an articulated dragon for 3D printing, as a single print-in-place job:
- a head with horns and eyes, 7 body segments and a pointed tail
- flat wings on two of the segments
- pin-inside-a-ring joints, with 0.4 mm clearance between parts
- total length about 16 cm, flat base resting on the bed
Evaluate in strict mode, measure clearance() between each pair of segments and fix anything that touches.
When every part is watertight and separate, export dragon.3mf and show me the views.
```

## Step 3. Check before printing

| What to check | In the reel's model |
|---|---|
| Parts | 8 separate parts (head and 7 segments) |
| Closed meshes | All 8 are watertight |
| Joint clearance | 0.398 mm on each one |
| Size | About 16 cm long, 7 cm wide with the wings |

If Claude hands you fused or open parts, ask it to fix and measure again. In my test the model needed a couple of adjustments.

## Step 4. Print

1. Open `dragon.3mf` in your slicer.
2. Print it **lying flat**, as it comes, without scaling parts separately.
3. Print a small test of two or three segments first: the ideal clearance depends on your printer and filament.
4. After removing it from the bed, bend each joint gently to free it.

## Change the dragon

```
Open dragon.sculta and make the dragon with 10 segments and bigger wings. Keep 0.4 mm clearance and export the 3mf again.
```

## Limits

- Sculta **does not send** anything to the printer: it gives you the file and you slice and print it.
- I haven't printed this dragon physically: clearance and meshes were checked in software.
- A complex part may take several attempts.
- The project is very new (published 2026-12-02) and used to be called **Forma**. It had 17,181 stars on 2026-12-10.
