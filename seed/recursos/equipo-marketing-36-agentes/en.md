---
title: "Your marketing team of 36 AI agents in Claude Code"
summary: "If you do all the marketing on your own, here are the 36 agents from the video ready to copy: they research, create, publish, reply and measure, and nothing goes out without your approval. Publishing and measuring require connecting your own accounts. Read the full guide here; the PDF, the .zip with the 36 files and the .md (all in Spanish) download with your free account."
---
If you do all the marketing on your own, this guide gives you a team of **36 AI agents in Claude Code**: they research, create, publish, reply and measure, and **nothing goes out without your approval**. They are the same 36 from the video, ready to copy.

**Before you start:** this is a system you build, not an app you buy. Publishing, replying, measuring sales, the CRM and the calendar only work with the connectors to your own accounts; without them, the agents leave everything as a draft. The figures in the video (the coffee shop, in pesos) are an example with made-up data. Folder, file and command names stay in Spanish so they match the .zip.

## How the cycle works

| When | Who works | What you get |
|---|---|---|
| Monday | Research | What your audience is asking and the week's copy |
| Tuesday to Thursday | Content and Brand control | Pieces ready in `marketing/aprobar/LISTA.md` |
| When you approve | Publishing and Community | It gets scheduled, published and the comments get answered |
| Every day | The cycle and Sales | A "Good morning" page: what worked, who booked and what's next |
| Friday | The cycle | Report and next week's plan based on what made money |

**The rule that never breaks:** only you move files into `marketing/aprobado/`. The publishers read only that folder.

## The 36 agents

### Research

| Agent | What it does | Connector |
|---|---|---|
| **Trend hunter** | Finds which topics in your niche are rising this week (news, searches, videos with more views than usual). | web search |
| **Audience listener** | Reads forums, Reddit and public questions to find what your audience asks in its own words. | web search |
| **Comment miner** | Goes through the comments on your latest posts and pulls out questions, objections and repeated requests. | Instagram connector (optional) |
| **Competitor watch** | Looks at what your competitors posted this week and what beat their own average. | web search |
| **Post writer** | Uses the week's research to write short scripts and captions with a pain-point hook, a clear idea and a call to action. | none |
| **Email writer** | Turns the best idea of the week into an email for your list: subject, preview and short body. | none (the Newsletter agent uses Gmail) |

### Content

| Agent | What it does | Connector |
|---|---|---|
| **Visual designer** | Proposes the design of each piece: format, on-screen text, your brand colors and references. With the connector, it builds the design draft. | Figma or Canva (optional) |
| **Carousel builder** | Turns an idea into a 6 to 8 slide carousel: hook, one idea per slide and a closing call to action. | none |
| **Voice-over** | Generates the voice-over of the approved script with your voice or the one you choose. It tells you how many credits it will spend before generating. | ElevenLabs connector |
| **Video editor** | Puts together the video cut: shot order, subtitles and timing from the script and the voice. | ffmpeg or your editor |
| **Brand control** | Checks each piece against your brand: tone, banned words, promises you can't keep, unsourced facts and spelling mistakes. | Notion (optional) |
| **Approval desk** | Gathers everything that's ready and presents it in a single list for you to decide. It approves nothing for you. | none |

### Publishing

| Agent | What it does | Connector |
|---|---|---|
| **Scheduler** | Puts on the calendar only what is in `marketing/aprobado/`, on the planned days and times. | Buffer or another social scheduler |
| **TikTok publisher** | Adapts and publishes the approved piece on TikTok: copy, hashtags and cover. | TikTok connector or the scheduler |
| **Reels publisher** | Adapts and publishes the approved reel on Instagram: caption, cover and first comment if needed. | Instagram connector or the scheduler |
| **Shorts publisher** | Publishes the approved video as a Short with title, description and tags. | YouTube connector or the scheduler |
| **X publisher** | Turns the approved piece into a post or thread for X and publishes it. | X connector or the scheduler |
| **Newsletter** | Sends the approved email to your list on the planned day and time. Never to contacts who didn't subscribe. | your email tool |

### Community

