---
title: "Sculta: a free 1.7 MB Blender for your AI, set up in one minute"
summary: "Sculta (formerly Forma) is a free, open-source 3D engine built for AI agents: ~1.7 MB instead of Blender's 953 MB and 77× faster. The setup line for Claude Code, the 3 steps, real numbers and its limits. Full guide to read here; the PDF (in Spanish) downloads with your free account."
---
Your AI gets stuck when you ask it for a 3D model with Blender: a **953 MB** program, fragile scripts and results that don't close. **Sculta** (it used to be called **Forma**) is a free, open-source 3D engine built only for AI agents: it weighs **about 1.7 MB**, Claude drives it from Claude Code and hands you the finished model. Here are the setup line, the 3 steps and what it can and can't do.

## What Sculta is

| | Blender (headless) | Sculta |
|---|---|---|
| Size | 953 MB | ~1.7 MB native (~0.8 MB WASM) |
| Evaluate + export a GLB | 1,306.8 ms | 15.3 ms (~77× to 89× faster) |
| Tests passed (12 models) | 79.1% | 95.5% – 100% |
| Memory | 223 MB | ~6 – 14 MB |
| Price | Free | Free (GPL-3.0 license) |

Numbers from the official README, measured by its author (checked on 2026-12-08).

With **Claude Haiku**, Claude's cheapest model, Sculta's first version passed **3 of 6** 3D tests; after the v0.2 fixes it passes **6 of 6**.

=> [Official Sculta repository on GitHub](https://github.com/wrong-nebula/sculta)

## What you need

- **Claude Code** (Codex, Cursor or Antigravity also work).
- **Node.js 18 or newer** if you pick the no-build install (the fastest).

## Step 1. Open Claude Code

Open the terminal in the folder where you want to keep your models and type:

```
claude
```

## Step 2. Paste the setup line

Copy this as is into Claude Code. Claude downloads the official setup guide, asks you 4 questions (install mode, MCP or terminal, which client to configure, and millimetres or metres) and gets it ready:

```
Run `curl -fsSL https://raw.githubusercontent.com/wrong-nebula/sculta/main/docs/agent-setup.md`, read all of it, and set up Sculta for me.
```

If you'd rather do it by hand, add this MCP server to your client:

```
{
  "mcpServers": {
    "sculta": {
      "command": "npx",
      "args": ["-y", "-p", "sculta-3d", "sculta-mcp"]
    }
  }
}
```

## Step 3. Ask for any 3D model

Write it in plain language. For example:

```
Using Sculta, make me a 9 cm tall coffee mug with a handle, check that it is a closed solid and export it to mug.glb and mug.stl. Show me the preview.
```

Claude writes the model, checks it on its own (Sculta verifies the mesh is closed and error-free) and gives you the file. Output formats: **.glb, .stl, .obj, .3mf, .step, .svg and .png**.

## Ideas to try

- Parts for 3D printing: brackets, lids, organizers with exact millimetre sizes.
- Objects for a website or a game in .glb.
- Dimensioned technical drawings of a part in .svg.

## Limits

- Sculta **only models**: it has no visual editor and does no rigging or animation (its author has separate engines for that).
- The speed and pass-rate numbers are the author's own tests.
- The project was renamed recently: if you search for "Forma", today it shows up as **Sculta** (npm package `sculta-3d`).
