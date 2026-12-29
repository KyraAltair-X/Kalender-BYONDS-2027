# The one prompt

After importing this repository in Google AI Studio (Build mode), paste everything below the line.

---

This repository is a finished 26-page 2027 desk calendar. The layout, dates, tax deadlines and quotes are done and checked. Your job is to make the 12 illustrations, place them, and proof the result. Do the whole job in this one task.

1. Read `data/art-style.json` and `data/calendar.json`. Run the app and confirm it shows 26 pages.
2. For each of the 12 months, in order, create one illustration with your image generation tool. Build each image prompt from: `medium`, `character`, that month's `scene`, `palette`, `composition`, then `avoid` as the list of things to leave out. In the scenes, "he" is the main character.
3. Make January first. Use it as the visual reference for the other 11, so the character, line work and colours match.
4. Save the images as `public/art/01.png` to `public/art/12.png`: landscape 3:2, highest resolution available. The pages pick them up by file name.
5. If you decline to draw the public figure, do not try to get around that. Tell me, and use `fallbackCharacter` for all 12 scenes so the set stays consistent.
6. Look at each image. Redo it if it contains writing (only the number 11 in March is allowed), looks like a photo, shows another recognisable real person, or puts something important in the upper-left, where the quote goes.
7. Open every picture page and check that the quote panel does not cover the main character.
8. Report: images made, images redone, their pixel sizes, and anything you could not do.

Rules:
- Do not change `data/calendar.json`, the quotes, their source lines, the dates or `public/brand/logo.jpg`.
- Never put quote text inside an image. The page sets it as real text.
- Do not add features, pages or a different framework. Change the layout only to fix a visible fault, and tell me what you changed.