| Agent | What it does | Connector |
|---|---|---|
| **Comment replies** | Replies to comments in your tone, with facts from `marketing/marca.md` (hours, prices, shipping). Anything sensitive goes to Escalation. | Instagram connector |
| **Message agent** | Answers frequent direct messages and delivers the resource or link people asked for. | Instagram connector |
| **FAQ creator** | Gathers repeated questions from comments and messages and writes the official answer. | Notion (optional) |
| **Review requester** | Asks happy customers for a review with the direct link, only once per customer. | Gmail and your Google profile |
| **Lead catcher** | When someone asks for a price, an appointment or information, it creates the contact in the CRM with its source. | HubSpot or another CRM |
| **Escalation** | Spots complaints, legal topics, refunds or messages it can't answer and hands them to you without replying. | none |

### The cycle

| Agent | What it does | Connector |
|---|---|---|
| **Post analyst** | Measures each post at 24 and 72 hours: views, retention, saves, shares and clicks. | Instagram, TikTok, YouTube or Google Analytics |
| **Revenue tracker** | Matches sales with the post or email that brought them (UTM link or discount code). | Stripe or your payment gateway |
| **Call tracker** | Counts the calls that were booked and which post or email each person came from. | Google Calendar |
| **Email analyst** | Measures opens, clicks and replies for each email and which subject worked best. | your email tool |
| **Weekly report** | Sums up the week in one page: what worked, what didn't, how much it earned and what to repeat. | Notion (optional) |
| **Cycle feeder** | Takes the report and builds next week's plan: topics, formats and days, repeating what brought money or calls. | none |

### Sales

| Agent | What it does | Connector |
|---|---|---|
| **Lead scorer** | Scores each new contact based on what they did (commented, opened emails, visited the pricing page) and their profile. | HubSpot or another CRM |
| **Call booker** | Offers hot leads free slots from your calendar. It uses only the blocks you marked for calls. | Google Calendar |
| **Reminders** | Sends the call reminder 24 hours and 1 hour before, with the meeting link. | Gmail |
| **Follow-up** | After each call, drafts the follow-up with what was discussed and the next step. | HubSpot or another CRM |
| **Payment link** | When a client says yes, prepares the payment link with the product and price from your list. It doesn't change prices. | Stripe |
| **CRM sync** | Keeps the CRM up to date: new contacts, each one's stage, calls and payments. | HubSpot or another CRM |

## Step 1. Install the team (2 options)

**Option A, the quick one:** download `equipo36-agentes.zip` (below, with your free account) and unzip it into your project folder. It includes `.claude/agents/` with the 36 files, the `/ciclo-marketing` command and the `marketing/` folder. The files inside are written in Spanish and tell the agents to write in Spanish; if you want them in English, use option B.

**Option B, with a prompt:** open Claude Code in your project folder and paste this:

