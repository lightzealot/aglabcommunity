---
title: "A private AI on your 8 GB graphics card: install Loyal 6GB"
summary: "How to download, build and run Loyal 6GB on your computer so your files never leave it, with four ready prompts. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
Every file you upload to a cloud AI leaves your computer. **Loyal 6GB** runs inside your own graphics card: what you type stays on your machine. It's a **27-billion-parameter** model based on Alibaba's Qwen 3.8, compressed from 53.8 GB to **6.16 GB**, under the **Apache 2.0** license.

> Source: official LoyalAI/loyal-6gb model card on Hugging Face, checked on December 24, 2026. This is the first checkpoint and its authors are still training it.

=> [See Loyal 6GB on Hugging Face](https://huggingface.co/LoyalAI/loyal-6gb)

## How it fits in so little

Almost every number in the model is stored as **−1, 0 or +1** instead of a 16-bit number. That makes it 8.7 times smaller. In the benchmarks Loyal publishes, it beat the full model in all six:

| What it measures | Benchmark | Full Qwen 3.8 | Loyal 6GB |
|---|---|---|---|
| Following instructions | IFEval | 91.3 | **91.8** |
| New instructions | IFBench | 71.0 | **75.9** |
| Solving user problems | τ²-bench | 80.6 | **82.4** |
| Tool calling | BFCL v3 | 71.2 | **76.2** |
| Tools and memory | BFCL v4 | 70.8 | **75.0** |
| Completing tasks | τ³-bench | 72.8 | **84.2** |

These figures come from the company itself; I found no independent verification.

## What you need

- **An NVIDIA card with 8 GB of VRAM** or more. A CPU-only build is possible, but slower.
- **About 15 GB of free disk space** for the model and the build.
- **git**, **CMake**, a C++ compiler (on Windows, Visual Studio Build Tools) and the **CUDA Toolkit**.
- The **Hugging Face CLI** (the `hf` command).

On Windows, run the commands in this guide in **Git Bash** or **WSL**.

## The easy way: let your agent install it

Open **Claude Code, Codex** or whichever agent you use and paste this:

```
Install the Loyal 6GB model on my computer so I can use it locally:
https://huggingface.co/LoyalAI/loyal-6gb
Follow the Quick start in its README.
1. Check my system, my graphics card and how much free VRAM I have.
2. Check that git, CMake, a C++ compiler, the CUDA Toolkit and the Hugging Face CLI are installed. Tell me what's missing and ask before installing anything.
3. Download the model and verify the SHA-256 against the SHA256SUMS file.
4. Clone llama.cpp at the commit in runtime/llama-cpp-base-commit.txt, apply the patch runtime/llama-cpp-explicit-post.patch and build llama-server.
5. Start it with --gpu-layers 99 and --ctx-size 8192, on 127.0.0.1 only. If it doesn't fit, lower the context.
6. Ask it a test question and tell me how much VRAM it uses and how many tokens per second it generates.
```

## Step by step, by hand

**1. Download the model.** It's a single 6.16 GB file, plus the patch and the license:

```
hf download LoyalAI/loyal-6gb --local-dir loyal-6gb
```

**2. Build llama.cpp with the patch.** It must be the commit the model specifies; the regular llama.cpp version won't load it properly:

```
git clone https://github.com/ggml-org/llama.cpp
cd llama.cpp
git checkout $(cat ../loyal-6gb/runtime/llama-cpp-base-commit.txt)
git apply ../loyal-6gb/runtime/llama-cpp-explicit-post.patch
cmake -B build -DGGML_CUDA=ON
cmake --build build --config Release -j --target llama-server
```

**3. Start the server:**

```
./build/bin/llama-server \
  --model ../loyal-6gb/loyal-6gb.gguf \
  --alias loyal \
  --ctx-size 8192 \
  --gpu-layers 99 \
  --flash-attn on \
  --jinja \
  --reasoning-format deepseek \
  --temp 1.0 --top-p 0.95 --top-k 20 --min-p 0 \
  --presence-penalty 1.5 \
  --host 127.0.0.1 --port 8080
```

On Windows the program usually ends up in `build/bin/Release/llama-server.exe`.

**4. Open** `http://127.0.0.1:8080` **in your browser** and write to it. To confirm it's local, disconnect the internet and ask again.

## If it doesn't fit in 8 GB

- **Lower the context.** The model supports 262,144 tokens, but that memory is added to the 6.16 GB. Start with `--ctx-size 8192` and raise it gradually.
- **Close whatever uses the card:** games, video editors and browsers with many tabs.
- **If it still fails,** lower `--gpu-layers` to leave some layers on the CPU. It will be slower.
- **It repeats itself or changes names:** lower `--presence-penalty` from 1.5 toward 0.

## Four uses with a ready prompt

### 1. Inbox

```
I'm going to paste customer messages. Sort them into three groups: wants to buy, needs help, not important.
For each person who wants to buy, write a short, friendly reply with the next step.
Don't make up prices or dates: if something is missing, write [MISSING].

MESSAGES:
[paste the messages here]
```

### 2. A month of content

```
These are comments from videos in my niche. Group them by what people ask for or don't understand, from most to least repeated.
Then give me 30 post ideas. For each one: hook, what I teach and which comment inspired it.

COMMENTS:
[paste the comments here]
```

### 3. Private files

```
Read this contract and answer in plain language:
1. What it requires me to do, and by when.
2. What happens if either party breaks it.
3. Which clauses I should review with a lawyer, and why.
Quote the exact text of every clause you mention.

CONTRACT:
[paste the text here]
```

### 4. Night support

```
You are the support assistant for [business]. Answer only with the information below.
If the answer isn't there, say: "I'll check with the team and write to you tomorrow", and summarize the case in one line for me.

BUSINESS INFORMATION:
[hours, shipping, exchanges, FAQ]
```

## What to know before using it in a business

- **It doesn't read your email by itself.** To check an inbox, look up orders or open tickets you have to connect tools. The server offers an OpenAI-compatible API at `http://127.0.0.1:8080/v1` and supports tool calls.
- **Keep it on 127.0.0.1.** That way it only answers your computer. If you open it to an office network, add a password and access control.
- **Local doesn't mean automatically compliant.** A law firm or clinic still has to follow its data rules: encryption, permissions and backups.
- **Review what it writes** before sending it to a customer. Like any AI, it can be wrong.
- **Check the download** against the official SHA-256: `fd6c4ab8bad7bd626b70c14fe139818b2501c54ced96130672afc01aed8ec079`.
