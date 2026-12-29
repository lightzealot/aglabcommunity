---
title: "Sell on Marketplace with Claude: listing, price, photos and replies"
summary: "How to install 13 free skills to sell on Facebook Marketplace with Claude, with ready-made prompts and what to watch out for. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
Do you list something on Marketplace and only get insulting offers? With **13 free skills**, Claude writes the listing, checks what similar items sold for, improves your photos and **drafts a reply to every buyer**. You approve before anything goes out.

> Source: README and files of the marketplace-skill repository (MIT license), reviewed on December 29, 2026. Plans and buttons may change. The prices and chats in the video are an example.

=> [See the repository](https://github.com/maverickmaltin/marketplace-skill/tree/353e5d8fdd5c59de553c0333f0cb1b3e7feefca3)

## What you need

- A **paid Claude plan** (Pro or higher): the Code tab isn't on the free plan.
- The **Claude desktop app** and **Python 3**.
- **Google Chrome** with the **Claude in Chrome** extension, only if you want it to read prices and messages.
- **Higgsfield is optional:** studio photos spend credits from your account, and the skill asks first.

## 1. Install them

Open the Claude app, go to **Code**, keep **Local** selected and choose a folder. Paste this:

```
Install the skills from this exact version:
https://github.com/maverickmaltin/marketplace-skill/tree/353e5d8fdd5c59de553c0333f0cb1b3e7feefca3
1. Copy the 13 folders in skills/ to ~/.claude/skills/
2. Don't use the main branch: I want this reviewed version.
3. Leave autopilot off.
4. Show me the list of the 13 installed skills.
```

Then open a **new chat** in Code. If typing `/mp-` shows nothing, use `/reload-skills`.

## 2. Create your listing

Drag in your photos and paste this (change what's in brackets):

```
Sell this. I'm in [your city] and the price is in [your currency].
Write a title, category, condition and an honest description.
If something isn't visible in the photos, ask me: don't make it up.
```

## 3. Set the price

`/mp-price` looks for real sales mostly on **eBay and Mercari**, which are US-focused. Elsewhere, use it as a reference and compare with listings in your city:

```
/mp-price
Find what this item has sold for and compare it with similar listings in [your city].
Separate real sale prices from asking prices and give me three: listing, target and minimum.
```

## 4. Improve the photos

`/mp-photos` uses **Higgsfield**. Don't want to spend credits? Upload your photo to ChatGPT or Gemini with this prompt:

```
Turn this into a product photo: plain light gray background and soft light.
Don't change the item: keep its color, shape, signs of use, scratches and flaws.
```

Don't hide damage: the photo should show what the buyer will receive.

## 5. Negotiate without giving it away

**Read this first:** [Meta's terms](https://www.facebook.com/terms/) forbid accessing or collecting data by automated means without its permission. If you let Claude read your inbox through Chrome, **your account is at some risk**, even if you approve every reply.

**Safer route:** copy the messages and paste them yourself.

```
/negotiator
Don't open Facebook. I'll paste the buyers' messages.
Listed price: [amount]. Minimum: [amount]. Pickup: [public place and times].
Don't reveal my minimum. Give me one ready-to-copy reply per buyer.
Messages: [paste them here]
```

**Route in the video:** in Code open **Plugins → Connectors → Claude in Chrome** (the name may vary), log in to Facebook yourself and paste:

```
Go through my Marketplace messages, negotiate with every buyer to get the highest price you can and schedule the pickup with whoever offers the most.
My minimum is [amount]. Show me every reply and wait for my yes before sending it.
```

=> [How Claude in Chrome works](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome)

## The 13 skills

| Skill | What it does |
|---|---|
| `/mp-list` | Writes the listing |
| `/mp-price` | Checks what it sells for |
| `/mp-photos` | Improves your photos |
| `/negotiator` | Negotiates with buyers |
| `/mp-available` | Answers "is this still available?" |
| `/mp-scan` | Finds what you can sell at home |
| `/mp-pickup` | Schedules the pickup |
| `/mp-timing` | Suggests when to post |
| `/mp-relist` | Refreshes an old listing |
| `/mp-crosspost` | Adapts the listing to other platforms |
| `/mp-bundle` | Builds bundles |
| `/mp-flip` | Finds items to resell |
| `/mp-sales` | Tracks your sales |

## Stay safe when selling

- Leave **autopilot off**: that way nothing is sent without your yes.
- Never share passwords or **verification codes**, with a buyer or in the chat.
- Meet in a public place and confirm the payment in your own bank app.
- I reviewed the files of this version and found no data theft or hidden code. It was a manual review, not a guarantee: that's why the link points to a fixed version.
