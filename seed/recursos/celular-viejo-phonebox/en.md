---
title: "Your old phone has been asleep in a drawer for years: put it to work for free with PhoneBox"
summary: "Turn an old Android phone into a desk panel for your PC: live temperature and memory, close frozen apps with one tap, Claude Code alerts with an Allow button, and a night clock. Full guide to read here; the PDF (in Spanish) downloads with your free account."
---
Your old phone has been **asleep in a drawer** for years. With **PhoneBox** (free and open source) it stays plugged into your PC and works as a **watchman** (live temperature, memory and graphics), a **bouncer** (closes frozen apps with one tap), an **assistant** (tells you when Claude Code finishes and lets you tap **Allow** without going to the keyboard) and a **clock** at night.

## What you need

| What | Details |
|---|---|
| An **Android 5.0 or newer** phone | Android 6 or newer is recommended. The battery doesn't need to hold a charge: it stays plugged in |
| A PC with **Windows 10/11**, **Linux** or **macOS** | The desktop agent is installed there |
| A USB **data cable** (or the same Wi-Fi network) | USB needs USB debugging turned on; Wi-Fi doesn't |

The phone app is **not in any app store**: it only comes from the official releases of the repository.

=> [Official PhoneBox repository](https://github.com/ersinkoc/phonebox)

## 1. Install the agent on your PC

**Windows:** open PowerShell (normal, not as administrator) and paste:

```
irm https://raw.githubusercontent.com/ersinkoc/phonebox/main/setup.ps1 | iex
```

**Linux or macOS:** in the terminal, as your own user:

```
curl -fsSL https://raw.githubusercontent.com/ersinkoc/phonebox/main/setup.sh | bash
```

The installer downloads the latest release, checks its SHA-256 checksum and opens the settings at `http://127.0.0.1:8765`. On Windows the agent is not signed yet, so **SmartScreen or your antivirus may warn you**. If you want, read the script before running it (it's in the repo).

## 2. Connect the phone

**With a cable (recommended):**
1. On the phone turn on **Developer options → USB debugging**.
2. Connect it to the PC with a data cable and accept the authorization prompt on the phone.
3. Let the installer add the app, or use **Settings → General → Install the phone app**.

**Wi-Fi only:**
1. Install the APK from the [latest release](https://github.com/ersinkoc/phonebox/releases/latest).
2. In the settings (`http://127.0.0.1:8765`) turn on **General → Wi-Fi & Tailscale → Let the phone connect without the USB cable**, click **Save** and then **Restart to apply**.
3. Choose **Pair a phone over Wi-Fi**, scan the QR code and confirm the check code.

Authorize USB debugging **only on computers you trust**.

## 3. Give it its three jobs

| Job | What it does | Where to turn it on |
|---|---|---|
| **Watchman** | Live CPU, GPU, RAM, disks, network and ping | **System** template in **Pages** |
| **Bouncer** | Lists the heaviest apps; tap one to close it | **Processes** widget (it only ends processes in your session, never Windows-critical ones) |
| **Assistant** | Shows your Claude Code sessions and their permission prompts with **Allow** and **Deny** | **Settings → General → Claude Code permission prompts → Install hook** |

Open `http://127.0.0.1:8765`, go to **Pages**, choose a template, drag the widgets and click **Save**. **Live preview** shows your changes with real data. On the phone, swipe or use the volume keys to change pages.

## 4. Ask Claude to do it

If you use Claude Code, it can do the installation with you. Paste this:

```
I want to turn my old Android phone into a panel for my PC with PhoneBox (github.com/ersinkoc/phonebox).
Read the repository's README and docs/SETUP.md, tell me which install command fits my system
and explain what it does before running it. Then guide me step by step to connect the phone over USB
and turn on the Claude Code permission prompts on the phone.
```

## 5. The night shift

PhoneBox can **dim the screen and stay on as a clock** at night, and it moves the panel a few pixels every few minutes to protect the screen. The **Nightstand** template has a clock, the moon and battery care.

## Good to know

- **Repository figures as of 30-11-2026:** MIT license, version v0.10.4, 142 widgets and 30 templates according to the README.
- Claude Code permissions from the phone: if the phone isn't connected or you don't answer in time, **Claude asks you in the terminal as usual**.
- There are many copies (forks) with other figures; always use the original repository by **ersinkoc**.
- There is an experimental iPhone app, but it has no published releases and lacks the Android panel features.
