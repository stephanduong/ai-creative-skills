# Route A: new logo concept

Use when the user needs a logo that does not exist yet. Fixed order: **brief, palette, symbol, wordmark.** Each part is approved separately. Hard rules live in `SKILL.md` (one variant per run, four-part presentation, stop after two failures...); this file covers the method.

## 1. The brief (one grouped round, gaps only)

Read the request and any files first, then ask. Up to 4 questions per round, each with 2-4 ready options and a line on what each gains and loses. Never re-ask what the user already said.

| Need to know | How to ask |
|---|---|
| Brand name | the exact text, with correct accents and capitalization (open question, user types it) |
| What it does, for whom, core value | one sentence; follow up if thin |
| Fresh start or existing assets | "Completely new" / "I already have a logo, color or font to keep" |
| Taste | three option questions: understated vs showy; geometric vs organic; familiar vs unusual |
| Inspiration images | yes/no; if yes ask what they like: color, weight, shapes, overall feel |

Convert the three taste answers to numbers in your head: strongly first side 0, slightly 25, balanced 50, slightly second side 75, strongly 100. Use them to decide detail level, curvature and how unusual to go. Do not show numbers to the user.

**Existing assets** (logo, font, palette): lock them, do not redo them. If a logo already exists this is not Route A; switch to B or C.

**Inspiration images:** separate "what I like" from "what not to copy". Do not feed inspiration images into the symbol prompt; extract only formal qualities (geometry, rhythm, weight) and write them as words.

## 2. Brand lock sheet (small, in the project notes)

Keep a short note file in the project folder the user names (for example `approvals.md`; create no other folders unless allowed). One row per item: item, value, status, evidence.

- Status: **locked** (given or approved by the user, do not change without permission), **proposed** (still editable), **unknown** (do not invent).
- Evidence: user said so / measured / seen / your inference.
- Items: name (exact spelling), what it does, audience, taste, palette (hex + roles), symbol (file name), font, prohibitions (at least two).
- When the user approves a part, record it immediately (date, their words). If color or font changes after the symbol was approved, the symbol needs re-review (it was designed for that color); tell the user and ask.

## 3. Palette step (approve before thinking about the symbol)

Propose **2-3 clearly different palettes**; do not choose for the user. Each palette:

- 3-6 colors, each with a name, **hex code** and role (background, text, primary, accent, secondary);
- one sentence of rationale tied to the brief;
- one idea on how the colors are used;
- enough contrast between text and background (4.5:1 for normal text, 3:1 for large text);
- (if a symbol follows) 2-3 early hints of symbol direction that suit the palette.

Show real color: render a swatch image or block with names and hex codes, not just a list of codes. Ask "Palette 1 / 2 / 3 / needs changes". When chosen, record it. A color preference the user mentioned in the brief (e.g. "pastel") only informs the palettes; it does **not** count as having chosen one.

## 4. Symbol step (no text)

### 4.1 Think up 3 directions in words (costs nothing)

Each direction contains:

- **Mark type:** letter or monogram; real-world object; abstract form; mascot; emblem (no text).
- **Central idea:** one sentence, one idea only. Do not merge two metaphors (cloud + mountain, leaf + flame, letter + animal) unless the user described exactly that merge.
- **How it is built:** circles, grid, symmetry or deliberate asymmetry, solid vs empty space.
- **One specific distinctive detail:** a silhouette quirk, a purposeful gap, a treatment of pattern, or an unexpected but locked color pair. Generic words ("minimal", "modern") do not count; describe it well enough that someone could sketch the frame.
- **Line style:** flat (default), single even line, or vector gradient (only if the user wants it). No 3D, drop shadow or material.
- **Color count:** one, two or three according to the idea (three is the maximum, not the default); more only if the user says so.

Avoid: generic swooshes, arbitrary letters, tired startup symbols, tiny details, effects, mockup scenes. The shape must be simple enough to rebuild from vector geometry. The user picks one direction, or asks for 3 more.

