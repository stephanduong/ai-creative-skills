# Book pages, layout system, applications (stages 9 and 10)

Whoever opens the book (printer, outside designer, new hire) asks one question and must see the answer in under half a minute. So: one topic per page, picture first, a one-or-two-sentence rule, numbers in a list, mistakes beside the right way. Order by need: logo, color and type first because they are asked most. A real small-brand book runs about 10-28 pages; the common core is logo, color, type, then imagery and applications; roughly two thirds open with 2-4 short brand pages. Brand architecture, co-branding, legal terms and governance: leave out unless asked.

## 1. Page menu (drop pages that do not fit, add pages the brand needs, write every page for this brand)

| # | Page | Must contain | Skip when |
|---|---|---|---|
| 1 | Cover | the mark or a single word, composed for this brand; industry, version, date | never |
| 2 | Brand | the positioning line; three principles, each tied to one design decision | never (fast route: only if the user gives the line) |
| 3 | Customer | who buys, where they meet the brand, what each fact decides | fast route, or a brief that needs no strategy page |
| 4 | Voice | three traits, each a pair "we say / we don't say" written for this brand (from `brand-voice`) | the user wants a pure-visual book |
| 5 | Contents | every page after the cover with page number | under 12 pages |
| 6 | Logo | the main version, large | never |
| 7 | Versions | every version that has a real file, with file name and use | only one version exists |
| 8 | Construction | construction image and real measurements; if the client's logo is not measured, "Anatomy" without numbers | never when construction was built with tools |
| 9 | Clear space and minimum size | clear space in the logo's own unit; minimum size (width) drawn at true size | never |
| 10 | Logo on backgrounds | every permitted background with its logo version; rules on photos | never |
| 11 | Misuse | six mistakes this logo invites, built from the real file | never |
| 12 | Color | color swatches: role, HEX, RGB, approximate CMYK | never |
| 13 | Color in use | proportion bar; text pairs with ratios | never |
| 14 | Fonts | heading and body specimens in the brand's words, weights, license, fallback | never |
| 15 | Type in use | one real layout, each level: size, weight, tracking, leading | never |
| 16 | Shapes | shapes, pattern, lines, corners | the brand deliberately has none (say so on Fonts) |
| 17 | Imagery | a 4-line photo direction; three photos, or a shot list + "no photos yet" | never: a photographer must find the brief here |
| 18 | Product | the product from three sides; or the base image and angles; with no photos, flat-drawn label or box faces to scale, regions and sizes | service brands |
| 19 | On screen | the first screen on desktop and mobile | no digital applications |
| 20 | Feed and in hand | avatar, square post, story, one handheld object | never |
| 21 | Files | delivered files by name, version, date | never |

Pages often worth adding: **Packaging** or **Label** for food, beauty and skincare (label regions, what goes where, smallest text); **Small icon**; **Product-line colors**; **Motion** (two lines) for brands that live in video. Add or drop pages, then renumber and fix the contents.

## 2. Layout system (write the CSS in place, from these ideas)

- Each page is a 1920 × 1080 px block; `@page` declares 1920 × 1080 px, margin 0; background printing on.
- 12-column grid, outer margin about 96 px, gutter 24 px; a running header (brand name, chapter) and footer (version, page number like "07 / 21").
- **Three style layers:** fonts → book frame → the brand's colors and fonts placed **last** so they win. Brand variables: paper, ink, primary, accent, text-on-primary, text-on-accent, heading font, body font, mono font; optional: corner radius (one decision), secondary text, rule color, tint, dark page background.
- **Primary and accent do different jobs:** primary is the color page background, logo cell, avatar background; accent is used by direction.
- **Page backgrounds:** paper, tint, dark, primary; choose a deliberate rhythm (paper-led, dark, saturated, alternating) and record it.
- **Type scale:** fixed (body 16, 20, 24, 32, 44 px; headings about 56, 84, 132, 216, 360 px). **Nothing under 16 px** (pages are read on a laptop at about half size), except deliberate small specimens (an ingredient panel at true size) marked as such.
- A logo in a cell is centered whatever its shape; wide cells for construction images, narrow cells for small marks.
- The system is a floor, not a ceiling: change a page layout when the brand needs it; keep margins, running lines and the type scale so the book remains one piece.
- Downloaded fonts usually carry only letters, numbers and ordinary punctuation; arrows and math symbols fall back to another font: write them in words ("should", "about", "per"). Languages with diacritics: check every accented character renders in the intended font.

## 3. Writing in the book

