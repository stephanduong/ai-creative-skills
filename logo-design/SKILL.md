---
name: logo-design
description: "Create logos along three routes: (A) concept a new logo (color first, symbol second, wordmark last, one variant per generation); (B) redraw an existing raster logo (PNG/JPG) as clean geometric vector with even gaps, strokes and angles; (C) export a lockup set (horizontal/stacked, symbol-only, one-color, reversed, clear space, minimum size by cap height X). A client's logo is the source file: never let AI redraw it to change color or size. Use when the user says: make a logo, logo ideas, redraw this logo, vectorize, this logo is blurry, export SVG, one-color logo, reversed logo, lockup, horizontal/stacked logo. Do NOT use for: brand books or mockups of a logo on packaging/apparel/signage (use brand-book); posters and text-heavy banners (use text-heavy-poster); product photos (use product-photography); calligraphy or hand-lettered logos."
---

# Logo Design: new concepts, vector redraw, lockup export

This skill covers three logo jobs: inventing a new logo, redrawing an existing raster logo as clean vector, and exporting the files you need everywhere. The hard part is not a pretty shape but a **correct and even** one: even gaps, even strokes, true angles, and a client's logo that AI has not quietly distorted.

- Use plain language and explain technical words in one sentence (e.g. "a vector is a shape built from lines, so it scales without going blurry"). Prompts sent to image models are written in English inside code blocks.
- Tell the user, in one or two short sentences, which step you are on. Do not hide the process.

## Hard rules (they beat every reference file)

1. **A client's logo is the source file.** Never ask AI to redraw it to change color, size or background. Changing color means editing the fill value in the vector file (deterministic, no AI). Changing size means scaling in software. If the client already has an official vector file, use it and **do not redraw**; ask about this first.
2. **A redraw is a separate file.** Route B creates a new file labelled "redraw, pending approval"; the original image is never overwritten. A redraw exists to get a vector when none exists, not to edit the client's logo.
3. **One variant per generation.** Each model call produces one image, after the user approves running it. Never "3 options in one go". (Thinking up 3 concept directions in words is fine: it costs nothing.)
4. **Present before every generation** (including regenerations and small tweaks) in four parts, see "Present before generating". Do not switch on free/unlimited generation modes unless the user asks.
5. **Approve each part separately, never bundled:** color palette, then symbol, then wordmark. Record each approval. Do not generate the symbol before the palette is approved.
6. **Ask questions with 2-4 options**, put your recommended option first and mark it "(recommended)", and give one line per option on what they gain and lose.
7. **Two failures of the same kind: stop.** Do not send a third attempt; propose 2-3 different approaches with their cost and ask. More than 3 revision rounds on one defect also means stop.
8. **Say when files leave the machine.** The first time in a session you upload a logo, image or brand description to an outside service (an image-generation platform, a vectorizer, etc.), say in one sentence that the file will be sent to that service, before sending. Ask before downloading files from a service as well (name, source, size).
9. **Do not imitate other brands' logos.** Reference images supply formal qualities only (geometry, weight, rhythm), never a mechanism or silhouette. Never name a company, designer or artist in a prompt.
10. **For a new brand name, remind the user to run a trademark search** (national trademark office and the international register) before real use. Never claim a name or logo is free of conflicts.
11. **Do not invent.** No made-up meanings, stories or awards for a logo. Meaning comes from the user, or from the shapes you built, and is labelled as your interpretation.
12. Do not number images (`@Image 1`); refer to each input image by what it shows.

## Choosing a route

Read the request before asking. If it is ambiguous, ask with options ("Do you want a new logo concept, a redraw of an existing logo, or extra versions exported from a logo you already have?").

