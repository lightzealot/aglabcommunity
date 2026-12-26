---
title: "Put Claude on your iPhone: by voice, with a button or with two taps"
summary: "How to build a "Brain" shortcut so Siri listens and Claude answers, open Claude with the Action button and launch it with a double back tap. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
You ask Siri for something and end up looking it up yourself. With a **three-piece shortcut**, Siri is just the microphone and **Claude does the thinking**. It's free, needs no jailbreak and uses official Apple and Anthropic features.

> Sources: Claude and Apple support, checked in December 2026. Menu names can vary with your iOS version.

## What you need

- An iPhone with **iOS 18 or later**.
- The **official Claude app**, signed in. A free account works.
- The **Shortcuts** app, already on your iPhone.

## Option 1. By voice: the "Brain" shortcut

| Step | What you do |
|---|---|
| 1 | Open **Shortcuts** and tap **+** to create a new one. |
| 2 | Add the **Dictate Text** action. |
| 3 | Add the **Ask Claude** action. |
| 4 | Use the **dictated text** variable as the message for that action. |
| 5 | Add the **Speak Text** action and give it **Claude's response**. |
| 6 | Name it **Brain** and save it. |
| 7 | Run it once by hand and accept the permissions it asks for. |

Now say **"Hey Siri, Brain"**, wait until it listens and ask your question.

For short answers that are easy to listen to, write this before the dictated text variable:

```
Answer in English, in three sentences at most and without lists, because I will listen to your answer out loud. My question is:
```

## Option 2. With the Action button

It works on iPhones that have that button: **15 Pro and 15 Pro Max**, and the **16, 17, Air and 18 Pro** models.

1. Go to **Settings** and open **Action Button**.
2. Swipe to **Controls** and choose a control.
3. Search for **Claude** and pick **Open Claude**.
4. Press and hold the button: Claude opens.

## Option 3. Two taps on the back

For **iPhone 8 or later**:

1. Go to **Settings > Accessibility > Touch > Back Tap**.
2. Choose **Double Tap**.
3. Scroll to the shortcuts section and pick **Brain**.

## What Claude does inside its app

With the **Claude app open**, it can also use things on your iPhone. You give permission and review before sending.

| You say | What it does |
|---|---|
| "When am I free tomorrow evening?" | Reads your calendar and finds free slots. |
| "Where can I have dinner nearby?" | Uses your location and shows places on the map. |
| "Write a WhatsApp inviting Laura to dinner" | Leaves the message written. **You send it.** |

## Good to know

- Siri doesn't go away: **it listens and runs the shortcut**; Claude gives the answer.
- What you ask from the shortcut **counts towards your Claude usage limit**.
- The shortcut uses the **default model** set in your app.
- Calendar, maps and messages belong to the **open app**, not to the voice shortcut.
- Location is not available on Team and Enterprise plans.

## If it doesn't work

- **The Claude action doesn't show up:** update the app, open it, sign in and go back to Shortcuts.
- **Siri searches the web for "brain":** check that the shortcut has exactly that name, or use a less common one.
- **It doesn't read the answer:** check that the last action uses Claude's response, not the dictated text.

=> [Shortcuts and Siri with Claude (official support)](https://support.claude.com/en/articles/10263469)

=> [Claude with iPhone apps (official support)](https://support.claude.com/en/articles/11869619)

=> [Back Tap (Apple support)](https://support.apple.com/en-us/111772)
