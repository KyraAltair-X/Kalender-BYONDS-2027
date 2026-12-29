# TASK: REDESIGN THE WHOLE CALENDAR AS A CHILDREN'S ACTIVITY BOOK

You are the art director, illustrator and front-end designer for this repository: the BYONDS 2027 desk calendar, 26 pages, print-ready PDF.

The current design is competent and boring. Throw it away. Delete the old page layouts and CSS and design again from a blank page. Keep only the calendar data and the print format. Do not restyle the old layout: if someone could recognise it, you have not gone far enough.

The logo files are `public/brand/logo-sticker.png` and `public/brand/logo-cutout.png`. Use them unchanged. This file replaces `AI_STUDIO_PROMPT.md`; ignore that older one.

Work in two phases.
- **PHASE 1:** build the full design system, then finish ONLY the cover, January and August (6 images: 2 pictures and 4 minis, plus the cover art). Stop, show me, and wait.
- **PHASE 2:** only after I reply "lanjut", finish the other 10 months and the back page in exactly the approved style.

---

## 1. THE IDEA

**"Buku Aktivitas Pak Presiden"**: a kindergarten activity book that takes itself very seriously. Crayon, cut paper, stickers, wobbly lettering, toys. Dry tax deadlines and state speeches are presented with total sincerity as if they were playtime. The comedy is the contrast: a very important man in a very small, very colourful world.

He is always drawn as an adult: a grown statesman who is completely absorbed in play. Never draw him as a baby or with a child's body.

Feeling: loud, warm, cheeky, handmade, generous with colour. A colleague should pick it up from the desk, laugh, and still find the VAT deadline in two seconds.

Not this: corporate, minimal, beige, gold on black, newspaper cartoon, thin lines, stock clip-art, glossy 3D, flat vector icons with concentric outlines, or an imitation of any existing poster series, toy brand, cartoon or picture book. Every shape and character must be original.

---

## 2. PRINT FORMAT (do not change)

- 26 pages in this order: cover, then picture page and date page for each month, then back page.
- PDF page 216 x 154 mm (A5 landscape 210 x 148 mm plus 3 mm bleed). `@page { size: 216mm 154mm; margin: 0 }`, `print-color-adjust: exact`.
- Backgrounds run to the page edge. Text, logo and faces stay at least 11 mm from the page edge.
- Keep the top 17 mm of every page free of text and faces: the wire binding goes there. Background pattern may continue behind it.
- Body text at least 7 pt. Nothing important below 6.5 pt.
- Keep the Print to PDF button and the on-screen toolbar, hidden in print.
- Use CSS and inline SVG for paper shapes, so they print sharp. Avoid blend modes, CSS filters and backdrop blur: they break or blur in PDF.

---

## 3. DESIGN SYSTEM

**Colours**
| Name | Hex | Use |
| --- | --- | --- |
| Crayon black | #2B2A33 | all small text, outlines |
| Drawing paper | #FFF8E7 | paper surfaces, calendar cells |
| Sun | #FFD23F | backgrounds, stars |
| Sky | #5BC0EB | backgrounds |
| Tomato | #F25F4C | big shapes, holiday stickers |
| Leaf | #4CB963 | backgrounds |
| Tangerine | #FF9F1C | annual tax stickers |
| Bubblegum | #FF9EB5 | backgrounds |
| Grape | #8E6CC5 | backgrounds, big shapes |
| Holiday red | #C8321F | red date numerals on paper |

Each month uses one strong background, one second colour and one pop colour (section 6). Two facing pages of a month share them. Neighbouring months must never share a background.

**Type** (install from @fontsource, wait for `document.fonts.ready` before printing)
- Titan One: month names, quotes, big numbers.
- Nunito 700 and 800: dates, labels, deadlines.
- Patrick Hand: handwritten side notes only, 9 pt or larger.

Month names are 40 pt or larger, each letter on its own cut-paper tile, rotated between -6 and +6 degrees, alternating colours. Use fixed rotations, not random ones, so every print is identical.

