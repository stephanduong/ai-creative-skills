# Aspect ratios by placement

Ask where the image will be posted first, then choose the ratio. Text lives inside the frame, so CHANGING
the ratio means redoing the text layout: never stretch an image with text into another ratio. Each ratio
is its own image (its own confirmation).

## 1. Table by placement

Common starting points; exact pixel sizes change over time, so check the platform's help page before
quoting figures to a client.

| Placement | Default ratio | Notes |
|---|---|---|
| Instagram feed | 4:5 (3:4 if the tool has no 4:5) | older feeds may use 1:1 |
| Instagram story, Reels cover | 9:16 | keep important text about 12-14% away from top and bottom |
| Facebook feed | 1:1 (or 4:5 / 3:4) | |
| Facebook / Instagram paid ads | by ad placement (feed, story) | same table |
| TikTok photo | 9:16 | |
| Pinterest | 2:3 | vertical |
| Web banner, landing-page hero | 16:9 | ultra-wide 21:9; keep a safe zone for mobile crops |
| Email banner | 3:1 or 2:1 | if the model cannot make very long ratios, make 16:9 and crop or extend (ask: costs credits) |
| Google Performance Max | 1:1 and 16:9 | |
| LinkedIn | 1:1; profile cover 4:1 | |
| Printed poster, standee | real print size | see section 3 |

**Tool note (verify when you run):** some ad-studio tools only accept 1:1, 9:16, 16:9 and 3:4 and have no
4:5; for a vertical feed frame use 3:4. General image models (Nano Banana Pro, GPT Image) may differ: read
the model's parameters from the platform's model list before presenting; do not guess. If the platform
only has 3:4 but the user needs exact 4:5 for Instagram: make 3:4, then have the user crop to 4:5; the
text keeps a safe margin so the crop loses no text. Tell the user when you use this approach.

## 2. One message, many placements

The same message posted in several places: make a set by placement, one image per ratio.

- Choose an anchor image (the main ratio, for example 3:4); once it passes, other ratios take the anchor
  as a reference ("keep the same visual system and text; recompose for <ratio>").
- Every ratio keeps the same text table, its own confirmation and its own text check.
- Large campaigns: a text-free key visual plus separate pieces with text (`poster-types.md` section 3).

## 3. Print (posters, standees, flyers, cards)

- Ask for the real print size (A4, A3, standee dimensions, mounting) and whether there is bleed. The
  nearest AI ratio to A4/A3 (about 1:1.41) sits between 2:3 and 3:4; choose one and let the user crop or
  extend the background.
- Print needs more pixels than social images. Ask for print size and resolution, compare with the pixels
  you generated (2K, or 4K after upscaling), and say plainly if the image is not enough for that size.
- Printed text should go through path C (vector text with real fonts) so it stays sharp at any size; the
  AI only makes the background.
- Print colour (CMYK) differs from screen colour: check text and brand colours with the printer. Never
  promise printed colour.

## 4. Frame and safety conventions

- Default safe margin about 6% on each edge (a working figure).
- Stories and Reels: keep main text away from the top and bottom edges (about 12-14%); check in the app.
- Wide banners: keep text and the main focal point in the middle zone so other crops lose nothing.
- Text for phones: the smallest text must still read when the image is shrunk to phone-screen size.

## 5. Platform "ads studio" tools: when to use

Some platforms offer an ad tool that writes its own ad copy and draws the image (it also uploads the
user's site or product photos to the vendor; each run needs a price quote and the user's go-ahead; edits
may only be possible on the vendor's website). Because the copy is written by the tool, it is **not the
user's verbatim text**, so this skill does **not use it by default**. Offer it only when the user wants
"let the tool come up with the ad idea from the website or product". Then:

- Say first: images/URLs will be sent to the vendor; the text is written by the tool; the user must
  proofread every word.
- A **product** ad differs from a **brand** ad (`logo-and-mockups.md` section 1); ask clearly.
- Respect the tool's ratio list (for example only 1:1, 9:16, 16:9, 3:4).
- Quote the price and wait for the go-ahead; never retry with a new code before checking the run already
  made (to avoid paying twice).
- Follow the tool's own workflow; do not improvise steps.
