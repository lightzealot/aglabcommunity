---
title: "Claude Opus 5.6 from scratch: videos, websites and 3D parts"
summary: "Which plan you need, how to ask for videos made with code, websites and animations, how to design a part for 3D printing and 10 prompts to copy. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
Do you open Claude, type "make me a video" and not know what else to say? This guide takes you from choosing a plan to having your first video, your website and a part ready to 3D print. You don't need to know how to code.

> Information checked on December 22, 2026 at anthropic.com, claude.com and support.claude.com. Plans, prices and features may change.

=> [Open Claude](https://claude.ai)

## 1. Starting from scratch

**Opus 5.6** is the more capable model in this release; **Sonnet 5.6** came out the same day and suits repetitive tasks. Choose based on what you want to do:

| Plan | Price | What it includes |
|---|---|---|
| Free | US$0 | Sonnet 5.6. No Opus and no 3D Builds. |
| Pro | US$20 a month (US$17 if you pay yearly) | Opus 5.6, Sonnet 5.6 and 3D Builds (beta). |
| Max | US$100 a month | The same, with 5 times the usage of Pro. |

Prices don't include tax. If you just want to try it, start free with Sonnet 5.6: the video and web prompts in this guide work there too, although the result may be simpler.

**Your first 5 minutes**

1. Go to claude.ai and create your account.
2. Open a new chat and choose the model in the selector: Opus 5.6 if you have a paid plan, Sonnet 5.6 if you don't.
3. In **Settings > Capabilities**, turn on **Cloud code execution and file creation**. You need it for 3D parts.
4. Paste one of the prompts from chapter 6 and change what is in brackets.
5. Look at the result and ask for **one change at a time**.

**The formula for a good request:** what you want + who it's for + size or length + style + how Claude will know it came out right.

### Holiday offer (ends soon)

- **Usage counts half:** on Pro, Max, Ultra, Team and seat-based Enterprise, what you use counts half until **January 3, 2027 at 4 p.m. Pacific time**. Personal accounts must have been created before December 21.
- **One limit reset:** most paid plans that were already active before December 21 received it. Use it in **Settings > Usage**. It expires on **December 24 at 11:59 p.m. Pacific time**.

## 2. Videos with code

Opus 5.6 **is not a video generator**: it writes a program that draws every frame. That's why you can fix a color, a speed or a line of text without starting over.

1. **Start short:** a single scene of 5 to 10 seconds.
2. **Describe the physics:** "the syrup is thick, falls slowly and piles up before it spreads".
3. **Describe the camera and light:** "still camera, very close, warm light from behind".
4. **Ask it to check its work:** "look at several frames and fix anything that doesn't look real before you deliver".
5. **Ask for the file:** a vertical 1080×1920 MP4. If your chat can't export it, ask for the animation as an HTML page and record your screen, or do it with Claude Code on your computer.

A realistic simulation can take a while and use a good part of your limit. Make a low-quality version first and raise the quality once you like it.

=> [More detail: how to make animated videos with Claude](https://comunidad.andresgomez.store/recursos/videos-animados-claude?lang=en)

## 3. Design and animations

The common mistake is asking for "a nice website" and accepting the first thing that comes out. Do this:

1. **Ask for five different directions** on the same page, with a button to switch between them.
2. **Give real content:** name, products, prices, opening hours and photos.
3. **Pick one and mix:** "keep number 3, but use the typeface from number 1".
4. **Ask for animations separately:** what moves, when and for how long.
5. **Check it on your phone** before publishing.

=> [More detail: improve your websites with Claude](https://comunidad.andresgomez.store/recursos/diseno-mejora-webs-claude?lang=en)

## 4. 3D printing

**3D Builds** is in beta for Pro, Max and Ultra. It works best on the web or in the desktop app.

1. Turn on **Cloud code execution and file creation** in **Settings > Capabilities**.
2. In a chat, write "Use 3D Builds to design…" and describe the object. You can also attach a **photo or a sketch**.
3. Give the **key measurements** in millimeters and say how you will make it.
4. Make corrections in the chat or with **Change**. **Measure** checks sizes and **Explode** shows the parts separately.
5. Ask for a **stress test**: it estimates where the part might bend or break.
6. Download from **Share > Export**.

| Format | What it's for |
|---|---|
| STL | Shape only. Almost any printing program opens it. |
| 3MF | Also keeps colors and print settings. |
| STEP | To keep editing in a CAD program. |

**Keep in mind:** the stress test is an estimate, checks one part at a time and doesn't replace a real test. If the object holds weight or could hurt someone, have a qualified person review it. Each design uses more of your limit than a normal chat.

=> [Official 3D Builds guide](https://support.claude.com/en/articles/19151300)

## 5. Examples

Anthropic published these. Use them to see how far you can go:

| Example | How it was made | What you can copy |
|---|---|---|
| Pancake ad with syrup | It programmed the liquid and light simulator from scratch | A single scene, very close |
| Forest down to the atoms | All code, with a scale on screen | One continuous trip, no cuts |
| Balloon, milk, match and popcorn | Simulations and 3D software | Slow motion |
| Bridge in Blender | Mouse and keyboard only, no code | Letting it use a program for you |
| Bakery | Five designs to compare | Asking for options before choosing |
| Walking unicorn | 3D Builds, made with **Fable 5.2** | A mechanism without motors |

## 6. Prompts to copy

These are my own prompts, inspired by those examples: Anthropic didn't publish the ones it used for the videos, the bridge or the bakery. Change what is in [brackets]. Results vary with each attempt.

**1. Ad with liquid**

```
Create an 8-second vertical ad (1080×1920, 30 fps) of [honey falling on toast]. Make it only with code: program the liquid simulation and the light, without photos or videos. The liquid is thick, falls slowly and piles up before it spreads. Still camera, very close, warm light from behind. First show me 3 low-quality frames. Once I approve them, make the full video, check several frames and fix anything that doesn't look real.
```

**2. Trip without cuts**

```
Make a 15-second animation, with no cuts, that starts on [a city seen from the air] and zooms in to [a coffee bean]. Show a scale on one side that goes from kilometers to millimeters. Each level must connect with the next. Make it with code and give me an HTML page I can open and record.
```

**3. Slow motion**

```
Simulate [a water balloon bursting] in slow motion. It lasts 6 seconds. First explain in 3 lines which forces you will simulate. Then make a quick low-quality version and wait for my approval before making the final one.
```

**4. Animated text for social media**

```
Create a 10-second vertical animation with this sentence: "[your sentence]". The words come in one by one, at the pace of a calm voice. Colors: [pink, yellow and black]. Thick type that reads well on a phone. Leave the bottom 20% free for the Instagram buttons.
```

**5. Website with five designs**

```
Design the page for [my bakery]. Content: [products, prices, opening hours, address]. Make five visual directions that are very different from each other, on a single page, with a button to switch between them. None should look like a template. They must work on a phone. At the end, tell me in one line which customer each one suits.
```

**6. Button animations**

```
Take this page [paste the code or attach the file] and animate only these three elements: [buy button, menu and cards]. Each animation lasts less than 300 milliseconds and helps people understand what happened. Respect users who have "reduce motion" turned on. Don't change the text.
```

**7. Part from a photo**

```
Use 3D Builds to design [a stand for my headphones] from the attached photo. Size: [width, height and depth in millimeters]. I will print it in PLA on a home printer of [220×220×250 mm]. Avoid print supports if you can. Ask me for any missing measurement before you start.
```

**8. Stress test**

```
Run a stress test on this part with [2 kg] resting on [the tip of the hook]. Tell me where it might bend or break, reinforce that area without changing the design and compare before and after. Make clear what the test is not measuring.
```

**9. Toy with a mechanism**

```
Use 3D Builds to design [a dragon on wheels] that moves [its wings] when I push it. No motors or batteries, with the gears visible. It must be printable at home. Give me the parts list and the assembly steps.
```

**10. Turn your idea into a good prompt**

```
I want to make this with Claude: [your idea in one sentence]. Ask me up to 5 questions, one by one, about the audience, the style, the size or length and the final format. With my answers, write a complete prompt and tell me which part is the hardest.
```

## If something doesn't work

- **It looks generic:** give a concrete reference and three things you don't want.
- **You run out of usage:** ask for short low-quality versions and use Sonnet 5.6 for text and small changes.
- **3D Builds doesn't show up:** check that your plan is Pro, Max or Ultra and that file creation is on.
- **The part doesn't fit:** print a small test of the joint first and adjust the clearance.

> Sources: anthropic.com/claude-opus-5-6-and-sonnet-5-6, claude.com/pricing, claude.com/resources/articles/claude-3d-builds, support.claude.com (articles 19151300 and 19096155).
