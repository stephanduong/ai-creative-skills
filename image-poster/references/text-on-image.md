# Text on images: text table, layout by zone, spelling checks

The core of the skill. Read it for EVERY job that has text. Accented or non-Latin text: also read
`diacritic-text.md`.

## 1. The text table (build it before writing the prompt)

All text that will be printed on the image lives in ONE table, one block per row. The prompt copies only
from this table; nothing outside it.

| Code | Role | Verbatim text (exact case, marks, punctuation) | Rank |
|---|---|---|---|
| T1 | headline | "..." | 1 (largest) |
| T2 | subline | "..." | 2 |
| T3 | small body (if any) | "..." | 3 |
| T4 | button / call to action | "..." | 2 or 3 |
| T5 | small print (address, phone, conditions) | "..." | 4 (smallest) |

Table rules:

- **Text comes from the user or from `writing-ad-copy`.** Copy it verbatim. Do not invent long ad copy and do not
  silently correct spelling. If you suspect a typo, ask ("Keep as written" / "Change to ...") and follow
  the answer.
- **Short labels** (a "Buy now" button, a section name) you may suggest when asked, a few words at most,
  and let the user choose. Headlines, promises and stories belong to `writing-ad-copy`.
- **No invention**: prices, discount percentages, promo deadlines, addresses, phone numbers, awards, user
  counts, praise, benefits. If missing, write `[NEEDED: ...]` in the table and ask. Skincare and similar
  products are not written like medicine ("cures", "clears acne").
- **Figures and prices** (digits, units, separators) are copied exactly as written ("$19.99" stays
  "$19.99", not "$20").
- **Safe number of text blocks** (a working rule, not measured): AI prints text best when there are no
  more than 5 blocks in total and the headline is no more than about 8 words. Beyond that use path B or C
  (see SKILL.md, "Choose the text path").

## 2. Three text cases (shared with `image-product-photo`)

1. **The user gives specific text to print** → put it verbatim in quotation marks and state the type
   style, position and contrasting colour. This is the usual poster case.
2. **The user will add the text themselves** (Photoshop, Canva, Figma) → ask for a calm zone that belongs
   to the scene (sky, blurred wall, tabletop). Never write "empty space", "white space" or "negative
   space": the model paints a flat colour band. Use the calm-zone wording and AVOID group 6 below.
3. **The user says nothing about text** → do not mention text. For this skill, if the request is clearly
   a poster or price list but no text was given, ask ("Will you give me the text, or leave room for you
   to add it?") instead of guessing. If the image ends up with no text, it is a product photo: switch to
   `image-product-photo`.

Calm-zone wording (case 2):

```
Keep one part of the frame calm and even in tone — a soft natural gradient, atmospheric blur or smooth
surface — so text can be added later. This area belongs to the scene (sky, blurred background, surface),
not a hard-edged empty rectangle.
```

AVOID group 6 (calm zone): `the calm area is part of the real scene, never a hard-edged solid rectangle,
never an artificial flat band, never an empty zone cut off from the rest of the image`.

## 3. Describe layout like a designer: by zone

Do not write "put the text somewhere nice". Divide the frame into named zones and say what each holds.

Zone names for prompts: top band, bottom band, left column, right column, centre block, upper third,
lower third, top-left corner, bottom-right corner, safe margin.

For each zone state five things: what it holds (a text code or the picture), alignment (left, centre,
right), size rank (largest, second, small), text colour and what it contrasts with directly behind it,
and roughly how much of the frame the zone takes.

Example zone map for a vertical poster (a sentence pattern to adapt, not a fixed template):

```
Top band, upper 14% of the frame, left-aligned: T1 headline "<exact text>", largest type, white on the
dark sky.
Centre block, 14% to 72%: the hero subject, no text over its face or label.
Bottom band, lower 28%, split in two: left column T2 "<exact text>" in the second size; right column
T4 button-shaped label "<exact text>" in a solid accent colour with white lettering.
Very bottom edge, small: T5 "<exact text>", smallest size, centred.
Keep a safe margin of about 6% on every edge; no lettering touches or crosses the frame edge.
```

Zone rules:

- Text does not cover what the viewer must see whole (faces, product labels, logos).
- Each text block fits inside one zone; state line breaks when needed ("on two lines: line 1 ..., line 2 ...").
- Size ranks are visibly different (roughly 1.5x to 2x between neighbouring ranks).
- Contrast: light text on dark areas, dark text on light; the area behind text must be calm. If the photo
  is busy, add a soft blur that belongs to the scene behind the text (not a flat colour band).
- Placements with interface overlays (stories, Reels): leave about 12-14% free at top and bottom (a
  working figure; check in the real app).
- Grid layouts (two columns, three columns, staggered): state the number of columns and which text code
  sits in which column.

## 4. Type style: describe by traits, never by a person's name

Describe letter shapes, not artists or other brands. Pick one style for the headline and one for support
text, at most two families per image.

| Desired feel | Headline description (English) |
|---|---|
| strong, modern, promotional | heavy geometric sans-serif, tight tracking, all capitals |
| refined, cosmetic, premium | refined high-contrast serif, generous letter-spacing, mixed case |
| friendly, young | rounded sans-serif, medium weight, relaxed spacing |
| handmade, rustic | hand-lettered brush script for one or two words only, paired with a plain sans for the rest |
| trustworthy, informational | clean neutral grotesque sans, regular and bold weights only |
| nostalgic | chunky slab serif, slightly condensed |

If the client has its own font: attach a type specimen as a reference and say "take only the letterform
style of this type specimen; ignore its words". A real font file is composited by hand (path C) for
stroke-exact results.

## 5. Spelling check: 2K first, upscale to 4K later

Upscaling cannot fix wrong text and makes errors more visible, so:

1. Generate at **2K** first (a text-bearing draft). Check the text on this version.
2. View at 100% and read each text block against the table in three passes.
   - **Pass 1, each word:** read each word aloud against the table. For accented languages, check the
     marks word by word.
   - **Pass 2, each number:** prices, phone numbers, dates, percentages, units, codes. Compare digit by
     digit.
   - **Pass 3, the whole block:** extra text outside the table, repeated text, wrong line breaks, text cut
     at the edge, stray text on packaging or signs in the scene.
3. Report a comparison table: "T1 correct; T2 wrong: 'Grand Opennig' (needs 'Grand Opening'); T5 correct".
   If you cannot see the real image, say so and do not claim a pass.
4. Only when the entire table is right, propose the 4K upscale (a separate confirmation with price; use
   the upscaler, do not regenerate). After upscaling re-look at three spots: the smallest text, text with
   marks, text edges.
5. Small text (T5) that you cannot read confidently in a thumbnail is not confirmed; ask the user to
   inspect the original or composite it by hand.
6. Real-size check: shrink the image to phone-screen size; the smallest text block must still be legible
   for social images.

## 6. Lock the text system for multi-image sets

Carousels, ad sets, banner sets: write ONE lock block and copy it verbatim into every image.

```
[TEXT & BRAND SYSTEM — identical on every image]
Headline style: <typeface description>, <case>, <colour hex if the client gave one>
Body style: <typeface description>, <colour>
Accent / button style: <shape, colour>
Palette: <2-4 colours, hex from the client when given>
Text zone rule: <e.g. headline always in the top band, left-aligned>
Logo: placed by the client afterwards from the original file — keep the <corner> clear, no logo drawn
```

Hex colours and font names come from the client's guidelines (never invent them). If there are none,
ask, or choose descriptive phrases and say clearly that you chose them.
