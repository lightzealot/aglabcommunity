---
title: "Your first team of AI agents with Herdr: Claude Code and Codex working together"
summary: "Herdr is a free, open source app (Apache 2.0) that runs Claude Code, Codex or any terminal agent on your own computer. Install it, see who needs you, have one agent launch another to review its work, and keep them running when you close the window. Full guide to read here; the PDF (in Spanish) downloads with your free account."
---
**Herdr** is a free, open source app (Apache 2.0 license) for running your coding agents on your own computer: Claude Code, Codex or any terminal program, all in one place. Its main repo has almost 55 thousand stars on GitHub (54,968 as of December 9, 2026). This guide takes you from zero to your first **team of agents**: one writes, another reviews, and you only step in when one of them needs you.

=> [Herdr official website](https://herdr.dev)

## What you need

| What | Details |
|---|---|
| System | Mac with Apple Silicon, Linux (x86_64 or arm64) or Windows (x86_64). |
| Agents | The ones you already use in the terminal: Claude Code, Codex or others. Herdr doesn't replace or wrap them; it runs their terminals. |
| Account | No Herdr account needed. Each agent uses its own subscription or key. |
| Price | Free. |

## Step 1. Install the app

**Mac:** Download the `.dmg` from the download page and drag Herdr to Applications.

**Mac or Linux (terminal):**

```
curl -fsSL https://releases.herdr.dev/app/install.sh | sh
```

**Windows (PowerShell):**

```
powershell -c "irm https://releases.herdr.dev/app/install.ps1 | iex"
```

The app also installs **herdr-core**, the engine that keeps the terminals alive.

=> [Download page](https://herdr.dev/download/)

## Step 2. Open your first agent

1. Open Herdr and press the **+** in the tab bar.
2. Choose **Claude Code, Codex or any program you want**.
3. The first thing you tell the agent is to read Herdr's manual:

```
> Read ~/.config/herdr-app/AGENTS.md
```

From then on, your agent knows how to use Herdr: if something can be done, it knows how; if not, it tells you why.

## Step 3. See who needs you

Each terminal shows its status: **working**, **done** or **needs you**. The program itself reports the status through an open protocol (OSC 7501); Herdr doesn't scrape the screen.

**Tip:** organize by project and by task. One space per repo and one tab per task let you see everything at a glance.

## Step 4. Have one agent launch another

Here's the magic: an agent can start another one with the `hc` command and ask it to report back when it's done. Ask Claude Code in plain language or let it use the command directly. The official example:

```
hc run --bg --name review codex "review src/x.rs. Done: hc send $HC_TERMINAL_ID"
```

| Command | What it does |
|---|---|
| `hc run --bg --name review …` | Starts an agent in the background named `review`. |
| `hc wait review` | Waits for it to finish. |
| `hc read --lines 60 review` | Reads its last 60 lines. |
| `hc send review "also check the tests"` | Sends it another message. |
| `hc ls` | Shows what's running. |

A prompt for your first team (paste it to Claude Code inside Herdr):

```
Implement the change I ask for. When you're done, launch Codex in the background with hc run to review your diff, wait for its review with hc wait, apply what makes sense and send me a summary of what changed.
```

## Step 5. Close the window without fear

You can close the app, quit the terminal or update: the agents **keep running** and you come back to them where they were. One detail: helpers launched by an agent stop if that agent stops.

## Step 6. Take it to your phone (optional)

The Herdr app for iPhone, iPad and Android connects to your machines over SSH, with no account. Away from home, use Tailscale or any VPN. While it's open, it lets you know when an agent needs you or is done.

=> [Herdr on your phone](https://herdr.dev/mobile/)

## Limits worth knowing

- Agents in the desktop app and in **Herdr TUI** (the original terminal version) don't see each other.
- Agents that don't report their status still run, just without a status indicator.
- On Mac it only works on Apple Silicon.
- Each agent still uses its own plan (Claude, ChatGPT, etc.).