- **Real content only.** Replace every `[...]` placeholder with a fact or delete the line. No lorem ipsum, no "tagline here".
- **Short:** a page reads in ten seconds; rules, numbers and reasons in a few words. Over about 120 words of prose per page (lists of numbers excluded) must be cut.
- **Specific:** every rule has a number, unit or example.
- **Plain:** written the way a careful designer writes to a printer. No brand poetry, no "we believe", no three adjectives in a row, no "where X meets Y", no em dashes in every sentence. No bare "luxurious", "modern" (hard rule 8).
- **Tie decisions to the customer** once or twice in the book ("type is large because it is read on a phone in a feed in two seconds"), not on every page.
- **The cover must be designed:** a mark cropped by the page edge, a word running full width, or a photo with a small logo. A small logo in the middle of an empty page is a template.
- Page rhythm: alternate functions (impress, explain, evidence, apply); avoid "small heading + equal boxes" throughout. Pages that teach logo use keep the logo intact; cropping the logo expressively belongs only on the cover or campaign pages and is not labelled as a permitted logo version.

## 4. Applications (stage 9)

Applications are where the user sees whether the identity works, and what readers copy. Choose by "where people meet the brand most" in the brief, built from the brand's real parts.

- **On screen:** the first screen of a website drawn with layout: the logo at its true small size, a heading in the heading font written for this buyer, one line, a button label, one image. Desktop and phone. A real website goes to `web-design-studio`; here just one screen to show the rules.
- **Feed:** avatar (the symbol on a brand-color background, not the whole logo stuffed into a circle), a square post, a vertical story, with the space where text may sit. Posts with real text: `text-heavy-poster`.
- **In hand:** **one** object the industry lives on: apparel = hang tag and neck label; beauty, food = a box face; coffee shop = a cup and menu head; services = business card or letterhead. One object done well, not six mockups.
- Draw in HTML/CSS with the real logo and photo files; or use photographic mockups (`mockups.md`) the user approved. Only use mockup images the user supplied or that are properly licensed, and record their origin. A presentation mockup is not proof that the product exists.

## 5. Building and checking the book (by hand against a list)

Before printing:
- [ ] Logo, color and type pages all exist; Misuse, Clear space, Customer, Files present or deliberately absent with a reason.
- [ ] Every page has a title; footer page numbers match real position and total; contents point to real pages.
- [ ] No `[...]`; no page over about 120 words of prose; a book under 10 or over 30 pages deserves a second look.
- [ ] At most 2 font families (3 with mono); no cliché phrases ("elevate", "seamless", "unlock", "journey", "game-changing", "where X meets Y", "more than just"); no emoji; no dense dashes.
- [ ] No Pantone numbers unless supplied; each image's origin recorded (supplied by the user, licensed, generated); nothing reading like customer praise or star ratings; the brand name appears in the book's text.
While building and printing:
- [ ] Fonts and images embedded in a single HTML file (opens offline); a file that cannot be found is reported, never silently dropped.
- [ ] Open the pages in Chrome: nothing overflows the page edge (except deliberate bleeds), no text under 14-16 px, every font loads (no fallback to a system font), no blank page, no character falls back to another font.
- [ ] The new PDF opens; its page count equals the HTML page count (extra pages mean something overflowed onto a new sheet); large images are reduced to 2400 px so the PDF stays light (over about 40 MB is heavy).
- [ ] Screenshot each page and an overview sheet; **view each image at full size yourself**: a machine will not notice a logo set slightly low, an odd caption, or a page that is simply washed out. The weakest page of a first draft is usually one filled straight from a template (logo on backgrounds, fonts): re-lay it out for this brand.
No Chrome available: the single HTML file is the deliverable; tell the user to print to PDF from any browser (page size is preset).

**Showing a stage before the book exists:** from stage 3 on, build each stage's pages as a separate file and screenshot them; those images are what the user approves; stage 10 assembles the approved pages in order.

## 6. The Files page and the package

List the delivered files by name: logo by role (SVG, PNG), color (code table, web color file), shapes, imagery (folder, count, true origin), fonts (family, where to download, license), the book (PDF, HTML), version and date, brand owner (only if the user supplies one). Compare the list to the actual delivery folder before sending.

## 7. PowerPoint version (PPTX)

Some workflows build a 7-page book (cover, idea, main logo, logo system, palette, fonts, mockups) from **someone else's slide template**. Do not use such a template unless the right to use it is clear. If the user wants a PPTX, ask with options: the user has a PPTX template of their own or the client's / you build a simple new PPTX following the pages in §1 / deliver PDF only. A PPTX does not reliably embed fonts: record the font names the recipient must install.
