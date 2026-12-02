---
title: "Amazon Ergo: what it is, what it costs and 3 ways to try it today"
summary: "Amazon's first open-weights model (1.1 trillion parameters): verified facts, Bedrock pricing and 3 ways to try it (Hugging Face chat, AWS Bedrock API or self-hosting). Full guide to read here; the PDF (in Spanish) downloads with your free account."
---
Amazon just launched **Ergo**, its first **open-weights** model: you can use it through an API, try it in a chat or download it. Here's **what it is, what it costs and 3 ways to try it today**, with facts checked against the official sources (December 2, 2026).

## Ergo in 30 seconds

| Fact | Value | Source |
|---|---|---|
| Launch | December 1, 2026 | Amazon and TechCrunch |
| Size | **1.1 trillion parameters** (mixture of experts), **55 billion active** per token | AWS Bedrock model card |
| Context | **1 million tokens** in, up to 128,000 out | AWS Bedrock model card |
| Speed | Over **400 tokens per second** on Bedrock; "turbo mode" at **2,200 tokens/s** | AWS (turbo is in limited preview) |
| Weights | Open on Hugging Face: `Amazon-FMR/Ergo` | Hugging Face |
| License | **Amazon Ergo Open-Weights License** (Amazon's own, not classic open source) | Hugging Face |
| Best at | Coding and long agentic tasks | Amazon |

The speed figures and benchmarks come **from Amazon**. There are no independent tests confirming them yet.

## Way 1: try it in a chat (the fastest)

1. Open the model page on Hugging Face.
2. Find the **Inference Providers** box and type your message in the chat.
3. You need a Hugging Face account. Provider usage may cost money depending on your plan.

=> [Open Ergo on Hugging Face](https://huggingface.co/Amazon-FMR/Ergo)

## Way 2: use it through the API with AWS Bedrock

This is the "official" way and the one that delivers the speed Amazon talks about.

1. **AWS account:** if you don't have one, create it at aws.amazon.com.
2. **API key:** in the Amazon Bedrock console, open *API keys* and generate a long-term key.
3. **Install the SDK** (the OpenAI one works):

```
pip install -U openai
```

4. **Save the key** in the `AWS_BEARER_TOKEN_BEDROCK` variable and run your first request:

```
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://bedrock-runtime.us-west-2.amazonaws.com/openai/v1",
    api_key=os.environ["AWS_BEARER_TOKEN_BEDROCK"],
)

resp = client.chat.completions.create(
    model="global.amazon.ergo-1.0",
    messages=[{"role": "user", "content": "Write a Python function that reverses a string."}],
    reasoning_effort="medium",
    max_completion_tokens=8192,
)
print(resp.choices[0].message.content)
```

=> [See the official model card on AWS](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html)

### What it costs on Bedrock

| Type | Input (per million tokens) | Output (per million tokens) |
|---|---|---|
| Global | **$1.00** | **$3.00** |
| US only | $1.10 | $3.30 |

### With your coding tools

According to AWS, Ergo works with **Codex, Kiro and OpenCode**, and with **Claude Code through a LiteLLM proxy**. The model card links the setup guide for each one.

## Way 3: download it and run it on your servers

The weights are open, so you can download it, fine-tune it with your data and serve it with **SGLang** or **vLLM**.

| Version | Download size |
|---|---|
| MXFP4 (`Amazon-FMR/Ergo`) | 626 GB |
| MXFP8 (`Amazon-FMR/Ergo-mxfp8`) | 1.17 TB |
| BF16 (`Amazon-FMR/Ergo-bf16`) | 2.22 TB |

**Heads up:** with over 600 GB of weights alone, this is for **servers with data-center GPUs**, not a regular computer. To try it yourself, use way 1 or 2.

## What to know before using it

- **Turbo mode** (2,200 tokens/s) is in **limited preview** and its price hasn't been announced.
- It works with **text only** (no images or audio).
- The license is Amazon's: review it before putting the model in a commercial product.
- The comparisons with other models were published by Amazon; test it on your own tasks before switching.

## Sources

- [Amazon's official announcement](https://www.aboutamazon.com/amazon-ergo)
- [AWS Bedrock model card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html)
- [Model on Hugging Face](https://huggingface.co/Amazon-FMR/Ergo)
- [TechCrunch, December 1, 2026](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/)
