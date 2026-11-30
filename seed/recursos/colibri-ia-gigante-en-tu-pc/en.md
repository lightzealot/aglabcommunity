---
title: "Your PC can't handle a giant AI? Colibri and which model fits your RAM"
summary: "A free repo written in C that keeps the essential part of the model in RAM and reads the rest from your SSD. Installation on Windows, Mac and Linux, a table of models by RAM and the real limits on speed and disk. Read the full guide here; the PDF (in Spanish) downloads with your free account."
---
Colibri is a **free and open source** engine, written in C, for trying very large AI models on the computer you already have. It keeps in RAM the part of the model that is always working and reads the rest from your SSD. Here you get the repo, how to install it and the table of which model fits your RAM.

**Before you start:** a model **starting up** doesn't mean it answers fast. With the largest models you may wait several seconds for each token, and you need hundreds of free gigabytes. The figures below come from the project's README, read on November 27, 2026.

=> [Go to the repository on GitHub](https://github.com/JustVugg/colibri)

## What it is

| Fact | Value (as of Nov. 27, 2026) |
|---|---|
| GitHub stars | 53.7k |
| Forks | 6.5k |
| Engine license | Apache-2.0 (each model has its own) |
| Current version | v2.2.0 |
| Systems | Windows, macOS and Linux |
| Graphics card | Optional |

## How it works

Large models of this kind are called **mixture of experts** (MoE): they are made of many parts, and only a few work on each token. According to the README, GLM-5.2 has 744 billion parameters and uses about 40 billion per token.

- **RAM:** holds the part that is always working and, as a cache, the experts you use most.
- **SSD:** holds the other experts and delivers them when the model asks.
- **Graphics card:** if you have one, it holds the most used experts and the dense layers.
- **What matters:** where each expert lives changes the speed, not the answer.

## Which model fits your RAM

The **RAM** column has two numbers: below the first one the model won't start; from the second one it runs as in the author's measurements. Speed is measured in tokens per second (a token is roughly a piece of a word).

| Your RAM | Model | RAM (starts / recommended) | Download | Speed measured by the author |
|---|---|---|---|---|
| 8 GB | Inkling-2-Mini IQ2_XXS | 4 / 12 GB | 9 GB | 8.4 tok/s on CPU |
| 8 GB | Qwen3-Coder-30B (code) | 8 / 18 GB | 19 GB | 8.5 to 9.6 tok/s with all experts in RAM; 5.1 with only some |
| 16 GB | Qwen3.6-35B (chat) | 10 / 20 GB | 23 GB | 6.0 on CPU; 30.0 with an RTX 3070 |
| 16 GB | DeepSeek V4 Flash (284B) | 16 / 32 GB | 167 GB | 0.93 with 32 GB, CPU only; 1.5 to 1.6 with an RTX 5080 |
| 16 GB | GLM-5.2 (744B) | 16 / 24 GB | 429 GB | 0.05 to 0.1 on a 25 GB laptop; 1.83 on a 128 GB machine |
| 32 GB | Qwen3.8-Flash-Next | 24 / 32 GB | 186 GB | 1.91 to 2.56 on CPU |
| 32 GB | Kimi K3 (2.8T) | 32 / 64 GB | 1.56 TB | about 9.4 seconds **per token** |

Speeds depend on the machine used in each test and on the SSD. On your PC they may be different.

**Where to start:** with 8 to 16 GB of RAM, try a small model first (Qwen3-Coder or Qwen3.6). The giants are for experimenting, not for fluid conversation.

## What you need

- A computer with at least **8 GB of RAM** (16 GB or more is better, according to the project).
- **22 GB free** on disk for the smallest model in the setup assistant. For the large models, a fast NVMe SSD.
- Internet to download the model. If you stop the download, it resumes where it left off.

## Installing on Windows

1. Open the repository, tap **Code** and then **Download ZIP**.
2. Unzip the file.
3. Double-click **START-HERE.bat**. If you don't have Python, it offers to install it.

## Installing on Linux (Ubuntu and Debian)

```
sudo apt install git python3 build-essential
git clone https://github.com/JustVugg/colibri
cd colibri
./start-here.sh
```

## Installing on Mac (with Homebrew)

```
xcode-select --install
brew install libomp git python
git clone https://github.com/JustVugg/colibri
cd colibri
./start-here.sh
```

## What the assistant does

1. **Checks your PC:** RAM, free disk space, processor and graphics cards.
2. **Recommends a model.** You answer a single question, and pressing Enter accepts the recommendation.
3. **Prepares the engine:** it compiles it or downloads the prebuilt version.
4. **Downloads the model** with a progress bar.
5. **Opens the chat** in your browser, at `http://127.0.0.1:8000/`.

To see all models compared against your machine before downloading, add `--list`:

```
./start-here.sh --list
```

On Windows it is `START-HERE.bat --list`. To store the models on another disk, use `--dir`.

## If you'd rather have your AI assistant install it

The project includes instructions for coding assistants. Review what it is going to install before accepting.

```
Set up colibri on this machine following docs/AI_SETUP.md from https://github.com/JustVugg/colibri
```

## Limits you should know

- **Speed:** the giant models answer very slowly on a home PC.
- **Disk:** some models take 167 GB, 429 GB and even 1.56 TB.
- **Licenses:** the engine is Apache-2.0, but each model has its own license. Check it before using it for work.
- **A moving project:** it is updated often; figures and models may change.