**Handmade details**
- Wobbly cut-paper edges drawn as SVG paths. No perfect rectangles for large shapes, no thin grey lines, no soft web shadows. Use a solid offset shadow in a darker tint if you need depth.
- Crayon scribble fills, washi tape corners, gold-star stickers, paper clips, eraser crumbs, doodled arrows.
- Keep the busy detail at the edges. The calendar grid itself stays calm.

---

## 4. LOGO (read carefully)

The original logo is a square JPG with a black background. That black square must never be visible again.

- Never use `logo.jpg` anywhere. Remove every reference to it.
- On coloured or patterned backgrounds use `logo-sticker.png`: transparent, with a cream die-cut border, so it looks like a sticker pressed into the scrapbook.
- Only on a very dark surface may you use `logo-cutout.png`.
- Make it belong to the scene: a strip of washi tape across one corner, a slight tilt of -4 to +4 degrees, a solid offset shadow in a darker tint of the background, a few crayon rays or stars behind it.
- Do not put it in a box, card, circle or frame. Do not recolour, redraw, crop, stretch or regenerate it, and never ask the image model to draw it.
- Size: cover 62 mm wide, date pages 17 mm, picture pages 15 mm, back page 24 mm.
- Check: zoom to 400% on every page type. If you see any black corner, dark halo or rectangle around the logo, it has failed.

---

## 5. THE CHARACTER AND THE IMAGES

**Character sheet first.** Before any scene, make one reference image: the main character in five poses on plain paper. Use the existing `public/art/01.png` for his likeness only, not for its drawing style. Attach the reference sheet to every later image request, so he stays the same person in all of them.

**Who he is:** a friendly caricature of President Prabowo Subianto as an older, stout statesman: big round head (about 40% of his height), full cheeks, small bright eyes, short grey hair, black peci, cream four-pocket safari shirt, dark trousers, tiny shoes, large expressive hands.

**Drawing style for every image:** children's picture-book illustration made by hand with thick wax crayon, gouache and cut coloured paper. Visible crayon grain, uneven colouring that slips outside the lines, chunky dark crayon outlines, flat bold colour, simple toy-like props, childlike perspective. Never photorealistic, never 3D, never thin ink hatching.

**The joke comes from the situation and from his own words.** Never mock his body, age, health, family or religion. All other people are invented and generic. No real critic, minister, journalist or worker may be recognisable.

**Never include:** writing or letters inside the image (the page sets all text), party logos, state emblems, medals, real brands, weapons, blood, alcohol, religious symbols, damaged flags, known cartoon characters.

**If you decline to draw a real public figure,** say so and stop. Do not work around it. I will then decide whether to use an original mascot instead: "Pak Podium", a stout wooden podium with crayon arms and legs, two microphones for eyes and a black peci.

**12 picture-page images:** `public/art/01.png` to `12.png`, landscape 3:2, at the highest size your image tool offers. Target at least 2551 px wide. Tell me the real pixel size you got. Do not enlarge a small image and report it as high resolution.

**24 mini images:** `public/mini/01a.png`, `01b.png` ... `12a.png`, `12b.png`, square, full body, nothing cropped, transparent background. If transparency is not available, use one flat pure green background and remove it cleanly, then check for green edges. Each mini gets a thick cream die-cut sticker outline in the page design.

---

## 6. THE 12 MONTHS

For each month: `QUOTE` and `SOURCE` are copied character for character into `data/calendar.json` (fields `quote` and `source`) and set as real text. Do not correct, shorten or translate them.