### 4.2 Write the prompt (English, one flowing paragraph, in a code block)

Sentence order: **mark type, central idea in one clause, shape logic, style, color use, composition, constraint tail.**

- Only **one** visual idea. No "A and/or B".
- State the distinctive detail from 4.1 concretely enough to sketch.
- Color: say only the count, roles and relationships ("one locked primary tone, one locked accent, flat fills, on the locked background"). **Never write hex, RGB or Pantone in the prompt text;** hex goes through the tool's color parameters.
- Taste: translate into drawing decisions (regular or irregular, detail level, curvature); do not write numbers or axis names.
- Inspiration: formal qualities only. No brand, designer or artist names.
- No photography words (lens, lighting, depth, material, grain, shadow, mockup, scene).
- Constraint tail (in your own words, must include **"no text"**): flat or single-line, no shadows, no texture, no text, clean vector paths, few anchor points, centered, plain background.
- If the symbol is a letter or monogram: only the letters the user supplied; "no text" means no other text. Letters with diacritics are easy to get wrong: inspect every stroke, or make a pure shape symbol and add the letters with a font.

Template (replace the bracketed parts):

```
[mark type: abstract] mark built from [one idea in one clause], [shape logic: how it is constructed,
symmetry, positive and negative space], [style: flat vector, solid fills, uniform corner character],
two locked tones: one primary, one accent, on a locked plain background, [composition: centered,
isolated, one dominant silhouette]. Distinctive element: [a concrete, sketchable detail].
Flat vector design, clean lines, no shadows, no texture, no text. Clean editable vector paths,
SVG-friendly, minimal anchor points.
```

Prompt self-check before presenting: single idea; concrete distinctive detail; no person or brand names; no hex; contains "no text"; no photography words; right color count; simple enough to vectorize; nothing the user forbade.

### 4.3 Model parameters (verify against the platform's model list before presenting)

- A vector-output model (for example Recraft in vector mode), square ratio for a symbol, count 1.
- Pass the logo colors (1-3, exactly the approved hex values) in the color parameter and the background color in the background parameter.
- Do not substitute another model when it fails; after 2 failures stop and present other approaches.
- Take the price from the platform's estimate at presentation time. Input images: normally "no input images".

### 4.4 After generation

- The result is a real SVG. Show it with the platform's viewer plus the path of the original SVG. If you could not actually see the image, say so and do not comment on it.
- Inspect: no stray text, no effects, colors match the palette, readable small, exactly one idea.
- Approved: record file name and result path. Downloading the SVG: ask first (name, source, size).
- Needs changes: change **one** thing per round; rewrite the prompt, present all four parts again. Another direction is a new variant with its own go-ahead.
- Never "fix color" by asking the model to redraw: color changes are Route C (edit the fill value in the file).

## 5. Wordmark step (after the symbol is approved)

- Propose 2-3 font pairings that **support the brand's language and its diacritics**. Check the font's character coverage for the target language (for Vietnamese, test names such as "Đặng Thị Ngọc Hân" and "Ưu đãi đặc biệt" to see stacked accents render properly). If the brand is English-only, any font works, but still confirm the license.
- Render samples with the real brand name next to the approved symbol.
- Symbol and wordmark must read as one block: matching stroke character and corners; symbol height balanced against cap height and x-height; deliberate spacing; optical alignment, not frame alignment. Do not pair a heavy detailed symbol with weak or mismatched type.
- The user approves the type separately. Record font name, weight, relative size.
- To use the wordmark without installing fonts, outline it (Illustrator: Create Outlines; Figma: Outline/Flatten). Never promise that an SVG with live text displays correctly on a machine without the font. Remind the user to check the font license for commercial use (many open-source fonts allow it; say "according to the source" and have them verify for client work).

## 6. Assemble and export

Approved symbol + wordmark go to `export-lockups.md`. For a new brand name, remind the user to run a trademark search before real use; never claim there is no conflict.
