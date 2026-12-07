---
title: "A Gemini 4 Neon swarm inside Claude Code, with Opus 5.5 as the boss"
summary: "How Claude Opus 5.5 splits your task among Gemini 4 Neon agents that run in parallel through Google's Antigravity CLI: what you need, the swarm-neon prompt ready to paste, the 3 steps, official prices and its limits. Full guide to read here; the PDF (in Spanish) downloads with your free account."
---
Your Claude plan runs out mid-task because Opus does everything on its own. With this setup, **Claude Opus 5.5 is the boss** inside Claude Code and hands the heavy reading out to **Gemini 4 Neon agents** that run in parallel through Google's **Antigravity CLI**. Here is what you need, the **swarm-neon** prompt ready to paste and the three steps.

## How it works

| Piece | What it does |
|---|---|
| **Claude Opus 5.5** (the boss) | Splits your task into 2 to 6 pieces, writes one brief per piece, reviews what comes back and **applies every change itself**. |
| **Gemini 4 Neon** (the workers) | Read the code in parallel and answer with their part (for example, a diff). **They only read**: they cannot write files. |
| **Antigravity CLI** (`agy`) | Google's terminal tool that launches each Neon worker. |

## What you need

- **Claude Code** with access to **Opus 5.5**.
- **Google AI Pro or Ultra** (paid): Gemini 4 Neon in Antigravity is not on the free plan.
- **Python 3** on your computer.

## Step 1. Install the Antigravity CLI

macOS and Linux:

```
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

Windows (PowerShell):

```
irm https://antigravity.google/cli/install.ps1 | iex
```

Then type `agy` in the terminal: your browser opens so you can sign in with your Google account.

=> [Official Antigravity CLI download page](https://antigravity.google/download)

## Step 2. Paste the swarm-neon prompt into Claude Code

Open Claude Code in your project and paste this as is. Claude builds the runner and the `/swarm` skill, and tests them:

```
Create a /swarm skill for Claude Code. You (Claude Opus 5.5) are the boss; the workers are Gemini 4 Neon models run through the Antigravity CLI (the agy command). Build two files and test them.

Facts about agy that are already measured (do not test them again):
- A worker runs like this: agy --model <id> --output-format json --print-timeout <N>s -p=<prompt>
- The prompt goes attached to the flag as a single argument (-p=<prompt>); a separate argument or stdin does not work.
- The last stdout line is JSON with status, response and denied_actions; the other lines may not be JSON.
- Headless, agy cannot write files: workers only read. Do not use --dangerously-skip-permissions or --mode plan.
- Each worker uses about 25,000 input tokens before it starts.
- Models: gemini-4-neon-low, gemini-4-neon-medium, gemini-4-neon-high, gemini-4-neon-xhigh.

1. Runner ~/.local/bin/neon-swarm-run (Python 3, standard library only, executable):
   neon-swarm-run FOLDER [--model ID] [--max N] [--timeout SECONDS]
   - Runs one worker in parallel for each *.prompt.md in FOLDER, from the current directory. Defaults: gemini-4-neon-high (the NEON_SWARM_MODEL variable overrides it), 6 at a time and 900 seconds.
   - Saves the response to <name>.out.md next to each prompt. A worker is ok only if status is SUCCESS and the response is not empty; if it fails, save there the denied actions and the last 2,000 characters of the output.
   - Prints "ok <path>" or "FAIL <path>" per worker. Exits 0 if all are fine, 1 if any fails and 2 if there are no prompts.

2. Skill ~/.claude/skills/swarm/SKILL.md with name: swarm, model: opus and a description that triggers on /swarm and when I ask for Neon subagents. Steps for the boss:
   - You split and you edit. The Neon workers start with no context and only read. Do not use the Agent tool for them.
   - Split the task into 2 to 6 independent pieces. If it does not split, say so and do it yourself.
   - Create a temporary folder and write one <piece>.prompt.md per piece that stands on its own: goal, exact paths to read, what is already known and the answer format (for code changes, a unified diff).
   - Run neon-swarm-run <folder> from the project, read every .out.md and rerun or take over the pieces that fail.
   - Check what matters in the code, apply the changes, verify the result and reply with what each worker did and what you checked.

Test: in a temporary folder with a.txt ("alpha=1") and b.txt ("beta=2"), run two prompts with --model gemini-4-neon-low and confirm both answers are correct. Tell me what passed and what you did not test. If ~/.claude/skills/swarm already exists, show me what is there and ask before replacing it. Keep it small: no extra options and no config files.
```

## Step 3. Type /swarm and your task

```
/swarm review the project and fix the failing tests
```

Opus hands out the pieces, the Neon workers read them in parallel and at the end Opus tells you what each one did and what changed.

## What it costs (official prices, November 2026)

| Model | Input / output per million tokens |
|---|---|
| Claude Opus 5.5 | $4 / $20 |
| Gemini 4 Neon | $3 / $15 (25% less) |

With the Google plan, Neon workers use your subscription's allowance, not these prices. Google has not published an exact usage limit for Neon in Antigravity.

## Good to know

- **Opus still uses your Claude plan:** it splits, reviews and edits. What you save is the heavy reading, which the Neon workers do.
- **Neon workers only read.** Opus applies every change, so you review one place.
- **Each worker uses about 25,000 tokens** before it starts: it is not worth it for small tasks; use it when the task splits into several big pieces.
- **On Windows** the `~/.local/bin` and `/tmp` paths in the prompt are macOS and Linux paths: on Windows, ask Claude to adapt them or use it inside WSL. I did not test it on Windows.
