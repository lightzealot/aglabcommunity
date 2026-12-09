---
title: "Uncensored AI on your PC, no internet: Locally Uncensored step by step"
summary: "Install Locally Uncensored (open source, free in local mode) and get chat, images, video and a coding agent on your own computer, with uncensored models and no internet once they are downloaded. Full guide to read here; the PDF (in Spanish) downloads with your free account."
---
**Locally Uncensored** is a complete AI studio for your computer: chat, images, video and a coding agent, all in one app. It is open source (AGPL-3.0 license, 5,852 stars on GitHub as of December 9, 2026, version 3.1.6) and in local mode it is **free, with no account and no usage limits**. This guide takes you from zero to your first chat with no internet.

=> [Official repo on GitHub](https://github.com/PurpleDoubleD/locally-uncensored)

## What you need

| What | Detail |
|---|---|
| System | Windows 10 or 11, Linux (AppImage, .deb or .rpm) or macOS 14+ on Apple Silicon (beta). |
| Chat only | A small model (3B) runs on 8 GB of RAM with no graphics card. An 8B runs comfortably on a 6 GB card. |
| Images | A graphics card with 6 to 8 GB of VRAM. |
| Video | The big models (Wan, Hunyuan) want 12 GB of VRAM or more. |
| Internet | Only to install the app and download the models. After that, not needed. |

**Tip:** don't let the table scare you. The app itself marks which models fit your machine before you download them.

## Step 1. Download the installer

Go to the repo's **Releases** page and download the file for your system:

| System | File |
|---|---|
| Windows | `Locally.Uncensored_3.1.6_x64-setup.exe` (recommended) |
| Linux | `.AppImage`, `.deb` or `.rpm` |
| Mac (Apple Silicon, beta) | `LU_3.1.6_aarch64.dmg` |

=> [Download the latest version](https://github.com/PurpleDoubleD/locally-uncensored/releases/latest)

**If Windows shows "Windows protected your PC":** that is SmartScreen. It appears because the installer does not carry a code signing certificate yet. Click **More info** and then **Run anyway**. The installer is built by GitHub Actions from the public source; if you want to check it first, the repo explains how in `SECURITY.md`.

## Step 2. Install and let it set up the engine

Run the installer like any other program. On first launch, a wizard:

1. Looks for an AI engine already running on your machine.
2. If there is none, installs one with a single click (its own **LU Engine**).
3. Does the same for **ComfyUI**, which draws the images and video.

No Docker, no terminal and no config files.

## Step 3. Already using Ollama or LM Studio?

Don't install anything twice. The app detects **12 engines** you may already have: Ollama, LM Studio, Jan, GPT4All, KoboldCpp, llama.cpp, vLLM, LocalAI, text-generation-webui, TabbyAPI, Aphrodite and SGLang. It can **link the models you already downloaded** with those tools, without copying them.

## Step 4. Pick a model

Open the model manager: it marks which ones fit your machine and downloads them in one click. Some of the ones the repo itself recommends:

| Model | Download | What for |
|---|---|---|
| Llama 3.1 8B Abliterated | 5 GB | Fast and reliable, the usual first download. |
| Qwen3-VL 8B Abliterated | 5 GB | Understands images on an 8 GB card. |
| Gemma 4 12B Heretic | 7.4 GB | Vision and a different "voice" from Qwen. |
| Hermes 3 Llama 3.1 8B | 5 GB | Good for giving the agent tools. |

**What does "uncensored" mean?** *Abliterated* models have the trained-in refusal behaviour removed from the weights. It is not a trick that can be patched: they answer directly, without "sorry, I can't help with that".

**Important:** no filters doesn't mean no consequences. Use it for educational and legal purposes only. What you do with the model is your responsibility.

## Step 5. Chat, create and code

Everything is in tabs of the same window, with the same models:

- **Chat:** ask questions, upload an image and ask about it, chat with your documents, talk instead of typing, and import your ChatGPT, Claude or Gemini chats.
- **Create:** text to image, edit photos with a mask, remove background, video, animate an image and music.
- **Code:** an agent that reads your project, shows you the changes before applying them and runs your tests.
- **Agent:** searches the web, reads and writes files and works in the background, always asking your permission.

## Step 6. Go offline and check

With the model already downloaded, turn off Wi-Fi and ask something. In local mode chat, the agent and image and video generation run on your machine and **work without a connection**.

Good to know: the app has no analytics and sends no crash reports, but when there is internet it **checks GitHub for updates** (at start and at most every 6 hours). Settings → General → Privacy has the full list.

## Worth knowing

- **Local mode is free.** There is an optional cloud (LU Cloud) for models that don't fit your card, and that one is paid. You don't need it.
- **Mac is in beta:** so far it has been tested on one Mac.
- **Android:** there is a phone app (APK), but this guide is for the computer.
- **Antivirus:** some flag the installer by mistake (false positive). The repo explains how to verify the file.

=> [Official guide with screenshots](https://locallyuncensored.com/guide/)
