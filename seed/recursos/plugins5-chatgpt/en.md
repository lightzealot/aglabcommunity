---
title: "5 ChatGPT plugins to stop doing everything by hand"
summary: "Gmail, Notion, Slack, Apify and Zernio inside ChatGPT: how to connect each one and a ready-to-copy prompt for every plugin. Apify gives 5 USD of free usage each month and Zernio is free for up to 2 accounts. Full guide to read here; the PDF (in Spanish) downloads with your free account."
---
If your day disappears into emails, notes and messages, these **five ChatGPT plugins** give you hours back: Gmail, Notion, Slack, Apify and Zernio. Here is how to connect each one, plus a prompt ready to copy. Facts checked on December 13, 2026.

## What you need

| What | Details |
|---|---|
| ChatGPT | An account. Slack and custom connectors (Apify) require a paid ChatGPT plan. |
| Accounts | One for each service: Gmail, Notion, Slack, Apify and Zernio. |
| Where to connect | In ChatGPT: **Settings > Plugins**. Older mobile versions show it as **Apps**. |
| Price | The plugins cost nothing extra. Apify gives 5 USD of free usage per month and Zernio is free for up to 2 accounts. |

## How to connect a plugin

1. Open ChatGPT and go to **Settings > Plugins**.
2. Find the plugin and click **Install plugin** if it shows up.
3. Click **Connect** and sign in with the account that holds your information.
4. In a new chat, ask for the task in plain language. Before any action with an effect outside ChatGPT, it asks for your permission.

=> [OpenAI help: plugins and connected apps](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt)

## 1. Gmail: a clean inbox every morning

Connect it from **Settings > Plugins > Gmail**. ChatGPT reads and searches your email; you decide what gets answered.

```
Review my emails from the last 24 hours. Sort them into: urgent, reply today, can wait and promotions. For each "reply today" email, write me a short, friendly reply draft in my tone, ready to copy.
```

## 2. Notion: from messy notes to tasks

Connect it from **Settings > Plugins > Notion > Connect**. Depending on your account and permissions, ChatGPT can read your pages and also create or update pages (it always asks for approval).

```
Read my Notion page "Notes of the week". Turn everything messy into a task list with: task, priority (high, medium, low), suggested date and a concrete next step. If you can, create it as a new page called "Tasks this week".
```

## 3. Slack: catch up in one minute

Connect it from **Settings > Plugins > Slack > Connect** (requires a paid ChatGPT plan). It searches the channels, threads and DMs you already have access to.

```
Review the #general channel and my direct messages from today. What did we decide while I was gone? Give me: decisions made, tasks assigned to me, questions asked to me and who is waiting for my reply.
```

## 4. Apify: leads from Google Maps and a look at your competitors

Apify is not in the plugin list: you add it as a **custom connector** (MCP server). You need ChatGPT **Developer mode**, which requires a paid plan.

1. In ChatGPT, turn on **Developer mode**.
2. Go to **Settings > Apps & Connectors > Create**. If you don't see **Create**, turn on Developer mode or reload the page.
3. Fill in the fields: name `apify-mcp`, a description, and in **MCP Server URL** paste:

```
https://mcp.apify.com
```

4. For authentication choose **OAuth**, click **Create** and authorize with your Apify account.
5. In a new chat, click **+** next to the text box, open **More** and choose your Apify connector.

Apify's **Free** plan includes **5 USD of usage that renews every month**, no card needed (apify.com/pricing, 12-13-2026).

```
Use Apify to pull the first 30 Google Maps results for "dentists in Medellín": name, phone, website, rating and number of reviews. Put them in a table and flag the ones with no website: those are my best prospects.
```

=> [Apify's official ChatGPT guide](https://docs.apify.com/integrations/chatgpt)

## 5. Zernio: schedule your social posts and see what worked

In ChatGPT open **Plugins**, search for **Zernio**, click **Install plugin** and then **Authorize**. No key to paste. Zernio is **free for up to 2 accounts** (zernio.com/pricing, 12-13-2026).

```
Show me how my Instagram posts did over the last 30 days, in a table by week. Tell me which one was best and why you think it worked. Then write 3 posts in that same style and schedule them for Tuesday, Thursday and Saturday at 7 p.m.; before scheduling, show me the final text.
```

=> [Zernio for ChatGPT](https://zernio.com/chatgpt)

## Limits worth knowing

- **Gmail:** what's certain is that it reads and searches your email. If your connection doesn't offer saving drafts, ChatGPT gives you the text to copy and paste.
- **Notion:** creating or editing pages depends on your account, your permissions and your workspace settings.
- **Slack:** requires a paid ChatGPT plan and only sees what you can already see.
- **Apify:** custom connectors require Developer mode. A connector's tools can't be changed after it's created: if you want different ones, create a new connector. Each search spends from your 5 USD a month.
- **Zernio:** the ChatGPT plugin only publishes, schedules and reads metrics. DMs, comments and ads are not part of the plugin.
- Menu names change between ChatGPT versions; if you don't see one, look for it in **Settings**.
