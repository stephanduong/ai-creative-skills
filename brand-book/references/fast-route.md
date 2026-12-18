# Route 1. Fast: from an approved logo, colors and fonts to a compact book

Use when the brand already has a vector logo, approved colors and fonts, and the user needs a compact, measured guide. Do **not** reopen positioning, redraw the logo or change approved colors. Build the book in HTML/CSS in place; do not depend on any outside script.

## 1. Check the inputs (before asking anything)

| Item | Check | If missing |
|---|---|---|
| Logo | open the real file: what the lettering reads and whether it is spelled right; which versions exist (horizontal, stacked, symbol, wordmark, reversed); one color or several; text already outlined; transparent background | export missing versions with `logo-design` Route C; if only a PNG exists, redraw as vector first (Route B) |
| Colors | HEX of each color, name, role (paper, ink, primary, accent, secondary) | no roles yet: propose roles, the user approves |
| Fonts | family name, file, license, whether it supports the needed diacritics | font lacks diacritics: say so now and propose a replacement (`typography.md`) |
| Existing rules | does the client already have an older book, clear-space or minimum-size rules? | if yes, copy the client's rules exactly; do not overwrite them with your own |

A wordmark-only logo still needs a **short form** for small square spaces (avatar, favicon, lid): initials, two letters, or a part of the wordmark with its own detail. The short form is a logo decision: make and approve it in `logo-design`, never crop it inside the book.

Multi-color logo: keep it multi-color; do not force one color to fit a layout. Do not invent a symbol for a wordmark-only logo.

## 2. Ask the gaps in one round (options, up to 4 questions)

1. Book language: the client's language / English / bilingual (recommended: whichever the book's readers use).
2. Scope: logo-color-type only (recommended when speed matters) / add imagery and application pages.
3. Layout direction, when none exists: build 2-3 directions of 4 pages each (cover, logo versions, color, large logo) for the user to pick. The three must differ in **color use, type scale and page rhythm**, not just one color.
4. Does the client already have clear-space and minimum-size rules (yes / no; if no, you propose and label them "suggested").

Do not re-ask what the user already answered. If they say "you decide", decide the layout and record it.

## 3. Three page-rhythm styles (pick by brand character)

| Style | Looks like | Fits |
|---|---|---|
| **Technical grid** | thin rules, medium headings, even monospaced labels, visible measurements | tech, clinical products, professional services |
| **Magazine** | large headings, generous white space, lead photography | fashion, home, food with strong photography |
| **Poster** | huge type, full-bleed color, pages that change background color | youth brands, streetwear, beverages |

One book uses one main style; pages may change background (paper, tint, dark, primary color) according to a declared rhythm.

## 4. Pages of the compact book (about 10-14)

| Page | Contains | Numbers from |
|---|---|---|
| Cover | very large symbol or full-width wordmark; "Brand Guidelines", version, month and year | |
| Brand on one page | 2-3 heading lines + one lead sentence + contents; **only if the user supplied the positioning line** | user's words |
| Logo | large horizontal version + 3 lines: what the symbol is, what the wordmark is, how the two sit together | `logo-design` |
| Logo versions | 4-6 cells: horizontal, stacked, symbol, wordmark, on light, on dark; each with file name and use | real files |
| Construction | construction image with measurements in X (X = cap height of the wordmark); if the client's logo is not measured, call it "Anatomy" and name the parts without numbers | `logo-design` Routes B/C |
| Lockups | horizontal, stacked, logo on plate: every distance in X | built values |
| Color | one strip per color: name, HEX, RGB, approximate CMYK, where it is used, the text color placed on it and the ratio | `color.md` |
| Type | big specimen using **a word from the brand** (not "Aa"), role of each font, license, fallback font | `typography.md` |
| Clear space and minimum size | clear space with X numbers; logo drawn at exact minimum size; which version to use below it | tested by actually shrinking |
| Logo on backgrounds | logo on each permitted color, on dark, rules on photos (use a plate when the photo is busy) | contrast checked |
| Misuse | 6-8 mistakes **this logo** is prone to, built from the real file, crossed out | see §5 |
| Closing page | the symbol and one word | |

Imagery, application and file-delivery pages come from `book-pages.md` when the scope is wider. A compact book makes no imagery or applications: never claim it does.

## 5. Misuse: pick the mistakes this logo invites

General mistakes to choose from (take 6-8, prefer those that suit the logo): stretched or squeezed; parts rearranged (symbol and wordmark swapped); symbol-to-wordmark proportion changed; outlined; colors outside the palette; light logo on a light background (or placed inside a shape when no light color exists); rotated; drop shadow, glow, gradient; placed over busy photography; intruding into the clear space. A slanted logo is often straightened and a two-part logo often split: prioritise those. For the "wrong color" example choose the color furthest from the palette so the error is obvious.

## 6. Writing in the book

- Every sentence is specific to this brand and has a number. "Use the symbol alone when the logo is under 24 px wide" beats "ensure legibility".
- Numbers in text must match the built numbers (clear space 0.5X means the sentence says 0.5X); change one, change both.
- Default values you propose (clear space, minimum size) are labelled "suggested" until approved or really tested.
- A book in a non-English language has every visible label in that language (page names, "Horizontal", "Stacked", "Symbol", "Wordmark", "On background", "Minimum size"). Leave no stray English labels.

## 7. View, approve, deliver

1. Screenshot each page and an overview sheet; inspect at reading size: overflowing text, contrast, logos fitting cells, rules consistent front to back.
2. Approve in parts: Logo (and Versions, Clear space) → Color → Type → whole book. Never bundled.
3. Three-role review (`review.md`).
4. Print to PDF and **open the real PDF**; the page count must equal the HTML page count. If printing fails, keep the old PDF and never call it the new one.
5. Deliver: PDF; one HTML file (fonts and images embedded, opens offline); folders for logo, color (code table), fonts (with license files where redistribution is allowed); the overview sheet; and the data file you built from, so it can be edited later.
