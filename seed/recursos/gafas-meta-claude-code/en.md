---
title: "Ray-Ban Meta + Claude Code: connect your glasses with VisionClaude"
summary: "Connect your iPhone or Ray-Ban Meta glasses to Claude Code with the open source VisionClaude project. Requirements, 5 steps and safe permissions. The PDF is in Spanish."
---

## What it is

**VisionClaude** is an open source project (MIT license) that connects the camera and voice of your iPhone, or of **Ray-Ban Meta** glasses, to your **Claude Code** session. Claude sees what you see, answers out loud and can use the MCP tools and skills you already have connected.

Repo: [github.com/mrdulasolutions/visionclaude](https://github.com/mrdulasolutions/visionclaude) (259 stars on 2026-12-09, last change on 2026-05-25). It is a small project and is not official from Anthropic or Meta.

## What you need

| Requirement | How to get it |
|---|---|
| Mac with macOS 13 or later | Required: the app is built with Xcode |
| Xcode 15 or later | Mac App Store |
| iPhone with iOS 17 or later and a USB cable | It must be a physical phone |
| Node.js 18+ | `brew install node` |
| Bun | `curl -fsSL https://bun.sh/install \| bash` |
| Claude Code | `npm install -g @anthropic-ai/claude-code` |
| Ray-Ban Meta glasses | Optional: you can try it with just the iPhone camera |

## Step 1. Clone and install

```bash
git clone https://github.com/mrdulasolutions/visionclaude.git
cd visionclaude/ClaudeVision
./setup.sh
```

The installer checks dependencies, asks for keys and generates the Xcode project.

## Step 2. Connect the channel to Claude Code

In your project's `.mcp.json` file add (change the path to yours):

```json
{
  "mcpServers": {
    "visionclaude": {
      "command": "bun",
      "args": ["run", "/path/to/visionclaude/ClaudeVision/channel/server.ts"]
    }
  }
}
```

Then open Claude Code with the channel enabled:

```bash
claude --dangerously-load-development-channels "server:visionclaude"
```

The word `dangerously` is there for a reason: you are loading a development channel. Read the code first and use it in a test project.

## Step 3. Get your token

Open `http://localhost:18790` on your Mac. You will see the **Channel Token** and your **Mac's IP**. Do not share the token or show it on screen.

## Step 4. Connect the iPhone

In the VisionClaude app, open **Settings** and fill in **Host** (your Mac's IP), **Port** `18790` and **Channel Token**. Tap **Connect** and wait for the green indicator. The iPhone and the Mac must be able to see each other on the network.

## Step 5. Connect the Ray-Ban Meta glasses

1. Install the **Meta AI** app and pair the glasses over Bluetooth.
2. Turn on **developer mode**: Meta AI → Settings → your glasses → Developer Mode.
3. Restart the glasses.
4. On [developers.meta.com](https://developers.meta.com) create an app → Wearables → iOS setup (Team ID and Bundle ID `com.claudevision.app`) → create a version and assign it to a release channel.
5. In VisionClaude: Settings → **Connect Glasses via Meta AI** and approve.
6. Switch the camera source to **Meta Ray-Ban**.

With the glasses the video is 720p at 30 fps; with the iPhone, 1080p.

## What you can ask

```
What am I looking at?
```

```
Read this sign and translate it into English.
```

```
What brand and product is this?
```

```
Email this to my team.
```

Email works if you already have an email MCP connected in your session.

## Permissions: start with the safe option

Claude Code asks you to approve each action. To pre-approve only the replies, add this to `.claude/settings.local.json`:

```json
{
  "permissions": {
    "allow": [
      "mcp__visionclaude__reply",
      "mcp__visionclaude__edit_message",
      "Read(~/.claude/channels/visionclaude/**)"
    ]
  }
}
```

The repo also shows a mode that skips every permission. I do not recommend it: anything the camera sees could end up as an action you never reviewed.

## Before you use it outside

- What the camera looks at is sent to Claude. Do not record people without telling them and do not point it at private documents.
- The glasses are subject to Meta's developer terms.

=> [See the VisionClaude repo](https://github.com/mrdulasolutions/visionclaude)