### 01 JANUARI | background Sky, second Sun, pop Tomato | world: toy building blocks
- QUOTE: "Dalam kalender saya, tidak ada hari merah."
- SOURCE: Prabowo Subianto, Sidang Tahunan MPR, 14 Agustus 2026
- PICTURE: He stands on a step stool in front of a giant wall calendar made of paper squares, gleefully painting every red square blue with an oversized paint roller. Paint is on his peci, his nose and the cat. Behind him, three exhausted invented aides in pyjamas hold pillows and stare longingly at the last red square, which he is just about to reach.
- MINI A: running with a red square under his arm like a stolen rugby ball.
- MINI B: asleep standing up, with a coffee mug in his hand, insisting he is awake.

### 02 FEBRUARI | background Bubblegum, second Grape, pop Sun | world: bubble gum and party balloons
- QUOTE: "Yang nyinyir-nyinyir, biar aja. Nyenyenye."
- SOURCE: Prabowo Subianto, Munas XVIII HIPMI, Bandar Lampung, 10 Juni 2026
- PICTURE: A playground. He sits on the high end of a seesaw with both hands beside his ears, waggling his fingers and pulling a triumphant "nyenyenye" face. On the low end sits a tall heap of grumpy, blank-faced speech bubbles with little arms crossed. A pink gum bubble is growing behind his head and is about to pop.
- MINI A: tongue out, thumbs in his ears, fingers waggling.
- MINI B: floating away under one enormous gum bubble, perfectly calm.

### 03 MARET | background Leaf, second Drawing paper, pop Tangerine | world: school exercise book and gold stars
- QUOTE: "Saya paling hebat, saya dapat 11."
- SOURCE: Prabowo Subianto, Kejaksaan Agung, 22 Desember 2026
- PICTURE: School prize day. He stands on a wobbly podium one step higher than first place, which he has clearly built himself from lunch boxes, covered in far too many gold star stickers, including one on each cheek. Invented classmates in the lower places clap politely, puzzled. A teacher counts on her fingers, runs out of fingers, and looks at her shoes.
- MINI A: sticking one more gold star on his own forehead.
- MINI B: hugging a trophy bigger than himself.

### 04 APRIL | background Tangerine, second Sky, pop Drawing paper | world: paper planes and a cardboard airport
- QUOTE: "Mungkin ada yang mau kabur ke Yaman ya? Silakan."
- SOURCE: Prabowo Subianto, Cilacap, 29 April 2026
- PICTURE: A pretend airport built from cardboard boxes. He is every member of staff at once: pilot's scarf, a bat in each hand like ground crew, and he sweeps one arm towards the runway like a very polite flight attendant. The plane is a cardboard box with paper wings. A queue of invented young people with backpacks and rolling suitcases look at the plane, at him, and at each other. A goat already has a window seat.
- MINI A: waving a tiny handkerchief goodbye.
- MINI B: zooming with arms out like an aeroplane.

### 05 MEI | background Sun, second Leaf, pop Tomato | world: toy village and play-shop money
- QUOTE: "Orang rakyat di desa nggak pakai dolar kok."
- SOURCE: Prabowo Subianto, Nganjuk, 16 Mei 2026
- PICTURE: A play-shop in a toy village. He is the proud shopkeeper behind a cardboard counter, accepting leaves, buttons and a live chicken as payment. Behind his back the price tags (blank) on the tempe, cooking oil and fertiliser are floating up to the ceiling on balloons. A farmer stands on tiptoe on a stool, reaching for his tempe with a butterfly net.
- MINI A: weighing a chicken against a pile of leaves on toy scales.
- MINI B: holding on to a runaway block of tempe tied to a balloon.

### 06 JUNI | background Grape, second Bubblegum, pop Sun | world: puppet theatre
- QUOTE: "Ndasmu! Eh, sorry, sorry."
- SOURCE: Prabowo Subianto, PENAS XVII, Gorontalo, 24 Juni 2026
- PICTURE: A cardboard puppet theatre. He leans out over the little stage with both hands clamped over his mouth and enormous guilty eyes. A naughty word has escaped as a scribbly black crayon monster with tiny legs and is running across the stage. An invented aide dives after it with a butterfly net. In the front row, corn cobs and fish with faces are crying with laughter.
- MINI A: hands over his mouth, eyes huge.
- MINI B: chasing the scribble monster with a broom.

