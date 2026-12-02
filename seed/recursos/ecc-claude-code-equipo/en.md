---
title: "Is your Claude Code working alone? Install ECC: 72 agents, 328 skills and 99 commands"
summary: "The open-source Claude Code setup with more GitHub stars than Claude Code itself: what it is and how to install it step by step, with facts checked on December 2, 2026. Full guide to read here; the PDF (in Spanish) downloads with your free account."
---
You use Claude Code as a single assistant that does everything. **ECC** turns it into a team: it brings **72 agents, 328 skills and 99 commands** to plan, review, handle security and learn from what works. Here's what it is and **how to install it step by step**, with the facts checked in the official repository (December 2, 2026).

## ECC in 30 seconds

| Fact | Value | Source |
|---|---|---|
| Repository | `affaan-m/ECC` | GitHub |
| Stars | **315,277** (official Claude Code: 157,907) | GitHub, 2026-12-02 |
| What's inside | **72 agents**, **328 skills** and **99 commands**, plus hooks, rules and memory | The repo's `agents/`, `skills/` and `commands/` folders |
| Price and license | Free, open source (**MIT**) | GitHub |
| Author | Affaan Mustafa, winner of the Anthropic x Forum Ventures hackathon (Sep 2025) | Repo README |
| Where it works | Claude Code (also Codex and Kimi Code through the guided setup) | Repo README |

## How your new team works

- **One agent plans** the work before anything gets built (`planner`).
- **Another reviews your code** from a fresh context (`code-reviewer`).
- **A security scanner** checks your prompts, hooks and secrets (`security-reviewer`).
- **It learns:** it keeps what worked and turns it into new skills.

## Before you start

You need **Node.js 18 or newer**, **Git** and **Claude Code 2.1 or newer**. Open PowerShell (Windows) or Terminal (Mac) and check that each one answers with a version number:

```
node --version
git --version
claude --version
```

If any of them is not found, install it first and come back to this step.

## Step 1: install it with one command

```
npx ecc-universal@2.2.3 setup
```

The guided setup asks a few questions. For personal use, choose:

| Question | What to choose | Why |
|---|---|---|
| Scope | **Global user** | It's available in all your projects |
| Hooks | **Standard** | The recommended profile to start with |

Confirm and wait for it to finish.

## Step 2: check that it's active

Open a **new** Claude Code session and type:

```
/plugin list
```

You should see **ecc@ecc** enabled.

### Another way: from inside Claude Code

If you'd rather not use `npx`, type this inside Claude Code:

```
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```

**Pick only one path.** If you install both ways, things get duplicated.

## Step 3: put the team to work

Start with what you need, not with the whole catalog:

| What you want to do | Type | Agent at work |
|---|---|---|
| Plan a new feature | `/ecc:plan "your feature"` | planner |
| Write tests first | `tdd-workflow` skill | tdd-guide |
| Review code you just wrote | `/code-review` | code-reviewer |
| Find security issues | `/security-scan` | security-reviewer |
| Fix a broken build | `/build-fix` | build-error-resolver |
| Close a long session and save what you learned | `/learn-eval` | — |

## Step 4: update, repair or remove it

To update or change the hooks, run the same command from step 1 again. If something fails:

```
npx ecc-universal@2.2.3 doctor
npx ecc-universal@2.2.3 repair
npx ecc-universal@2.2.3 uninstall --dry-run
```

## What you should know

- **Install it only from official channels:** the GitHub repository, the `ecc-universal` npm package or ecc.tools. The project itself warns about unofficial copies that may contain malware.
- The pinned version in the command (`@2.2.3`) is not an audit: if security worries you, review the code before installing.
- Star counts change every day; the ones in this guide are from December 2, 2026.

=> [Open ECC on GitHub](https://github.com/affaan-m/ECC)
