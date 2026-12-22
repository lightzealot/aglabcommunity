---
title: "5 free tools so you stop doing messages, reports and calls by hand"
summary: "How to install Chatwoot, VoiceStudio, Metabase, n8n and LiveKit on your computer or a server, what each one replaces, how much you can save and what you still pay for. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
Answering messages, building reports and taking calls by hand eats your day. These **five open-source or source-available tools** run on your computer or a server and do a good part of that work.

> Data from official pages and repositories, checked on December 22, 2026. Prices and licenses may change. The downloadable PDF is in Spanish.

## The five and what they replace

| Tool | What it does | Replaces | License |
|---|---|---|---|
| Chatwoot | WhatsApp, Instagram and Messenger in one inbox | ManyChat | MIT (the enterprise folder is different) |
| VoiceStudio | AI voice and dubbing on your own machine | ElevenLabs | AGPL-3.0 |
| Metabase | Sales or inventory dashboards | Power BI | AGPL (commercial editions exist) |
| n8n | Agents and automations | Zapier or Make | Sustainable Use License (not strictly open source) |
| LiveKit | Voice agents that answer and make calls | Vapi or Retell | Apache 2.0 |

## How much you can save (team of 5)

| Replaces | Plan compared | USD per month |
|---|---|---|
| ManyChat | Pro, billed yearly (includes 3 users, not 5) | 29 |
| ElevenLabs | Creator, billed monthly | 22 |
| Power BI | Pro, 14 per person x 5, billed yearly | 70 |
| Zapier | Professional, from, billed yearly | 19.99 |
| Retell | Voice infrastructure only: 0.055 per minute x 1,000 minutes | 55 |
| **Total** | **about 2,351.88 per year** | **195.99** |

It does not subtract what you still pay: server, WhatsApp API, telephony and AI models.

## What you need

- **Docker Desktop** (Windows or Mac) or Docker on Linux, for Chatwoot, Metabase and n8n.
- **Disk:** VoiceStudio asks for about 10 GB free on Windows 10/11 (x64). An NVIDIA GPU is optional: it runs on the CPU, just slower.
- **Watch the ports:** Chatwoot and Metabase both use 3000. In this guide Metabase goes on **3001**.

## Let your agent install them (one at a time)

Open Claude Code, Codex or your agent and paste this:

```
I want to install on my computer, one at a time and testing each before moving on:
1) n8n (port 5678), 2) Metabase (port 3001), 3) Chatwoot (port 3000),
4) VoiceStudio and 5) LiveKit.
Use each project's official documentation. Before each step tell me what you will install.
If Docker is missing, tell me how to install it. Create passwords and secrets in local files,
do not ask me for them in the chat or show them. Do not expose any port to the internet.
```

## 1. n8n

```
docker volume create n8n_data
docker run -d --restart unless-stopped --name n8n -p 127.0.0.1:5678:5678 -e GENERIC_TIMEZONE="America/Bogota" -e TZ="America/Bogota" -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

Open `http://localhost:5678`. Change the time zone to yours.

## 2. Metabase

```
docker run -d -p 127.0.0.1:3001:3000 --name metabase metabase/metabase
```

Open `http://localhost:3001`. It ships with an internal database (H2): if you delete the container you lose your work. For real use, connect it to Postgres with the `MB_DB_*` variables.

=> [Install Metabase with Docker](https://www.metabase.com/docs/latest/installation-and-operation/running-metabase-on-docker)

## 3. Chatwoot

The official guide targets Linux; on Windows use Docker Desktop and, in PowerShell, `curl.exe -o` instead of `wget -O`.

```
wget -O .env https://raw.githubusercontent.com/chatwoot/chatwoot/develop/.env.example
wget -O docker-compose.yaml https://raw.githubusercontent.com/chatwoot/chatwoot/develop/docker-compose.production.yaml
```

Edit `.env` and `docker-compose.yaml` (Postgres and Redis passwords, and the secrets), then:

```
docker compose run --rm rails bundle exec rails db:chatwoot_prepare
docker compose up -d
```

It runs at `http://localhost:3000`. To connect WhatsApp, Instagram and Messenger you need a domain with HTTPS and Meta accounts.

=> [Chatwoot Docker guide](https://developers.chatwoot.com/self-hosted/deployment/docker)

## 4. VoiceStudio

In PowerShell (not as administrator):

```
irm https://voicestudio.sh/install.ps1 | iex
```

On Mac or Linux: `curl -fsSL https://voicestudio.sh/install | sh`. The repository releases also offer an installer.

=> [VoiceStudio on GitHub](https://github.com/debpalash/VoiceStudio)

## 5. LiveKit

1. Download the server from LiveKit releases and try it locally with `livekit-server --dev` (listens on `127.0.0.1:7880`; the test keys are for development only).
2. For your first voice agent, the official quickstart uses LiveKit Cloud: install the CLI, sign in and create the project:

```
winget install LiveKit.LiveKitCLI
lk cloud auth
lk agent init my-agent --template agent-starter-python
cd my-agent
lk agent dev
```

If you want everything on your own server, you need your own speech-to-text, model and voice keys. Real phone calls also need paid telephony.

=> [Local server](https://docs.livekit.io/home/self-hosting/local/)
=> [First voice agent](https://docs.livekit.io/agents/start/voice-ai-quickstart/)

## Running 24/7 and limits

- On your computer they only work while it is on. To answer all the time, put them on a server (paid separately), with HTTPS, strong passwords and backups.
- On top of the server you pay the **WhatsApp API**, **telephony** and **AI models**.
- **n8n** can be used in your business, but its license limits reselling it as a service. **Chatwoot** and **Metabase** have separately paid features.