### 07 JULI | background Tomato, second Sun, pop Sky | world: classroom, hand up
- QUOTE: "Presiden boleh ngomong bajingan gak? Boleh?"
- SOURCE: Prabowo Subianto, Hari Koperasi ke-79, Jakarta, 12 Juli 2026
- PICTURE: He sits at a school desk much too small for him, one arm stretched as high as it will go, bouncing in his seat, begging to be called on with an angelic smile. An invented teacher at the front has frozen with her chalk in the air. Classmates duck under their desks and cover their ears, but one is grinning and nodding yes. A bar of soap waits ominously on the teacher's table.
- MINI A: hand up, on tiptoe, desperate to be picked.
- MINI B: standing in the corner facing the wall, peeking back with a grin.

### 08 AGUSTUS | background Drawing paper, second Tomato, pop Leaf | world: Independence Day games
- QUOTE: "...mengupas bawang dengan upah Rp700 ribu per kilogram."
- SOURCE: Prabowo Subianto, pidato kenegaraan, 14 Agustus 2026. Kemudian dikoreksi: menjahit kain, Rp700 per kilogram
- PICTURE: An Independence Day fair with red and white bunting. The onion-peeling race has become the most popular game in the country. A giant onion the size of a house stands in the middle; he is halfway up a ladder in swimming goggles, peeling it with a broom. Office workers, a doctor, a pilot and an astronaut have quit their jobs and queue with buckets and peelers. Everyone is crying from the onion, and grinning.
- MINI A: in goggles, weeping, hugging an onion like a treasure.
- MINI B: hopping in a sack race, the sack full of onions.
- Do not show or hint at the real worker mentioned in the speech.

### 09 SEPTEMBER | background Sky, second Grape, pop Tangerine | world: science kit
- QUOTE: "Saking pintarnya jadi goblok."
- SOURCE: Prabowo Subianto, HUT ke-28 PAN, Jakarta, 18 September 2026
- PICTURE: A school science fair. Three invented professors with gigantic wobbling cotton-wool brains have built a machine of pipes, pulleys, hamsters and bells that covers the whole room, only to put one straw in one glass. He points and laughs so hard that he does not notice he is wearing his shoes on his hands and his peci is balanced upside down with a goldfish swimming in it.
- MINI A: looking through a magnifying glass the wrong way round, one eye gigantic.
- MINI B: pouring a bubbling potion that has turned his moustache of foam green.

### 10 OKTOBER | background Sun, second Tomato, pop Grape | world: toy kitchen
- QUOTE: "Terima kasih atas kokopan..."
- SOURCE: Prabowo Subianto, Sidang Kabinet Paripurna, Oktober 2026. Maksudnya: kekompakan
- PICTURE: "Kokop" means drinking straight from the bowl. A long nursery dining table: he stands on his chair conducting with a ladle while a dozen invented ministers in bibs lift their soup bowls and slurp in perfect synchronisation, noodles flying in matching arcs. Teamwork has never been this beautiful. One minister is wearing his bowl as a hat.
- MINI A: face completely inside a soup bowl, thumbs up.
- MINI B: conducting with a ladle, chef's hat over his peci.

### 11 NOVEMBER | background Leaf, second Sun, pop Bubblegum | world: detective game
- QUOTE: "Jangan-jangan disadap aku di sini."
- SOURCE: Prabowo Subianto, HUT ke-15 NasDem, 11 November 2026
- PICTURE: Night-time in a blanket fort. He is a detective in an oversized trench coat with a torch under his chin, holding a tin-can telephone to his ear in deep suspicion. The string runs right around the room, and at the other end of it is his own other hand, holding the second can. The teddy bear, the potted plant and the lamp all have big ears and look away innocently.
- MINI A: tiptoeing in a trench coat behind a magnifying glass.
- MINI B: hiding under a cardboard box with eye holes.

