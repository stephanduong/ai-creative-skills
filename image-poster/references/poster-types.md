# Image types with text, and prompt templates

Each type has: when to use it, a default ratio (change by placement, see `aspect-ratios.md`), default
text zones, a default text path (A/B/C, see SKILL.md) and notes. The AVOID block is in section 9.

Every type starts with the **text table** (`text-on-image.md` section 1). For sets: outline, approval,
lock the system, first image as anchor, then each next image with its own confirmation.

| # | Type | Use when | Default ratio | Default text path |
|---|---|---|---|---|
| 1 | Vertical poster | event, promotion, launch, greeting | 3:4 or 2:3 | A if text is short, else B/C |
| 2 | Key visual | lead image for a campaign, cropped into many pieces | 16:9 or 3:4 | B (little or no text, text added later) |
| 3 | Text-heavy banner | web header, email, landscape ads with headline and button | 16:9 | A/B |
| 4 | Carousel with text | 3-10 linked images, each with text (tips, lists, process) | 3:4 or 1:1 | B or C |
| 5 | Ad set with text | several approach angles, each with headline and button | by platform | A/B |
| 6 | Product card | product image with name, a few real features, price | 1:1 or 3:4 | B or C |
| 7 | Price list, menu | dishes or packages with prices | 3:4 or 2:3 | C (or B for a short list) |
| 8 | Info board | process steps, comparison, notice, schedule | 3:4 or 1:1 | C (or B) |

Standees, flyers, invitations and wall posters use type 1; they differ in print size (see
`aspect-ratios.md` section 3) and lean toward path C.

## 1. General template (types 1, 3, 5; adapt for the others)

```
[FORMAT]
<Vertical poster / wide banner / square card>, <ratio>.

[REFERENCE ROLES]
<each attached image named by what it shows + what to take + what to ignore>

[SCENE / VISUAL]
<the picture: subject, setting, mood, camera, lighting with direction and Kelvin, 2-3 palette tones>

[LAYOUT BY ZONE]
<zone map, see text-on-image.md section 3: which zone holds which text code or which picture, the
alignment, size rank, text colour against what is behind it>

[TEXT TO RENDER — verbatim, nothing else]
T1: "<exact text>"
T2: "<exact text>"
T4: "<exact text>"
Render exactly these <N> text elements and no other text anywhere in the image.

[TYPOGRAPHY STYLE]
<headline typeface description>; <supporting typeface description>; <case>; <spacing>

[COLOR PALETTE]
<2-4 tones, hex from the client when given>

[STYLE]
<technical descriptors, no person's or publication's name>

[AVOID]
<one merged block, see section 9>

resolution: 2k
```

The last line (`resolution: 2k`) only applies when the model takes that parameter the way Nano Banana Pro
does on Higgsfield; for other models read their parameters first.

## 2. Vertical poster

- Default zones: top band holds T1 (largest); centre block is the hero picture; bottom band holds T2,
  button T4 and T5.
- One main focal point; the eye reads T1 → picture → T2 → T4.
- Event or promotion posters: dates, times, venue and conditions are small legal-style text → recommend
  path C for that block even when the headline is printed by AI.
- Highlight frames and shapes are part of the scene, not flat colour bands pasted on.

## 3. Key visual

- The lead image: one concept, one palette, one strong picture; very little text (campaign name, a short
  tagline).
- Make one wide master with calm zones (text case 2) in two different places so it can be cropped into
  several ratios; recommend that the user composites text and logo per placement.
- When a campaign reuses the image, record the lock block (`text-on-image.md` section 6) so later pieces
  stay consistent.
- One picture, many ratios: never stretch; crop, or make a new version per ratio (ask first before
  extending an image because it costs credits).

## 4. Text-heavy banner

- Default zones (16:9): left column holds T1, T2, T4 stacked; the hero picture takes the right third; keep
  the middle area safe for mobile crops (see the banner template in `image-product-photo`).
- Little text, only a headline the user adds later: hand back to `image-product-photo` (banner format).
- Banners for paid ads: headlines come from `writing-ad-copy` (it respects platform character limits); you only
  put them in the text table.

## 5. Carousel with text

