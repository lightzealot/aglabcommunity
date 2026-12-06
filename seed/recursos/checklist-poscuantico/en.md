---
title: "Post-quantum checklist: lock down your bank, messages and passwords"
summary: "What the NSA asked on December 2, 2026, what is really at risk and an 8-step checklist to protect your bank, your messages and your passwords today. Full guide to read here; the PDF (in Spanish) downloads with your free account."
---
On December 2, 2026 the **NSA** asked to speed up the move to **post-quantum cryptography** after AI companies disclosed discoveries that affect encryption we use today, without saying which ones. That same day, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle signed a statement of support. This guide explains what happened, what is really at risk and what to do today to lock down your bank, your messages and your passwords.

## What happened (and what didn't)

- **Dec 2, 2026 · NSA:** asked owners and vendors of national security systems to "immediately accelerate" the transition to post-quantum cryptography.
- **Joint statement from ONCD, NSA and CISA:** clarifies that these advances **are not an immediate and widespread threat**.
- **The companies' statement:** they back moving to NIST's post-quantum algorithms as soon as possible. Anthropic's page now also lists **Meta** among the signatories.
- **Matthew Prince (Cloudflare CEO):** "Do not ignore this". And when asked what was at risk: "Assume anything that uses RSA or Elliptic Curve cryptography".
- **What nobody has proven:** that RSA is broken. The agencies named no algorithms.

**Note:** the Riemann hypothesis proof attributed to Claude (Nov 20, 2026) is certified in Lean, but independent mathematicians are still reviewing it.

## Why it affects you even without an immediate threat

The underlying problem is called **"harvest now, decrypt later"**: someone can copy your encrypted data today and store it, to open it once technology allows. If a piece of data must stay secret 10 years from now, it is already at risk today.

| Uses public-key encryption (the concern) | Holds up better |
|---|---|
| RSA | AES-256 (symmetric encryption) |
| Elliptic curves (ECC, ECDH, ECDSA) | SHA-256 and SHA-3 |
| Old HTTPS connections | ML-KEM and ML-DSA (NIST post-quantum standards) |

## Post-quantum checklist in 8 steps

1. **Update everything today:** operating system, browser and apps. Chrome, Edge and Firefox already use hybrid post-quantum key exchange with many sites, but only if they are up to date.
2. **Sensitive messages through apps with post-quantum encryption:** Signal (PQXDH protocol) and iMessage (PQ3) already include it. Keep the app updated.
3. **A password manager and a different password for every site.** If one leaks, the rest don't fall.
4. **Turn on passkeys or app-based 2FA**, not SMS, for your bank, your email and your social accounts.
5. **Your bank:** turn on alerts for every transaction, check linked devices and close sessions you don't recognize.
6. **Whatever must stay secret for years, encrypt it yourself:** deeds, medical records, contracts. Compress with AES-256 (for example, 7-Zip) and share the key through another channel.
7. **If you hold crypto:** don't act out of panic, don't reuse addresses and distrust anyone asking you to "migrate your funds to a quantum wallet".
8. **If you run a business:** take an inventory of where you use RSA and ECC and ask your providers (hosting, VPN, bank) when they support ML-KEM.

## Watch out for scams

Fear sells. These days, emails and messages will use the news:

- "Your account is not safe against quantum computing: verify your details here".
- "Move your bitcoins to this post-quantum wallet".
- "Install this quantum patch".

No bank or agency will ask for your passwords or seed phrases through a link. Always type the address yourself.

## Dates worth keeping on your radar

| Who | What | When |
|---|---|---|
| NIST | Published the ML-KEM, ML-DSA and SLH-DSA standards | August 2024 |
| NSA (CNSA 2.0) | New national security systems ready for post-quantum algorithms | From 2027 |
| Cloudflare | Moved up its full post-quantum migration | From 2029 to 2027 |
| U.S. government | General transition deadline | 2035 |

## Sources

=> [NSA · December 2, 2026 press release](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
=> [ONCD, NSA and CISA · joint statement](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)
=> [Anthropic · the companies' joint statement](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)
=> [Al Jazeera · tech giants urge the shift](https://aljazeera.com/economy/2026/12/3/tech-giants-urge-shift-to-post-quantum-encryption-after-us-govt-warning)
