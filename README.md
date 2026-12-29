# BYONDS desk calendar 2027

26 pages: cover, 12 picture pages, 12 date pages, back page. A5 landscape (210 x 148 mm) plus 3 mm bleed.

## Make the calendar
1. Put this folder in a GitHub repository. A private one is best while it is a draft.
2. In Google AI Studio, open Build mode, click **+** in the prompt box and choose **Import from GitHub**.
3. Paste the prompt from `AI_STUDIO_ART_PROMPT.md` to redraw pictures.
4. Open the app in its own browser tab (Chrome), click **Print to PDF**, and set margins to None and Background graphics to On.
5. Print one full test copy.

## Change something
| To change | Edit |
| --- | --- |
| Holidays, deadlines, quotes, scenes | `data/calendar.json` |
| Drawing style and character | `data/art-style.json` |
| Shared page rules | `src/style.css` |
| Look of one month | `src/worlds.css` (`.w1` to `.w12`) |
| Cover and back page text | `src/main.js` |
| One picture | replace `public/art/NN.png` |

## Run on your own computer
`npm install`, then `npm run dev`, then open http://localhost:3000

## Confirm before printing
- Annual return, A1, NPPN, transfer pricing and CbCR dates, and the "Hari penting" days: from general knowledge.
- Idulfitri and Iduladha: await the Minister of Religious Affairs' decree.
- Quotes: watch each clip.
- Picture pages: get a legal review (Criminal Code Article 218).
- Ask the printer about page order for a wire-bound tent calendar.