| Route | When | Reference |
|---|---|---|
| **A. New logo concept** | no logo yet, or a complete restart | `references/new-logo-concepts.md` |
| **B. Redraw an existing logo as vector** | only a PNG/JPG exists and you need a clean vector; logo is broken, blurry, distorted | `references/redraw-to-vector.md`, `references/hand-check-table.md` |
| **C. Export lockups** | a vector logo exists (client's, or approved in A/B) and you need horizontal/stacked, one-color, reversed, clear space | `references/export-lockups.md` |

Routes chain: A then C; B then C. If the client's logo is only an image and the user just wants "a white version for dark backgrounds", that is B (redraw as vector) then C (export), not "ask AI to repaint it".

## Route A. New logo concept

Details, prompt template and parameters: `references/new-logo-concepts.md`. Sequence:

1. **Ask for the brief**, only the gaps, in one grouped round: brand name (exact spelling, diacritics included), what it does and for whom, existing assets (logo, font, colors) or a fresh start, taste (3 axes: understated vs showy, geometric vs organic, familiar vs unusual), inspiration images (and what the user likes about them). If assets exist, lock them first; do not redo them.
2. **Palette first.** Propose 2-3 clearly different palettes (3-6 colors each, with hex codes and roles). Do not choose for the user. The user picks one and approves or asks for changes. No next step until approved.
3. **Symbol.** Think up 3 directions in words (one idea per direction, one specific distinctive detail). The user picks one. Then generate **one** vector symbol, no text, using the prompt template in the reference. Present in four parts, ask to run. After the result: approve or revise. For another direction, make a new variant, each with its own approval to run.
4. **Wordmark last.** Propose 2-3 type pairings whose fonts **fully support the brand's language and its diacritics** (test with a sample line with stacked accents, e.g. Vietnamese), set the name next to the approved symbol. The user approves the type part separately. The brand name is typeset by a font, never drawn by an image model (AI drops accents).
5. Approved symbol + wordmark are assembled into lockups in Route C.

## Route B. Redraw a logo as vector

Details: `references/redraw-to-vector.md`; checklist: `references/hand-check-table.md`. Sequence:

1. **Ask first:** does the client have an official vector file (if yes, stop and use it)? Does the user want "exactly as before" or "cleaned up and made consistent"? Is the image large and sharp enough? Where is the project folder (do not create folders outside the area the user names)?
2. **Look closely:** name the letters, count the lines, note slant, touching letters, transparent vs colored background. Zoom region by region.
3. **Measure and write numbers** (letter height, stroke thickness, gaps, angles, shared levels). Eyeballed measurements from a zoomed image are approximate; say so. Numbers for your finished redraw come from the tool (step 6).
4. **Fix a system like a type designer:** one height, one stroke weight, one gap, few angles. Small decisions you make yourself; the 2-3 decisions that change the shape most are listed in the report.
5. **Build the SVG from geometry** (edges are straight lines, corners are intersections, the far edge of a stroke is the near edge offset by one stroke width; curved logos are built from lines and full circles). Use the original image's pixel coordinates so you can overlay and compare.
6. **Self-check:** run `tools/check-logo.mjs` (`measure`: even gaps, stroke not thinner than gap, no touching, no very short edges, angles; `compare`: deviation from the original, overlay image; `render`: legible when small), then open the images it writes and review them with the hand-check table. Every REVIEW item must be fixed or explainable. The tool does not replace your eyes: until you have actually looked at the images, do not say "checked".
7. **Deliver:** the SVG file, a comparison image of original vs redraw, and a short report (what was fixed, what was kept, which decisions changed the shape most), then ask the user to approve or request changes. Fix one class of defect per round, maximum 3 rounds.

Out of scope: hand-lettering, calligraphy, photographs, detailed illustration, logos with no image to start from. Say so immediately and offer two paths: fully geometrize it (changing the strokes), or the user runs Image Trace in Illustrator and you review the result.

## Route C. Export lockups

Details: `references/export-lockups.md`. The usual set: symbol + wordmark **horizontal** (main), **stacked** (square spaces), **symbol only** (small spaces), wordmark only, **one-color**, **reversed** (light on dark), wordmark on a plate (labels, busy photos). Every version is assembled from the **same approved parts**; never redraw the symbol or wordmark to assemble. Spacing and size are expressed in **X = cap height of the wordmark**; clear space and minimum size are also expressed in X. Minimum size must be seen, not guessed: run `check-logo.mjs render` (several sizes, light and dark backgrounds) and `measure` on each assembled version, then open the combined sheet and look. If the client has official clear-space rules, copy those exactly.

## Present before generating (mandatory, every credit-spending model call)

One message with four parts:

1. **What I understand:** one or two sentences: which route, which brand, the approved palette, the chosen direction, what you decided yourself.
2. **The full prompt** in a code block (paste it whole, even if unchanged), with no hex codes in the prompt text (hex goes in the color parameter).
3. **Parameters:** model, aspect ratio, colors passed in, credit cost (taken from the platform's price estimate at that moment, never hard-coded), and a line **"Input images: ..."** (or "no input images").
4. **A confirm step:** ask the user to confirm running it, naming what will be created and the cost. For approving a part (palette, symbol, wordmark, redraw), ask "approve / needs changes".

Route B done by hand (no credits) needs no run confirmation, but still say beforehand what you are about to do and ask for approval of the deliverable.

## Models (verify availability before presenting)

| Job | Suggested model | Notes |
|---|---|---|
| New logo symbol, real SVG output | a vector-capable model such as Recraft (vector mode) | check the platform's model list first; simple symbol, no text |
| Wordmark / brand name | a font that supports the language's diacritics, assembled in Illustrator/Figma | never let an image model draw the name |
| Redraw a raster logo as vector | no model: build by hand with geometry | no credits, nothing leaves the machine |
| Automatic outline tracing (e.g. a vectorize tool) | optional reference only | tracing copies every pixel wobble, so it rarely gives a clean logo; say beforehand the image is uploaded |

Do not use general image models (GPT Image, Seedream, etc.) to draw logo symbols or redraw logos.

## Self-check tool

`tools/check-logo.mjs` is a small Node script (Node 18+, a Chrome/Chromium/Edge install, `npm install puppeteer-core` next to it). It renders your SVG in a headless browser and measures it: `measure` (strokes, gaps, near-touching, specks, short edges, off-angle edges), `compare` (outline deviation against the original image, with overlay), `render` (PNGs at several sizes on light and dark backgrounds, smallest legible size). It makes no network calls and never edits your SVG. Commands, thresholds, how to read results and limits: `references/self-check-toolkit.md`. **It measures only; always open the images and look.**

## Related skills

- Logo done, need a brand book or the logo on packaging, apparel, bags, signage: `brand-book`.
- Posters, banners, price lists containing the logo: `text-heavy-poster` (the logo is a source file; place exported files from here).
- Product photos with the logo on a label: `product-photography`.
- Brand voice, taglines: `brand-voice`, `ad-copy`.
- Unclear what the user wants: `idea-clarifier`.

## Do not use when

- Brand books and mockups of the logo on packaging, apparel, signage → `brand-book`.
- Posters, banners, price lists with text → `text-heavy-poster`. Product photos → `product-photography`. Web pages → `web-design-studio`.
- Calligraphy, hand lettering, detailed illustration, hand-drawn logos: out of scope for Route B; say so plainly.
- Changing the color or size of a client's logo with AI: never (rule 1).

## Self-check before delivering

- If the client has a vector, you used it; the redraw is a separate file labelled "pending approval" and the original image is untouched.
- Palette, symbol and wordmark were approved separately, one at a time.
- Each generation was one variant; you presented all four parts and got a go-ahead; model availability was verified; no hex in the prompt; symbol has no text; the brand name is typeset by a font.
- Route B: ran `check-logo.mjs measure` and `compare` (REVIEW items fixed or explained, numbers in the report) and the hand-check table; only said "checked" after looking at the real images.
- Route C: every version assembled from the same parts; sizes and spacing in X; minimum size is a value you saw (ran `render` and viewed the sheet); one-color and reversed versions do not flip holes and solids.
- For a new name you reminded the user to search trademarks; no other brand named in prompts; you said when files were sent out.
- Logo for a client or public release: use a deep review (run the whole hand-check table, then have a fresh pair of eyes, such as a second agent given only the result files and the original, review it).

## Examples

**Good 1.** User: "Make a logo for a tea house called Morning Mist, light and elegant." Right: ask the open gaps with options (the 3 taste axes, inspiration images); propose 3 palettes with hex codes, user picks palette 2 and approves; think of 3 directions in words, user picks "a dewdrop on a tea leaf"; present four parts for **one** symbol (English prompt, no text, no hex, vector model, cost, "no input images") and ask to run. Only after the symbol is approved, discuss type: 3 font pairings that support the brand's language, set as "Morning Mist". Remind the user to search trademarks.

**Good 2.** User sends a PNG of a client logo (four block letters with slightly crooked corners) and says "vectorize it cleanly". Right: ask whether the client has an official vector; if not, redraw from geometry: state the system you measured (one stroke, one gap, two diagonal angles), build a separate SVG named "redraw, pending approval", run the hand-check table and the tool, deliver an overlay on the original and a report ("gaps were 21 and 31, now an even 22"); the original is untouched.

**Bad 1.** User: "Make the client's logo white for a dark background." You upload the PNG to an image model, say "repaint in white", and generate 3 versions without asking.
Why it is wrong: AI redraws the client's logo (distorted shapes, shifted letters); credits spent and files sent out without telling; no four-part presentation; several variants at once. Right: get the vector file (or redraw to vector in Route B and have it approved), then change the fill value to white in Route C.

## Credits

Ideas adapted (rewritten in new words, no code copied) from a community skill called "Logo Vector Redraw" of unknown authorship and license (the geometric redraw approach: measure from the image, then construct from lines and circles) and from the public Higgsfield brand-asset-creation workflow (palette, then symbol, then type). `tools/check-logo.mjs` is original work.
