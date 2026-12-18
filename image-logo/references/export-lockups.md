# Route C: export lockups, one-color, reversed, clear space

Use when a symbol and wordmark exist (the client's, or approved in Route A or B) and you need the versions for each use. Principle: **assemble from existing parts; never redraw.**

## 0. Ground rules

- The client's logo is the source file. With an official vector file, every export derives from it. Never ask AI to "redraw it to change color or size".
- Changing color = editing the fill value in the vector file (deterministic). Changing size = scaling in software. Neither goes through an image model.
- If the client's logo exists only as an image, you cannot export vector versions yet: redraw as vector (Route B), have the user (or client) approve the redraw, then export.
- If the client already has clear-space, minimum-size and color-version rules in a brand guide, **copy their rules exactly**; do not invent your own.
- Use the symbol on its own (without the wordmark) only when the source file or the user permits splitting; if nothing proves the two parts may be used independently, ask first.

## 1. The usual set

| Version | Where it is used |
|---|---|
| Horizontal (symbol beside wordmark) | main version; wide spaces such as headers, horizontal signs |
| Stacked (symbol above wordmark) | square spaces, back-prints, stamps, avatars with text |
| Symbol only | small spaces: avatar, favicon, seal |
| Wordmark only | when the symbol already appears elsewhere |
| One color | single-color printing, embossing, foil, engraving, stamps, fax |
| Reversed (light on dark) | dark backgrounds, dark photos |
| Wordmark on a plate | labels, patches, busy images, photographs |

Each version comes as SVG (transparent background) and PNG (transparent, long side 2048 or 4096). File names are lowercase ASCII joined by hyphens, e.g. `brand-name-horizontal.svg`, `brand-name-symbol.svg`, `brand-name-one-color.svg`, `brand-name-reversed.svg`. Make only the versions the user needs, not a full set "for completeness". (One-color and reversed only when asked or when production requires them.)

## 2. Unit X and assembly

1. **One unit: X = cap height of the wordmark.** Every size and distance is a multiple of X, so the assembly scales as one block and the rules fit in a small table.
2. **Size by visual weight, not by frame.** A symbol with a fine tip must be taller than the cap height to stand beside a heavy wordmark (about 1.25-1.5X in the horizontal lockup). In the stacked lockup, the symbol's width matches the wordmark measured between its two visible ends (section 4), not the wordmark's frame.
3. **Spacing from features, not frames.** Find what really faces what: a tip, a corner, the slanted edge of the first letter. For a slanted first letter, measure the gap horizontally from the symbol's tip to the slanted edge (one stroke width is a good value); let the frames fall where they fall, even if they come out 0.16X apart.
4. **Alignment guides from the lettering.** Slanted lettering looks narrower than its frame: the two visible ends are the vertical lines through the top-left corner of the first letter and the bottom-right corner of the last. Centre and fit between those two lines.
5. **Plate from the lettering.** The sides of a plate follow the letter slant exactly; padding and corner radius are multiples of X (padding 0.4-0.5X).
6. The starting values above (1.25-1.5X; 0.5X; 0.4-0.5X) are **starting points**; settle them by eye on the real assembly and have the user approve.
7. Every assembly uses **the same approved SVG parts**; never redraw the symbol or wordmark for an assembly. Assemble by placing groups next to each other with transforms; the multiples of X and the guide lines are stated once, in a comment at the top of the file.
8. **Guide sheet:** an accompanying image showing the unit X, extension lines and multiple labels (1.4X, 0.5X). A label like 0.47X is an unresolved decision showing: settle or round it before delivery.

## 3. Text in an assembly

- Text in the file must be **outlines**, not live text depending on an installed font. The user does this in Illustrator (Create Outlines) or Figma (Outline/Flatten). Do not promise that live-text files display correctly on other machines.
- Slanted lettering: see `redraw-to-vector.md` section 8; measure X on the already-slanted version (height is unchanged).
- A new logo's font must support the language's diacritics (`new-logo-concepts.md` section 5).

## 4. One-color and reversed

- **One color:** one solid value chosen by the user (or the logo's main color). Only change the fill value in the vector file. Do not turn solids into holes, add cut-outs or masks, change the fill rule, or convert strokes to shapes to hold contrast. If overlapping same-colored parts merge into one block, tell the user; geometric (topology) changes need separate approval.
- **Reversed:** light on dark; colors inverted; check on a real dark background and on a dark photo.
- Which to use: light backgrounds use the full-color or a dark one-color version; dark backgrounds use the reversed version; embossing, foil and one-color printing use the one-color version, **not** the multi-color one; busy photos use the wordmark on a plate.
- A one-color version of a client's logo that has no vector file yet: not yet. Redraw as vector (Route B) and get it approved before changing colors.

## 5. Clear space and minimum size

- **Clear space:** the minimum empty area around the logo where nothing may intrude. Suggested default: one stroke of the wordmark or 0.5X, whichever is larger. Mark it "suggested, inferred by me" when the client has no rule; copy the official rule when they have one.
- **Minimum size:** **find it by testing, not by guessing.** Run `check-logo.mjs render` (it prints the smallest computed size and writes a combined sheet), assemble the lockup at progressively smaller sizes until the thinnest gap closes up, and report the value you saw (e.g. a gap of 8 in a cap height of 152 closes around a cap height of 16 px). Report two separate numbers: digital (px) and print (mm); for print, test with a real print, do not infer from the screen.
- **Small version for favicons:** only if the user approves; never strip detail from the main version on your own.
- Check two things: the smallest version is still clearly legible, and the clear space is the right multiple of X. If you could not view the real images, you may not say you checked.

## 6. Clean SVG files

- A group with an `id`; each part a `<path id>`; a `<title>`; an integer `viewBox` with the logo centred and even padding.
- No live text; no embedded raster images; no external fonts; no effects or gradients unless the logo has them by design.
- Test-open in Illustrator or Figma: you cannot do this yourself, so **ask the user to open it**, or write "not test-opened in Illustrator" in the report.
- Do not promise AI, EPS, PSD or native Figma files. SVG and PDF open in those apps, but fonts and layout may shift.
- PNG: export from Illustrator or Figma at the sizes needed, or render from Chrome with `check-logo.mjs render <file.svg> --sizes <sizes>` (see `self-check-toolkit.md`).

## 7. Delivery report

List of files (name, which version for which use), X in units, the multiples used, clear space and minimum size (seen or suggested), what was not checked, and what the user must approve or request changes on. For client delivery use the deep review level.
