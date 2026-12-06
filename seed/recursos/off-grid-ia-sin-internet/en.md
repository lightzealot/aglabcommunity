---
title: "Uncensored AI on your phone, no internet: Off Grid step by step"
summary: "Install Off Grid (open source, free) and run AI models inside your phone: chat, images, PDFs and camera in airplane mode, with no account and no API key. Full guide to read here; the PDF (in Spanish) downloads with your free account."
---
**Off Grid** is an open-source app (MIT license, 3,785 stars on GitHub as of December 6, 2026) that runs AI models **inside your phone**: it chats, generates images, reads PDFs and sees through the camera **with no internet**, no account and no API key. This guide takes you from zero to your first answer in airplane mode.

=> [Official repo on GitHub](https://github.com/off-grid-ai/OGAM)

## What you need

| What | Details |
|---|---|
| Phone | iPhone (App Store) or Android (official APK). It also runs on Apple Silicon Macs. |
| Memory | The more RAM, the bigger the model. A 4 GB model uses about 4 GB of RAM. |
| Storage | Between 1 and 5 GB per model. |
| Internet | Only to install the app and download the models. After that, none. |

## Step 1. Install the app

- **iPhone:** search for "Off Grid" in the App Store or use the official link.
- **Android:** download the APK from the latest GitHub release and install it. If your phone asks, allow installs from that source just for this file.

=> [App Store](https://apps.apple.com/us/app/off-grid-local-ai/id6759299882)
=> [Android APK (latest release)](https://github.com/off-grid-ai/OGAM/releases/latest)

## Step 2. Let it check your phone

When you open it, the app detects your hardware (CPU, GPU or NPU) and uses the fastest engine that works. The model manager shows how much RAM each model takes, and you can eject it with one tap.

**Tip:** start with a small model (1 to 3 GB). If it runs smoothly, go bigger.

## Step 3. Download an open model

From the app you can download models like **Qwen 3, Llama 3.2, Gemma 3 or Phi-4**. It also accepts **any `.gguf` file** you bring.

| If your phone is… | Try first |
|---|---|
| Mid-range (6-8 GB of RAM) | A 1-3B parameter model, Q4 quantized |
| High-end (12 GB or more) | A 4-8B parameter model, Q4 quantized |

## Step 4. Uncensored models (use your head)

"Uncensored" models are open versions where the community removed the automatic refusals. They are published on **Hugging Face** in GGUF format.

1. Open Hugging Face in your phone's browser.
2. Search for the base model name followed by `abliterated GGUF` or `uncensored GGUF`.
3. Download a **Q4** version in a size your phone can handle.
4. In Off Grid, import the `.gguf` file from your downloads.

**Important:** no filters does not mean no consequences. Use it only for educational and legal purposes; what you do with the answers is your responsibility. Check each model's license before using it.

## Step 5. Turn on airplane mode and test it

With the model loaded, turn on **airplane mode** and type your first question. If it answers, you have your private AI: it works on a flight, on the subway or in the middle of the mountains.

Test prompt:

```
You are my offline assistant. Explain in 5 steps how to organize my week and finish with a to-do list for today.
```

## Step 6. Images, PDFs and camera

- **Images:** generate images with Stable Diffusion on the phone itself (on Android with a Snapdragon NPU it takes 5 to 10 s per image).
- **PDF:** attach a PDF to the chat and ask for a summary. The text is extracted on the phone.
- **Camera:** with a vision model (for example Qwen3-VL or Gemma 3n), point at a document, a receipt or a scene and ask about it.

PDF prompt:

```
Summarize this document in 5 points, tell me the 3 most important dates or figures, and what I should do after reading it.
```

## Privacy: what leaves your phone

According to the official repo, once the model is downloaded **no data leaves your device**: not to OpenAI, not to Google, not to anyone. Watch out for two features that do use the network if you turn them on: the tools' **web search** and connecting to **remote servers** (Ollama or LM Studio on your network).

## Limits worth knowing

- Phone models are smaller than ChatGPT or Claude: they are good for summarizing, writing and asking questions, but they reason less.
- They heat up the phone and drain the battery in long sessions.
- The app is free; there is an optional **Pro** plan (a voice that talks back, personas and actions) that you don't need for anything in this guide.
- Reference performance from the repo: 15-30 tokens per second on high-end phones and 5-15 on mid-range ones.
