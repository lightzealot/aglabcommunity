---
title: "Lock your accounts: the AI that hacks in hours is looking for your old password"
summary: "The list to close your accounts today: two-step verification, updates, old passwords, forgotten access and API keys. Plus what Artex is, with sources. Read the guide here; the PDF and checklist are in Spanish and download with your free account."
---
There is an AI that, in some intrusions, went from first attempt to **privileged access in under 3 hours**. No magic: it uses **old passwords, badly closed doors and accounts nobody remembers**. This is the list to close yours today.

## Today's list (in this order)

| # | What you do | Why |
|---|---|---|
| 1 | Turn on **two-step verification** on your main email | Whoever controls your email can reset almost everything else |
| 2 | Turn it on for your bank, social networks, WhatsApp, GitHub and your domain or hosting | The password alone stops being enough |
| 3 | **Update** your phone and computer system, browser, router and apps | Closes flaws that are already public |
| 4 | Change **old or reused passwords** and use a password manager | One leak no longer opens several accounts |
| 5 | Sign out **sessions and devices** you do not recognize | If someone already got in, they are out |
| 6 | Remove **connected apps** you no longer use | They are access that is still alive |
| 7 | **Revoke and recreate** your API keys and set a spend limit | A stolen key is paid with your card |

### Official links

=> [Google: turn on 2-Step Verification](https://support.google.com/accounts/answer/185839)

=> [Google: see devices with account access](https://support.google.com/accounts/answer/3067630)

=> [Google: review connected apps](https://support.google.com/accounts/answer/13533235)

=> [GitHub: review authorized apps](https://docs.github.com/en/apps/oauth-apps/using-oauth-apps/reviewing-your-authorized-oauth-apps)

When you can choose, use a **security key, a passkey or an authenticator app** instead of SMS. And keep your **backup codes** somewhere safe.

## Your AI keys

If you use the API of Claude, OpenAI or another one:

1. Create the new key.
2. Switch it in your projects and check that it works.
3. Revoke the old one.
4. Set a **spend limit** and check your usage.
5. Never push it to GitHub or paste it in a chat: keep it in environment variables.

=> [Claude API key best practices](https://support.claude.com/en/articles/9767949-api-key-best-practices)

=> [OpenAI API key best practices](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)

## If you run a company

This list is based on the FBI notice on Artex, in plain words, with our own advice marked **(our advice)**:

- **List everything you have on the internet**, including supplier portals, employee apps, old systems and integrations.
- **Keep admin panels, backups and publishing tools** reachable only from trusted networks.
- **Fewer permissions:** each person and app gets only what it needs. Remove access for former employees and suppliers **(our advice)**.
- **Look for hidden keys** in code, environment variables and databases, and rotate any that were exposed.
- **Set limits and alerts** on anything that can pull lots of data at once.
- Keep **backups** and test that they restore **(our advice)**.

## What happened with Artex

- It is a **security testing platform with several AI agents**. A **developer** published it for free on GitHub in July 2026 and took it down on **October 8** after abuse reports. Copies are still circulating.
- It has no model of its own: you connect an external one. According to the FBI, Chinese models are the most used. CrowdStrike also found Claude Code sessions in the attack on South Korean banks.
- A single group went after **about 290 organizations in almost 60 countries** (according to CrowdStrike). There were also attacks on South Korean banks and dozens of companies in Japan.
- About the US police system (NCIC) there is a **suspicion by officials** reported in the press. The FBI notice on Artex does **not** attribute it to the tool.
- In a different attack, in 2025, attackers tricked Claude by splitting the work into **small tasks** that looked normal.

**Sources** (checked on December 29, 2026):

=> [FBI notice FLASH-20261113-001](https://www.ic3.gov/csa/2026/261113.pdf)

=> [Help Net Security: the targeted organizations](https://www.helpnetsecurity.com/2026/12/21/vapor-panda-artex-ai-attacks/)

=> [BleepingComputer: the attack on Korean banks](https://www.bleepingcomputer.com/news/security/hacker-used-artex-ai-and-claude-agents-to-target-south-korean-banks/)

=> [Anthropic: the 2025 attack](https://www.anthropic.com/news/disrupting-AI-espionage)

## If you think they already got in

1. From a clean device, change your **main email** password and sign out of every session.
2. Check for forwarding rules, filters, recovery emails and phones you do not recognize.
3. Revoke API keys and connected apps.
4. Tell your bank and **do not delete** logs: they are evidence.

See also [Lock your server](https://comunidad.andresgomez.store/recursos/blinda-tu-servidor) and [Lock your WhatsApp](https://comunidad.andresgomez.store/recursos/blinda-tu-whatsapp).