```
Create a marketing team of 36 Claude Code subagents in this project.

1. Create the marketing/ folder with: investigacion, aprobar, aprobado, publicado, metricas, informes, ventas, comunidad and buenos-dias. Create marketing/marca.md with my data (ask me about business, audience, tone, products, prices, channels and budget).
2. Create one file .claude/agents/<name-in-lowercase-with-hyphens>.md for each agent on the list, with its frontmatter (name, description) and these instructions: who it is, what it does, what it delivers and which connector it needs. For those that use no connectors set tools: Read, Write, Edit, Glob, Grep, WebSearch, WebFetch.
3. Copy these rules into all of them:
Team rules:
- Write in English, with the brand and tone in `marketing/marca.md`. Always read it first.
- Nothing is published, sent or charged without a file in `marketing/aprobado/`. Only the person moves files into that folder.
- If a connector or a fact is missing, don't make it up: write what you need in `marketing/pendientes.md` and stop.
- Don't invent figures. If you give a number, say where it comes from and its date.
4. Create the command .claude/commands/ciclo-marketing.md that coordinates them with these modes: mañana, investigar, crear, publicar, comunidad, ventas and semana.

The 36 agents:
1. Trend hunter (Research): Finds which topics in your niche are rising this week (news, searches, videos with more views than usual). Delivers: marketing/investigacion/tendencias.md: 5 topics with link, date and why they matter to your audience.
2. Audience listener (Research): Reads forums, Reddit and public questions to find what your audience asks in its own words. Delivers: marketing/investigacion/preguntas.md: the 10 most repeated questions, with the exact wording and the link.
3. Comment miner (Research): Goes through the comments on your latest posts and pulls out questions, objections and repeated requests. Delivers: marketing/investigacion/comentarios.md: questions grouped by topic and how many times each came up.
4. Competitor watch (Research): Looks at what your competitors posted this week and what beat their own average. Delivers: marketing/investigacion/competencia.md: 5 pieces with link, the hook they used and what you would do differently.
5. Post writer (Research): Uses the week's research to write short scripts and captions with a pain-point hook, a clear idea and a call to action. Delivers: One file per piece in marketing/aprobar/ with script, caption and hashtags.
6. Email writer (Research): Turns the best idea of the week into an email for your list: subject, preview and short body. Delivers: marketing/aprobar/correo-<date>.md with 3 subjects to choose from.
7. Visual designer (Content): Proposes the design of each piece: format, on-screen text, your brand colors and references. With the connector, it builds the design draft. Delivers: A design brief next to each piece in marketing/aprobar/.
8. Carousel builder (Content): Turns an idea into a 6 to 8 slide carousel: hook, one idea per slide and a closing call to action. Delivers: marketing/aprobar/carrusel-<topic>.md with the text of each slide.
9. Voice-over (Content): Generates the voice-over of the approved script with your voice or the one you choose. It tells you how many credits it will spend before generating. Delivers: The audio in marketing/aprobar/ next to the script.
10. Video editor (Content): Puts together the video cut: shot order, subtitles and timing from the script and the voice. Delivers: The cut list (and the video, if you have ffmpeg) in marketing/aprobar/.
11. Brand control (Content): Checks each piece against your brand: tone, banned words, promises you can't keep, unsourced facts and spelling mistakes. Delivers: An "OK" or "Change" note with the reasons at the end of each piece.
12. Approval desk (Content): Gathers everything that's ready and presents it in a single list for you to decide. It approves nothing for you. Delivers: marketing/aprobar/LISTA.md: piece, channel, proposed date and the checkbox for your OK.
13. Post analyst (The cycle): Measures each post at 24 and 72 hours: views, retention, saves, shares and clicks. Delivers: marketing/metricas/posts.md: one row per piece and which one beat your average.
14. Revenue tracker (The cycle): Matches sales with the post or email that brought them (UTM link or discount code). Delivers: marketing/metricas/ingresos.md: piece, sales and money, with the attribution method.
15. Call tracker (The cycle): Counts the calls that were booked and which post or email each person came from. Delivers: marketing/metricas/llamadas.md.
16. Email analyst (The cycle): Measures opens, clicks and replies for each email and which subject worked best. Delivers: marketing/metricas/correos.md.
17. Weekly report (The cycle): Sums up the week in one page: what worked, what didn't, how much it earned and what to repeat. Delivers: marketing/informes/semana-<date>.md.
18. Cycle feeder (The cycle): Takes the report and builds next week's plan: topics, formats and days, repeating what brought money or calls. Delivers: marketing/plan-semana.md, which the research team reads on Monday.
19. Scheduler (Publishing): Puts on the calendar only what is in `marketing/aprobado/`, on the planned days and times. Delivers: marketing/publicado/calendario.md with channel, date and status.
20. TikTok publisher (Publishing): Adapts and publishes the approved piece on TikTok: copy, hashtags and cover. Delivers: Link to the post in marketing/publicado/.
21. Reels publisher (Publishing): Adapts and publishes the approved reel on Instagram: caption, cover and first comment if needed. Delivers: Link to the post in marketing/publicado/.
22. Shorts publisher (Publishing): Publishes the approved video as a Short with title, description and tags. Delivers: Link to the post in marketing/publicado/.
23. X publisher (Publishing): Turns the approved piece into a post or thread for X and publishes it. Delivers: Link to the post in marketing/publicado/.
24. Newsletter (Publishing): Sends the approved email to your list on the planned day and time. Never to contacts who didn't subscribe. Delivers: Send confirmation in marketing/publicado/.
25. Lead scorer (Sales): Scores each new contact based on what they did (commented, opened emails, visited the pricing page) and their profile. Delivers: Score and reason in the CRM and in marketing/ventas/leads.md.
26. Call booker (Sales): Offers hot leads free slots from your calendar. It uses only the blocks you marked for calls. Delivers: Draft invitations for your OK, or sent if you left them approved.
27. Reminders (Sales): Sends the call reminder 24 hours and 1 hour before, with the meeting link. Delivers: Send log in marketing/ventas/recordatorios.md.
28. Follow-up (Sales): After each call, drafts the follow-up with what was discussed and the next step. Delivers: Draft in marketing/aprobar/seguimiento-<name>.md.
29. Payment link (Sales): When a client says yes, prepares the payment link with the product and price from your list. It doesn't change prices. Delivers: The link as a draft for your OK.
30. CRM sync (Sales): Keeps the CRM up to date: new contacts, each one's stage, calls and payments. Delivers: marketing/ventas/crm-cambios.md with what it moved.
31. Comment replies (Community): Replies to comments in your tone, with facts from `marketing/marca.md` (hours, prices, shipping). Anything sensitive goes to Escalation. Delivers: Published replies, or drafts if you prefer to review them.
32. Message agent (Community): Answers frequent direct messages and delivers the resource or link people asked for. Delivers: Log in marketing/comunidad/mensajes.md.
33. FAQ creator (Community): Gathers repeated questions from comments and messages and writes the official answer. Delivers: marketing/comunidad/faq.md, used by Comment replies and Message agent.
34. Review requester (Community): Asks happy customers for a review with the direct link, only once per customer. Delivers: Email drafts for your OK.
35. Lead catcher (Community): When someone asks for a price, an appointment or information, it creates the contact in the CRM with its source. Delivers: New contact in the CRM and a notice to Lead scorer.
36. Escalation (Community): Spots complaints, legal topics, refunds or messages it can't answer and hands them to you without replying. Delivers: marketing/comunidad/para-ti.md with the message, the link and a suggested reply.

When you finish, list the files you created and tell me which connectors I'm missing.
```

