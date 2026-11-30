---
title: "Free AI models with a single API key: APInex guide"
summary: "If you pay for your API keys every month, here is how to try APInex: what is free and on what conditions, the 11 models that need no subscription and how to paste the key into Claude Code, Codex or your app. It is a third-party service. Read the full guide here; the PDF (in Spanish) downloads with your free account."
---
APInex is a third-party service that gives you **a single API key** to use several AI models, with a free group that includes GPT-6 Luna, DeepSeek V4, GLM 5.3 and Qwen 3.8 Max. Here you get the link, how to get your key and how to paste it into Claude Code, Codex or your app.

=> [Open APInex](https://apinex.bond)

**Before you start:** it is not from OpenAI, Anthropic or Google, and it is not affiliated with them. Everything you send goes through its servers. Use it for tests and personal projects, and don't give it private code, keys or client data. We haven't reviewed its terms or data policy: read them before signing up.

## What is free and what isn't

| Fact (checked on Nov. 28, 2026) | Value |
|---|---|
| Daily tokens on free models | 25 million, **after a one-time top-up of $5 or more** |
| Daily check-in | Required if you have no subscription |
| Quota reset | Every day at 00:00 UTC (7:00 p.m. in Bogotá) |
| Quota usage | Each free model multiplies consumption by ×1 to ×5 |
| `free/` models without subscription | 11 (others on the list require a subscription) |

With a ×4 model, your 25 million go as far as about 6.25 million real tokens. We haven't checked how much an account that never topped up gets.

## Free models without a subscription

- GPT-6 Luna
- DeepSeek V4 Pro, V4 Flash and V4.1 Flash
- GLM 5.3, GLM 5.3 Flash and GLM 5.3 FlashX
- Qwen 3.8 Max
- Gemini 4 Hydrogen
- MiniMax M3.1 Flash
- Drex 2.0

The list changes. See the current one, with each multiplier, at [apinex.bond/models](https://apinex.bond/models).

## Step 1. Create your account

1. Go to [apinex.bond](https://apinex.bond) and tap **Register**.
2. Sign-up is with Google and asks for a personal `@gmail.com` account. Use a secondary account if you don't want to link your main one.
3. Read the terms and the privacy policy before accepting them.

## Step 2. Copy your API key

In the dashboard, create a key and copy it. It starts with `sk-apx`. Keep it like a password: don't paste it into a chat or upload it to GitHub.

The OpenAI-compatible address is:

```
https://api.apinex.bond/v1
```

## Step 3. Test it

Put your key in the first line and run this in a Mac, Linux or Git Bash terminal:

```
export APINEX_KEY="sk-apx-your-key"
curl https://api.apinex.bond/v1/chat/completions \
  -H "Authorization: Bearer $APINEX_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"free/glm-5.3","messages":[{"role":"user","content":"Reply only: it works"}]}'
```

## Step 4. Use it in Claude Code

According to APInex's guide, two variables are enough. Type them **only in the terminal where you are going to test**, not in your profile: while they are active, your messages and your code go to APInex.

```
export ANTHROPIC_BASE_URL="https://api.apinex.bond"
export ANTHROPIC_API_KEY="sk-apx-your-key"
claude --model free/glm-5.3
```

In PowerShell:

```
$env:ANTHROPIC_BASE_URL="https://api.apinex.bond"
$env:ANTHROPIC_API_KEY="sk-apx-your-key"
claude --model free/glm-5.3
```

To go back to your normal Claude, close that terminal. Their website also offers a command that downloads a script and runs it: we don't recommend it, use the variables instead.

## Step 5. Codex or another app

APInex's guide for Codex uses these variables:

```
export OPENAI_BASE_URL="https://api.apinex.bond/v1"
export OPENAI_API_KEY="sk-apx-your-key"
```

If your version of Codex doesn't pick them up, define the provider in its configuration file. In any other OpenAI-compatible app, paste the base address, your key and the model name.

We haven't tested these setups with an account of our own: they come from the guides at [apinex.bond/integrations](https://apinex.bond/integrations).

## Prompt to ask your agent for help

```
I want to try an OpenAI-compatible API in a test project, with no private data.
Base address: https://api.apinex.bond/v1
Model: free/glm-5.3
The key is in the APINEX_KEY environment variable. Don't write it into any file.
Create a minimal script that asks the model a question, shows the answer and the tokens used, and explains any error in plain words.
```

## If something fails

- **401:** the key was copied wrong or you revoked it.
- **It won't let you use a free model:** check today's check-in and whether that model requires a subscription.
- **You ran out of quota:** wait for the reset or switch to a model with a lower multiplier.
- **Slow answers or outages:** check the service status on their website. Don't use it for anything that can't fail.
