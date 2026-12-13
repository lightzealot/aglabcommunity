---
title: "Echo Dot Assist: swap Alexa's brain for Claude (guide)"
summary: "Turn an old Echo Dot into a Home Assistant speaker that answers with Claude: which Echos work, what you need, the install in 5 steps, a prompt for Claude Code and the risks. The downloadable PDF is in Spanish."
---
## What it is

**Echo Dot Assist** is a free, open-source project (MIT license) that takes Alexa's brain out of an Amazon Echo and turns it into a **Home Assistant** speaker. It keeps the Echo's microphone and wake word, but it no longer talks to Amazon: it talks to your Home Assistant, and there you choose who answers, for example **Claude**.

As of 13-12-2026 it has about 2,200 stars on GitHub and gets updates almost every day.

=> [See the project on GitHub](https://github.com/Gamer92000/echo-dot-assist)

## Which Echo works

| Model | Status (checked on 13-12-2026) |
|---|---|
| Echo Dot 2nd gen (2016) | Works, over micro-USB, no soldering |
| Echo Dot 3rd gen | Works (careful: the 2019-2020 one with code C78MP8 and the one with a clock don't) |
| Echo 2nd gen (2017) | Works, but you open it and solder the USB |
| Echo Show 5 and Echo Show 8 (1st and 2nd gen) | Work, over micro-USB, no soldering |
| Echo Input (2018) | Works, no built-in speaker |
| Echo Dot 5th gen and Echo 4th gen | In testing: soldering and a manual install |

Before buying a used one, check the exact model in the [list of supported Echos](https://github.com/Gamer92000/echo-dot-assist#supported-echos).

## What you need

| Requirement | Detail |
|---|---|
| A supported Echo | The older its software version, the likelier the unlock works. **Don't set it up with the Alexa app or put it on Wi-Fi** before installing: an update can close the unlock |
| A Linux PC | Linux installed or from a USB stick (macOS, a virtual machine or WSL won't do, because the unlock needs direct USB). If your Echo is already unlocked, Windows with Git Bash also works |
| Home Assistant 2026.8 or later | With a working voice assistant (Assist): speech to text, conversation agent and text to speech |
| Regular Wi-Fi | WPA2 password or none, reaching your Home Assistant |

## How to install it in 5 steps

1. Open **Claude Code** on your Linux PC and paste the prompt below: it downloads the project and walks you through the install.
2. The installer (`scripts/setup.sh`) checks your PC, downloads what's missing and asks you to plug the Echo in over USB.
3. **You do the unlock by hand**, following your model's XDA thread that the installer shows you. That step isn't automated, at its author's request. It wipes the Echo, so it asks you to type `yes` first.
4. The installer finishes on its own: it installs the software, joins your Wi-Fi and leaves it ready.
5. The Echo shows up in Home Assistant: add it, pick your voice assistant and say "Alexa".

```
Clone https://github.com/Gamer92000/echo-dot-assist and read the README and the page for my Echo model (it's a 3rd gen Echo Dot; confirm it with me before going on). Check that my PC meets the requirements, install what's missing and run scripts/setup.sh. Explain each step before running it and tell me when I have to do something by hand, like the unlock. Don't run anything that wipes or unlocks the Echo until I say yes.
```

## Give it Claude as its brain

The Echo talks to **Home Assistant's voice assistant**. For Claude to answer:

1. In Home Assistant, add the **Anthropic** integration with your Claude API key (pay as you go).
2. Create or edit your voice assistant and pick Claude as the **conversation agent**.
3. On the Echo, choose that assistant. From then on, Claude answers what you say to the Echo, and it can turn on lights, raise blinds or change the thermostat of anything you have in Home Assistant.

If you prefer ChatGPT, the step is the same with the OpenAI integration.

## What to know first

- **It's at your own risk.** The project itself warns that its code was written by an AI (Claude), has no audit and that the install can brick the Echo for good.
- **The unlock is manual** and depends on your Echo's software version: if it updated, it may not work.
- **The "10 dollars"** is what a used Echo Dot usually costs on Marketplace; prices change by country and condition.
- **Safety:** before giving Claude control of locks or the front door, think about what happens if it misunderstands an order. Start with lights and music.

=> [See the project on GitHub](https://github.com/Gamer92000/echo-dot-assist)