### 12 DESEMBER | background Tangerine, second Bubblegum, pop Leaf | world: graduation and lunch boxes
- QUOTE: "Untuk apa saudara kuliah di sini kalau nggak ada makan?"
- SOURCE: Prabowo Subianto, wisuda UKRI, Bandung, 6 Desember 2026
- PICTURE: A graduation ceremony that has turned into lunch. He solemnly hands a graduate a huge plate of rice, egg and vegetables tied with a ribbon like a diploma. The next graduates in the queue have already swapped their square caps for upside-down plates, and throw spoons and forks into the air instead of caps. An invented professor sadly holds the real, blank, ignored scrolls.
- MINI A: academic gown and a plate as a cap, saluting with a spoon.
- MINI B: carrying a tower of lunch boxes that leans dangerously.

---

## 7. PICTURE PAGES

- The illustration fills the page to the bleed. No frame, no border line, no box around the art.
- The quote is the star: Titan One, 30 to 46 pt, readable from two metres. It should feel cut out and glued on by hand: a wobbly speech balloon, a torn paper strip, letters on separate tiles, a kite, a banner. Use a different treatment every month, matched to that month's world.
- The quote may take up to 45% of the page. Plan the empty space in the picture for it before you generate the image. It must never cover his face or the punchline.
- Under the quote: the source line, Nunito 700, 7.5 pt or larger, on a small strip of paper tape.
- One corner: month name as a sticker. Another corner: the logo sticker.
- Bottom edge, 6.5 pt: "Karikatur satire. Ilustrasi buatan AI, bukan foto."

---

## 8. DATE PAGES

Each date page is a page from the activity book, set in that month's world. The month should be recognisable from its shapes and colours alone, even with the text removed. Do not reuse one template with a new colour: change the header, the border, the side panel shape and the decorations every month. For example, January cells sit on toy blocks, March looks like a ruled exercise book, April has a dotted flight path running around the grid, August hangs from bunting.

**What must stay clear and identical every month**
- A true 7-column grid, Monday first: Sen, Sel, Rab, Kam, Jum, Sab, Min. About 66% of the page width.
- Date numerals Nunito 800, 15 pt or larger, crayon black on a light cell, always at the same place in the cell.
- National holidays: tomato sticker shape plus red numeral plus the full holiday name in the cell. **Never cut a name with "..."**; the current version does this and it is wrong. Wrap it to two or three lines.
- Cuti bersama: dashed red crayon outline plus the label "Cuti bersama".
- Monthly tax tabs: sky blue paper tag with dark text. Annual and GMT tabs: tangerine tag with a star and dark text. Use the `tab` and `kind` fields from the data.
- Sundays: red numeral.
- Side panel: "Tenggat Pajak" with every item of `deadlines`, then "Hari Penting" with every item of `important`, then room for handwritten notes if space allows. Give the two headings a playful shape, but keep the list itself plain, left-aligned and 7.5 pt or larger.
- The month's `footnote` if there is one, and in 6.5 pt: "Tanggal dapat berubah. Cek pengumuman resmi DJP dan pemerintah."
- Remove the tiny previous and next month calendars and the grey dates from other months. That space now belongs to the minis.

**The minis: every date page has two, and they must be doing something with the page.**
- MINI A is large, 34 to 44 mm tall, and lives at the side panel or header: climbing out of the panel, sitting on the month name, dangling his legs over the grid edge, pulling the paper corner.
- MINI B is small, 15 to 20 mm tall, and lives in empty calendar cells. These cells are free:

| Month | Free cells for Mini B |
| --- | --- |
| Januari | Mon to Thu of row 1 |
| Februari | none: put him on top of the header, sliding down a letter |
| Maret | Thu to Sun of row 5 |
| April | Mon to Wed of row 1 |
| Mei | Tue to Sun of row 6 |
| Juni | Thu to Sun of row 5 |
| Juli | Mon to Wed of row 1 |
| Agustus | Mon to Sat of row 1 |
| September | Fri to Sun of row 5 |
| Oktober | Mon to Thu of row 1 |
| November | Wed to Sun of row 5 |
| Desember | Mon and Tue of row 1 |