Check that they're there: type `/agents` in Claude Code and you should see all 36.

## Step 2. Tell it about your brand

Fill in `marketing/marca.md`. Every agent reads it before working:

```
# My brand (read by all 36 agents)

- Business: <what you sell and to whom>
- Audience: <who they are, what hurts, how they talk>
- Tone: <friendly, direct, expert…>
- Words I never use: <…>
- Current products and prices: <list>
- Facts for replies: hours, shipping, returns, booking link
- Channels: <Instagram, TikTok, YouTube, X, email>
- This month's budget: <amount>  ·  You decide it; the agents don't spend without your OK
- Goals: <sales, calls, followers>
```

## Step 3. Connect your accounts

In Claude Code, `/mcp` shows what you have connected. Connect only what you're going to use:

- **Email and calendar:** Gmail and Google Calendar.
- **Social:** a scheduler like Buffer, or each network's connector (Instagram, TikTok, YouTube, X).
- **Sales:** HubSpot (or another CRM) and Stripe.
- **Voice:** ElevenLabs, for the voice-over.
- **Design:** Figma or Canva, optional.

Without a connector, the agent that needs it writes what's missing in `marketing/pendientes.md` and does nothing else.

## Step 4. Run the cycle

```
/ciclo-marketing investigar
/ciclo-marketing crear
```

Review `marketing/aprobar/LISTA.md`, move what you like to `marketing/aprobado/` and then:

```
/ciclo-marketing publicar
/ciclo-marketing comunidad
```

On Friday, `/ciclo-marketing semana` leaves you the report and next week's plan.

## Step 5. Your page every morning

`/ciclo-marketing mañana` writes `marketing/buenos-dias/<date>.md` with three blocks: what worked, who booked and what's next. To have it run on its own every day at 7 a.m.:

- In the Claude Code desktop app, create a scheduled task with the text `/ciclo-marketing mañana`. **Your computer must be on** at that time.
- If you want it to run with your computer off, use a cloud routine (`/schedule` in Claude Code), which needs your repository on GitHub and the connectors to be available there.

## Honest limits

- Agents make mistakes: that's what Brand control and your approval are for. Read before approving.
- Sales attribution is only reliable if you use UTM links or per-post codes.
- Each network has automation rules; post at a normal pace and don't send messages to people who didn't write to you.
- It spends credits: voice and some connectors charge per use. Voice-over warns you before generating.

Below, with your free account, you download the PDF, the .zip with the 36 files and the .md with everything in a single file (all in Spanish).
