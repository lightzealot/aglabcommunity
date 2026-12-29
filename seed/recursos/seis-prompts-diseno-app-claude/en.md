---
title: "Six prompts so your Claude app stops looking like a template"
summary: "Hierarchy, 8-point grid, type scale, full-screen image, glass and ambient light. The six prompts to copy, with the before and after of each one. Full guide to read here; the PDF is in Spanish and downloads with your free account."
---
You ask Claude for an app and it looks like every other one: purple gradient, emoji cards and everything the same size. "Make it prettier" does not fix it, because Claude cannot tell what to change. **Six specific requests, one at a time**, do.

=> [See the before and after of each step](https://comunidad.andresgomez.store/recursos/demos/seis-prompts-diseno-app-claude/index.html)

## How to use them

1. Open the app you already have in Claude, or attach its code or a screenshot.
2. Paste **one prompt at a time**, in this order. Each one builds on the previous one.
3. Check the result before moving on. If something broke, say what and repeat that step.
4. Change the sample numbers if your app needs it: what matters is that the rule holds across the whole screen.

## 1. Visual hierarchy

**Puts the number that matters first.** Everything weighed the same: six emoji cards competing with each other. Now one big figure leads and the rest supports it.

```
Redesign this screen with visual hierarchy.
1. Tell me the single piece of data people come here for and place it at the top, huge (at least 4 times the body text size).
2. Move everything else to a secondary list, one line per item.
3. Remove the emojis, purple gradients and repeated cards. Use single-color line icons.
4. White background and one text color in two intensities.
Do not change the data or add features. Explain in two lines why you chose that figure.
```

## 2. 8-point grid

**Gives everything room to breathe.** Spacing was 5, 11, 19… with no relationship. Moving it all to multiples of 8 makes the screen feel ordered.

```
Apply an 8-point grid to the whole screen.
1. Every margin, gap, height and padding must be a multiple of 8 (8, 16, 24, 32, 48, 64). Use 4 only inside an icon or a tag.
2. Side margin of 24. All rows in a list share the same height: 56.
3. More space between different groups than between items of the same group.
4. Define spacing as variables and leave no loose values in the code.
At the end, give me a table of the values you changed: before and after.
```

## 3. Type scale

**From twelve font sizes to four.** The screen used twelve different sizes. With four, every text has a clear role.

```
Reduce the typography on this screen to four sizes.
1. Count how many font sizes there are today and list them.
2. Keep only four: 88 for the main figure, 28 for titles, 17 for text and 13 for notes.
3. Use one family and at most two weights: regular and semibold.
4. The unit next to the big number ("days") goes in 28 and gray, not the same size as the number.
5. Right-align the numbers in the list.
Do not change the content. Confirm at the end that no fifth size is left.
```

## 4. Full-screen image

**Puts you in front of your building.** Tidy, but flat. The image stops being decoration and becomes the background: you get what the app is about without reading.

```
Turn the main image into the background of the whole screen.
1. Use the photo or scene I attach (if there is none, leave the space and tell me which photo you need) edge to edge, also behind the status bar.
2. Keep a clean area of the image, such as the sky, behind the main figure.
3. Add a soft gradient at the top only if the text is hard to read. Check a minimum contrast of 4.5:1.
4. Move the secondary data to a panel at the bottom.
5. Mark the spot in the image that matters to the person with a small tag.
Keep the four font sizes and the 8-point grid.
```

## 5. Layered glass

**Makes the data float.** The white panel cut the image in two. With glass, the image continues behind and the data sits on top.

```
Turn the panels into glass, in layers.
1. Layer 1: the image. Layer 2: the panel. Layer 3: the buttons.
2. Panel 16 away from the edges, 28 corners, white background at 50%, blur of 20 and saturation of 150%.
3. 1 px semi-transparent white border, an inner light line at the top and a wide, soft shadow.
4. Use the same material on buttons and tags.
5. Do not place glass on glass, and check that text still passes 4.5:1.
If the device does not support blur, use an almost opaque solid background.
```

## 6. Ambient light

**Feels like looking at your building at night.** It is the same scene at another time of day. The light tints the image, the glass and the accent, so it all feels like one place.

```
Give the screen ambient light: night version.
1. Use the same image and framing at dusk: violet sky with orange on the horizon and lit windows.
2. Dark glass tinted with the sky color, not gray or pure black.
3. One accent color taken from the lights in the image (amber) for the progress bar, with a soft glow.
4. White text; notes in white at 70%.
5. Switch between day and night based on local time, with a 600 ms transition.
Do not change positions or sizes: only the light.
```

## Check before publishing

- The main figure is clear within a second.
- All spacing is a multiple of 8.
- There are four font sizes, no more.
- Text is readable over the image (minimum contrast 4.5:1).
- A single accent color.

> The "Torre Nogal" app and its data are a made-up example for this guide, shown in Spanish. Results vary with your app, the model and the image you use. The 4.5:1 contrast threshold is WCAG level AA for normal text. The PDF is in Spanish.
