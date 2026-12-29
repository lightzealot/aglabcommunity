---
title: "Spec Kit: make your AI plan before it writes code"
summary: "Your AI codes like crazy and an hour later you have something nobody asked for. How to install Spec Kit, GitHub's free tool, and use its commands with a full example. The PDF is in Spanish and downloads with your free account."
---
You ask your AI for an app in two sentences, it starts throwing code around and an hour later you have something nobody asked for. **Spec Kit** is **GitHub's free, open-source** tool (MIT license) that puts the brakes on it: first you write **what you want**, the AI asks about what you left unclear, the plan and tasks take shape, and **only then** does it build.

> Source: the github/spec-kit repository and its documentation, checked on December 29, 2026 (version 1.5.1, over 157 thousand stars). Commands may change between versions.

=> [See Spec Kit on GitHub](https://github.com/github/spec-kit)

## What you need

- **Python 3.11 or newer**.
- **uv**, the Python tool installer.
- A coding agent: **Claude Code, Codex, Gemini CLI, Copilot** or another of the 40+ supported ones.
- **On Windows: PowerShell 7 or newer.** The one that ships with Windows (5.1) does not work with Spec Kit's scripts.
- macOS and Linux work too.

=> [Install uv](https://docs.astral.sh/uv/getting-started/installation/)

## Installation

These commands go in the **terminal**, not in the AI chat. The example uses Claude Code:

```
uv tool install specify-cli
specify init mi-proyecto --integration claude
cd mi-proyecto
```

For Codex replace `claude` with `codex`; for Gemini CLI, with `gemini`.

**Already have a project?** Commit or back it up first, go into the folder and run:

```
specify init --here --force --integration claude
```

`--force` writes Spec Kit's files over the current folder, hence the backup.

## Let your agent install it

Open your agent in the folder where you want the project and paste this:

```
Install Spec Kit (https://github.com/github/spec-kit) following its README.
1. Check that I have Python 3.11+, uv and, if I am on Windows, PowerShell 7+. If something is missing, tell me what and ask before installing it.
2. Install the CLI with: uv tool install specify-cli
3. Create a new project called mi-proyecto with the integration for the agent you are (specify init).
4. Do not delete or overwrite my files. At the end, tell me which Spec Kit command to run first.
```

## The commands, in order

These go in the **agent's chat**, **one at a time**, reviewing each result before moving on.

| Order | Command (Claude Code) | What it does |
|---|---|---|
| 1 | `/speckit-constitution` | The project's rules. Once. |
| 2 | `/speckit-specify` | What you want and why. |
| 3 | `/speckit-clarify` | Optional: asks up to 5 questions per round about what is missing. |
| 4 | `/speckit-plan` | Which technology it is built with. |
| 5 | `/speckit-tasks` | Splits the plan into tasks. |
| 6 | `/speckit-implement` | Builds it. |
| 7 | `/speckit-converge` | Compares the code with what you asked and writes down what is missing as tasks. |

Repeat **implement** and **converge** until converge reports `Converged`.

The syntax depends on the agent:

| Agent | How you type it |
|---|---|
| Claude Code | `/speckit-specify` |
| Codex | `$speckit-specify` |
| Gemini CLI | `/speckit.specify` |

## A full example

An app to keep track of a small business's orders:

```
/speckit-constitution Simple code, easy to maintain, with tests where it matters.
```

```
/speckit-specify An app to write down my bakery's orders: customer name, what they ordered, delivery date and whether they paid. I want to see today's orders first.
```

```
/speckit-clarify
```

```
/speckit-plan A simple website that works on a phone, with an SQLite database.
```

```
/speckit-tasks
```

```
/speckit-implement
```

```
/speckit-converge
```

## Tips

- In **specify** say what you want and for whom, not which technology. That goes in **plan**.
- Answer the **clarify** questions carefully: that is where the forgotten things show up. You can run it several times before the plan.
- If something is delicate, add `/speckit-checklist` (checks that the request is complete) and `/speckit-analyze` (looks for contradictions before building). Both are optional.
- Spec Kit is free, but the agent you use still consumes your plan.