Order: outline (one line per image: content, which text codes, ratio) → approval → lock picture + text
system → first image → each next image (one confirmation each). Each image has this block:

```
[TEXT & BRAND SYSTEM]
<copied verbatim from the lock>

[SLIDE <N> OF <TOTAL>: <title>]
[LAYOUT BY ZONE] <headline position identical on every slide; only the picture and text change>
[TEXT TO RENDER — verbatim] T1: "<slide headline>"  T3: "<slide body, if any>"
Render exactly these elements and no other text. A small slide counter "<N>/<TOTAL>" only if the client wants it.
```

- Keep the headline position the same on every slide so swiping is smooth.
- Little text per slide (1 headline + 1 short paragraph). More than that: path C.
- Story arc (open, body, close, call to action) and the 8-frame split: see the carousel section in
  `image-product-photo`'s set-formats reference.
- Tips, how-tos, routines for skincare or similar: only real usage instructions; never promise results on
  skin.
- Check the whole set: the text table per slide, then look at the slides side by side (type, position and
  colour should match).

## 6. Ad set with text

Use the 12 ad angles and the default 5-image set from `image-product-photo`, adding text:

- Each image has one headline (T1) and one button (T4), at most 3 text blocks.
- Ad copy comes from `writing-ad-copy` (6 funnel variants, platform character limits).
- Social proof, figures and ratings: only when the user supplies them and they are real; never invented.
  Scarcity and countdowns: only when the promotion is real.
- Paid ads have platform text limits and advertising-law limits for the category (health and beauty claims
  especially); check them via `writing-ad-copy`'s policy checklist. You do not judge policy yourself.

## 7. Product card

- Layout: product image (an approved image from `image-product-photo`, used as a reference) + name + 2-4
  features + price.
- Features and price come only from the user or the real label (never invent volume, ingredients,
  certifications).
- Keep the product's shape and label faithful: use the original photo as a reference and say "keep the
  product exactly as in the photo, do not redraw its label". Label text on the packaging is the product's
  own text, different from ad text on the image (see the label rules in `image-product-photo`'s
  avoid-and-text reference).
- Two paths: AI prints the card text (step 2 over a scene that already has the product), or the user
  builds the card in Canva/Figma from the product photo (most accurate for figures).

## 8. Price list, menu, info board

Lots of text, lots of numbers, many lines: this is where AI fails most.

- **Default to path C:** AI makes the background and decoration (frame, pattern, food photo, lighting)
  with calm zones; the user (or software) composites the list in Canva, Figma or Photoshop. Deliver a
  copyable text table with each line as "name - price" exactly as written.
- If the user still wants the AI to print the whole list: at most about 6 lines, each "name ... price";
  check every number at 2K (pass 2); one wrong line means redoing the whole image. Tell the user first.
- Prices, promotions and ingredients come exactly from the user. If missing, ask; do not fill plausible
  numbers.
- Info boards (process, comparison, schedule): one short text block per cell; 3-5 cells; number cells in
  the true order. Never invent figures or statistics.
- For a board with fully accurate fonts and exact export, consider building it as a web page or diagram
  and taking a screenshot (`web-design`); untested for print, ask the user first.

## 9. AVOID block for images with text

Merge the text group below with a general group (no AI artefacts, no invented logos, no watermarks), a
label group (when the product has a label) and a stock-photo group (when there is a scene), and with group
6 (calm zone) when using text case 2. Do not repeat ideas.

```
no extra words beyond the quoted text, no pseudo-text or lorem ipsum, no misspelt, duplicated or missing
words, no dropped, added or swapped diacritics, no mirrored or warped letters, no text cropped by the
frame edge, no text covering the product label or a face, no tiny unreadable captions, no invented
logos, no placeholder prices, phone numbers or addresses, no random watermark or signature
```

General group for when `image-product-photo` is not installed:

```
no AI artefacts, no smeared or invented lettering, no plastic or waxy surfaces, no extra fingers or
limbs, no melted or doubled objects, no HDR halos or oversharpening, no unrelated logos, no watermarks
or signatures, no flat solid colour bands or empty rectangles that break the scene
```
