---
title: "Your PC can't handle heavy AI: borrow a GPU from Google Colab"
summary: "How to request a GPU in Google Colab with your Gemini plan, connect it to Claude Code with Colab MCP, and what to do if the G4 is missing or full. The PDF is in Spanish and downloads with your free account."
---
Want to run a large AI model or render a 3D animation and your computer can't? **Google Colab** lends you its GPUs from the browser, and **Google AI Pro** gives you **200 compute units** to use them. The most powerful one you'll hear about is the **G4** (NVIDIA RTX PRO 6000, **96 GB** of memory, three times an RTX 5090).

> Before you start: in August 2026 Google limited the G4 to the **Pro+** plan "for the time being" and said it wanted to bring it back to Pro. In December some AI Pro users report getting it, but that is not an official announcement and **I haven't tested it on my account**. If it doesn't show up, see "If the G4 is missing".

=> [Open Google Colab](https://colab.research.google.com)

## What you need

- A paid **Google AI Pro** plan (not the free trial).
- To be **18 or older**.
- A country where Colab is offered through Google One (Colombia, Mexico, Argentina, Chile, Peru, Ecuador, Spain and Brazil, among others).
- On a family plan, the Colab benefit is for the plan **manager**.
- **Web** only.
- To connect it to Claude Code: **Claude Code** on your computer, **git** and **uv**.

## Step by step: request the GPU

| Step | What you do |
|---|---|
| 1 | Go to **colab.research.google.com** with the same Google account as your plan. |
| 2 | Click **New notebook**. |
| 3 | Top menu: **Runtime** → **Change runtime type**. |
| 4 | Under **Hardware accelerator** choose the **G4 GPU** and click **Save**. |
| 5 | Check what you got: type `!nvidia-smi` in a cell and run it. |

Signed out you only see CPU, T4 GPU and TPU v5e-1: that's normal. Sign in and open the dialog again.

## If the G4 is missing or full

**It isn't listed:**
1. Check you're on the plan's account, the plan is paid (not the trial) and you are the manager.
2. Check your country is on Google's list.
3. If all is fine, your plan may not include it today (the August Pro+ limit). Don't pay for a bigger plan on a promise: test with a GPU that does show up (for example the T4).

**It's listed but you don't get it, or it disconnects:**
1. Google says availability is **not guaranteed**, even when you pay. Try later.
2. Pick another GPU so you don't lose the session.
3. Some users report the G4 disconnecting after a few minutes: **save your results** as you go.

## Connect it to Claude Code with Colab MCP

**Colab MCP** is Google's official open-source tool (Apache 2.0) that lets Claude Code drive a Colab notebook: Claude runs on your computer, a Colab tab opens in your browser and the heavy work runs on Google's GPU.

=> [See Colab MCP on GitHub](https://github.com/googlecolab/colab-mcp)

Paste this into Claude Code:

```
Connect Google Colab to Claude Code with Colab MCP (https://github.com/googlecolab/colab-mcp).
1. Check I have git and uv. If uv is missing, install it with: pip install uv
2. Add the server: claude mcp add --transport stdio colab-mcp -- uvx git+https://github.com/googlecolab/colab-mcp
3. Read the repo README, make sure nothing is missing and tell me when to restart Claude Code.
4. Don't ask me for passwords: if a Colab tab opens, I'll sign in myself.
```

Restart Claude Code and paste this second message:

```
Open the Colab connection (tool open_colab_browser_connection).
I'll choose the GPU in the tab that opens. When I tell you, run nvidia-smi and tell me which GPU we got.
If it isn't the one I chose, stop and tell me before spending more units.
```

In the tab that opens, repeat steps 3 and 4: it is a new notebook.

## What to ask for

- "Download an open AI model that fits in this GPU's memory and ask it three questions."
- "Render this Blender 3D animation on the GPU and download the video for me."
- "Before starting, tell me roughly how many units this will use and save the result to my Drive."

When the runtime shuts down **its files are deleted**: download or save to Drive what you want to keep.

## Credits and how not to waste them

- AI Pro includes **200 compute units** (Google's page doesn't say in that line how often they renew; check your balance in Colab).
- Third-party measurements put the G4 at about **9 to 10 units per hour**, roughly **20 hours**. It's an estimate, not a Google figure.
- When they run out, Colab goes back to the free-tier rules. You don't get an extra bill for that.
- When you finish, use **Runtime → Disconnect and delete runtime** so it stops spending.

## Sources (checked December 25, 2026)

- Google One, Colab benefits: https://support.google.com/googleone/answer/14534406
- Colab FAQ (availability not guaranteed): https://research.google.com/colaboratory/faq.html
- August notice about the G4: https://github.com/googlecolab/colabtools/issues/6076
- December report from an AI Pro user with a G4: https://github.com/googlecolab/colabtools/issues/6474
- G4 and its 96 GB: https://cloud.google.com/blog/products/compute/g4-vms-powered-by-nvidia-rtx-6000-blackwell-gpus-are-ga
- Consumption estimate: https://fastero.com/blog/colab-compute-units