- He may overlap a decoration or an empty cell. He may never cover a numeral, a holiday name, a tax tag or a deadline.
- Add one or two tiny crayon reactions near him: motion lines, sweat drops, footprints leading across the empty cells. No invented words or quotes: he only ever "says" the 12 sourced quotes.

---

## 9. COVER AND BACK PAGE

**Cover:** Sun background with crayon scribble rays. The BYONDS logo sticker sits in the centre like the sun of a child's drawing, held up with washi tape. Around it, one illustration in the same style: several of him building the calendar like a school craft project: one balancing on a tower of blocks to stick on the last piece of tape, one carrying a giant "2027" made of paper numbers (set as real text, not drawn), one covered in glue, one asleep on the crayons. No one may cover the logo. Text: "2027" in Titan One, 80 pt or larger, on tilted tiles; "Kalender Meja BYONDS"; and small, "Tanggal merah, tenggat pajak, dan sedikit kenakalan". Remove the technical text about A5, bleed and page count that is on the cover now.

**Back page:** a board-game path that winds from START to FINISH, with the year's big tax deadlines as the squares, in this order and wording:
1. 31 Maret: SPT Tahunan PPh Orang Pribadi 2026
2. 30 April: SPT Tahunan PPh Badan 2026
3. 30 April: SPT Tahunan PPh GloBE, DMTT, UTPR 2025 (tahun pertama dapat diperpanjang sampai 30 Juni)
4. 30 Juni: GloBE Information Return (GIR) atau notifikasi 2025
5. 30 September: Pendaftaran WP GloBE yang pertama kali tercakup pada 2026
6. 31 Desember: Pembayaran pajak tambahan GMT 2026
7. 31 Desember: CbCR dan notifikasi 2026

Under it: "Setiap bulan: tanggal 15 setor PPh, tanggal 20 lapor SPT Masa PPh, akhir bulan setor dan lapor PPN." Then the logo sticker, and in 6.5 pt: "Untuk tahun buku Januari-Desember. Jika jatuh pada hari libur, tenggat masa mundur ke hari kerja berikutnya. Informasi umum, bukan nasihat pajak. Ilustrasi adalah karikatur satire buatan AI dan tidak mewakili lembaga mana pun." Reuse two existing minis as game pieces.

---

## 10. DO NOT TOUCH

In `data/calendar.json` you may change only `quote`, `source` and `scene`. Never change `holidays`, `cutiBersama`, `deadlines`, `important`, `footnote` or `year`. Never calculate, invent, move or delete a date. After your work, prove it: compare the file with the previous git version and show that only those three fields differ.

---

## 11. CHECK BEFORE YOU STOP

Render the pages and look at them. Do not tick a line you have not looked at.

1. 26 pages, 216 x 154 mm, nothing cut off, no blank page.
2. No black square, dark corner or halo around any logo. `logo.jpg` is not used.
3. Every holiday name is complete. No "..." except the ones inside the August and October quotes.
4. No text overlaps, and no mini covers information.
5. All 18 national holidays, 8 cuti bersama days and every deadline are on the pages.
6. Quotes and sources match section 6 exactly.
7. No writing inside any generated image. Exactly one of him in each scene (the cover is the exception), with two hands and two feet.
8. The same recognisable character in every image.
9. Every month has its own layout and world. Put the 12 date pages side by side: if they look like one template in 12 colours, redo them.
10. Would a six-year-old want to grab it? Would an accountant still find 31 March in two seconds? Both must be yes.

**Report at the end of each phase:** images made and their real pixel size, what you redid and why, the data comparison, and anything you could not do. If you run out of room, say exactly which month is finished, and stop. Do not fill gaps with placeholders.
