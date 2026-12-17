---
title: "Your own Ultron on your PC, free and with no subscription"
summary: "How to install OpenUltron on Windows with your coding agent, give it a free NVIDIA brain and use it even offline. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
Still paying a subscription to talk to your computer? **OpenUltron** is a **free, open-source** voice assistant for **Windows 10/11**: say "Ultron", it **answers out loud** and gets things done on your PC. It's built on **OpenJarvis**, the Stanford project, and **it only listens to you**: it learns your voice and ignores the TV.

> Source: codeWithNitish01/OpenUltron README (Apache 2.0 license), checked on December 17, 2026. Free model tiers may change.

=> [See OpenUltron on GitHub](https://github.com/codeWithNitish01/OpenUltron)

## What you can say

| You say | What happens |
|---|---|
| "Ultron, what's the weather, and when's my first meeting?" | It answers out loud with the forecast and your Google Calendar. |
| "Ultron, any new mail from my boss?" | It reads your Gmail and leaves you a draft. It never sends mail on its own. |
| "Ultron, what's on my screen?" | A **local** vision model looks at your screen and explains. The screenshot never leaves your PC. |
| "Ultron, pilot mode" | It takes the mouse and drives apps and websites for you. |

It also opens apps, sets reminders, changes the volume and answers you on Telegram.

## What you need

- **Windows 10 or 11** and a microphone.
- **uv** (Python package manager) and **Node.js 22+**.
- **Ollama** (optional, recommended) to use it offline.
- A **free NVIDIA key** for the cloud brain.
- **No GPU required:** speech-to-text runs on the CPU. A 4 GB GPU only makes the local model faster.

## Let your agent install it (no coding)

Open **Claude Code, Codex** or whatever coding agent you use and paste this:

```
Install OpenUltron on my Windows PC:
https://github.com/codeWithNitish01/OpenUltron
Follow the README and docs/getting-started/voice-assistant.md.
1. Check that I have uv, Node.js 22+ and Ollama; install anything missing.
2. Clone the repo, run uv sync with the extras from the README and npm install in frontend.
3. Pull the local model: ollama pull qwen3.5:2b
4. Walk me through getting my free NVIDIA key and setting up OmniRoute with the ultron-free combo.
5. Create ~/.openjarvis/cloud-keys.env, but do NOT ask me for the keys in the chat: tell me where to paste them myself.
6. At the end, open Start Ultron.cmd and tell me what to say to test it.
```

## A free brain with NVIDIA

| Step | What you do |
|---|---|
| 1 | Go to **build.nvidia.com** with a free NVIDIA Developer account. |
| 2 | Search for **Nemotron**, open a model and click **Get API Key**. The key starts with `nvapi-`. |
| 3 | Open **OmniRoute** at `http://127.0.0.1:20128`, add NVIDIA with your key and create a combo named exactly `ultron-free`. |
| 4 | Paste the key into `C:\Users\<you>\.openjarvis\cloud-keys.env` as `NVIDIA_API_KEY=nvapi-…`. |

=> [Get the free NVIDIA key](https://build.nvidia.com)

**Prefer another AI?** It also takes your Gemini, OpenAI, Claude, GLM or DeepSeek key with two lines in the keys file (`ULTRON_PROVIDER=gemini` and `GEMINI_API_KEY=…`).

## Even without internet

With no connection, Ultron answers from a **local Ollama model** (about 2 GB):

```
ollama pull qwen3.5:2b
```

Try it: unplug the cable, draw something and say "Ultron, what's on my screen?". Offline it's a bit slower (2 to 3 seconds to the first word).

## Safe, and what to do if it doesn't work

- **Press Esc twice** or move the mouse and pilot mode stops.
- It asks for your "yes" before it **buys, sends, deletes or installs**, and it never types passwords or card numbers.
- **It doesn't react to "Ultron":** close the HUD tab that has the mic on, or check which mic is selected.
- **Empty replies:** leave `OMNIROUTE_REASONING` unset.
- **Keys "expired" after a restart:** set a fixed `STORAGE_ENCRYPTION_KEY` in `~/.omniroute/.env` and enter the keys once more.
- Pilot mode only works on Windows; on macOS or Linux the server and HUD run in the browser.
