---
name: image-brand-book
description: "Build brand books (brand guidelines) and logo mockups for any industry. Fast route: a 16:9 HTML/PDF book from an approved logo, colors and fonts. Full route: a 12-stage identity build from brief to delivery, each stage approved by the user. Mockups: place the logo on packaging, apparel, bags, signage, business cards (the logo is always the source file; text-bearing mockups are done in two steps). Colors in HEX/RGB with approximate CMYK, text contrast at least 4.5:1, fonts that support the target language's diacritics, three-role review. Use when the user says: brand book, brand guidelines, brand identity system, style guide, logo mockup, logo on packaging / apparel / bags / signage / business cards. Do NOT use for: creating or redrawing a logo (use image-logo); posters and text-heavy banners (use image-poster); product photos (use image-product-photo); brand voice (use writing-brand-voice); customer personas (use writing-customer-persona); building a website (use web-design)."
---

# Image Brand Book

This skill does three jobs: build a **brand book** (a guide to using a brand's logo, colors, type and imagery) from approved assets; build a **new identity** through several approved stages; and make **mockups** (simulated images of the logo on packaging, apparel, bags, signs, cards) so the owner and their client see the identity in the real world.

The test of a good book: someone who was not in the room (a printer, a freelance designer, a new hire) opens it and finds an answer in under 30 seconds, e.g. "which logo version goes on a black tote bag and what is the minimum size?" A beautiful book that cannot answer that is a failed book.

- Talk in plain language; explain trade terms in one sentence. Prompts for image models are written in English in code blocks. The book itself is written in the language the user chooses (ask once if unclear).
- Tell the user what you are doing step by step in one or two sentences. Hide nothing.

## Hard rules (they beat every reference file)

1. **The logo is the source file.** Never ask AI to redraw a logo to change color, size or background. New logos, vector redraws, horizontal/stacked/one-color/reversed versions and clear space are made with `image-logo` (Route C). The book only **uses** those files. A multi-color client logo stays multi-color; a one-color version exists only when approved.
2. **Approve each part separately, never bundled:** color, then logo, then type (then shapes, imagery, applications, the book). The user approves or requests changes per part; record each approval. If an approved part changes, list every page and mockup that depends on it, redo exactly those, and ask for re-approval; leave the rest alone.
3. **One generation at a time.** Each image-model call produces one image after the user confirms running it. Before every generation present four parts (see "Present before generating"). **Two failures of the same kind: stop** and offer different approaches.
4. **Do not invent.** No made-up figures, praise, clients, certifications, founding years, brand stories, product claims or prices. Health-adjacent products (cosmetics, skincare, food, supplements) are not written like medicine and never use before/after images. Never compute Pantone numbers. CMYK is always labelled "approximate; confirm on a printed proof". Every number in the book (color codes, contrast ratios, minimum sizes) comes from a measurement or check you ran; otherwise mark it "suggested, untested".
5. **Text must be readable:** normal text on its background at least **4.5:1**; large text (about 24 px regular or 19 px bold and up) at least **3:1**; body text on a paper color should aim for 7:1. A color that fails is used only for shapes, fields and logo backgrounds, and the book says so. How to calculate: `references/color.md` section 3.
6. **Fonts must support the target language's diacritics** whenever the book or its print pieces contain such text (Vietnamese, Polish, Turkish, etc.). Include a sample line with stacked accents so the real rendering is visible. Record each font's license; paid fonts only when the user holds the license and supplies the file. **Ask before downloading fonts.**
7. **Read customers from evidence, not age stereotypes.** Age tells you eyesight, channel and life stage; taste comes from the actual buyers. Deep personas: use `writing-customer-persona`. Voice: `writing-brand-voice`. This skill does not redo either.
8. **No empty words.** "Luxurious", "modern", "refined", "youthful" only appear with the concrete detail that creates that feel (e.g. "fine-stemmed serif, large size, wide margins"). Every rule in the book has a number, a unit, a file name, or a right-next-to-wrong picture.
9. **Say when files leave the machine; ask before downloading.** The first time in a session you upload a logo, image or palette to an outside service, say so in one sentence. Ask before downloading files (name, source, size). **Slide templates owned by others** (Google Slides, PowerPoint): do not use unless the right to use them is clear; ask.
10. **Ask with 2-4 options**, recommended option first and marked "(recommended)", one line per option on what it gains and loses. For permission to run something: confirm / not yet; for something to review: approve / needs changes.
11. Do not number images (`@Image N`); describe each input image by content. Do not name companies, designers or photographers as style references. Do not draw real people, children, or other brands' logos and products.
12. Do not create folders outside the area the user names; do not install tools without telling the user where they will write.

## Choosing a route

Read the request and any files first. If ambiguous, ask with options.

| Route | When | References |
|---|---|---|
| **1. Fast** | an approved vector logo, colors and fonts exist; a compact guide is needed | `references/fast-route.md`, `references/book-pages.md` |
| **2. Full** | new brand, or rebuild of an identity, with imagery, packaging, applications | `references/full-route.md` plus the file for each stage |
| **3. Mockup** | place an approved logo on packaging, apparel, bags, signs, cards, cups, vehicles | `references/mockups.md` |
| **Revise an old book** | a book exists, one part changes | read the old book, reopen only the changed part, keep the rest |

Routes chain: `image-logo` → Route 1 → Route 3 (mockups go into the Applications page). If no vector logo exists, stop and send the user to `image-logo` first. If colors or fonts are not approved and the user wants speed, do exactly the missing part (stage 5 or 7 of Route 2), approve it separately, then return to Route 1.

## Route 1. Fast: from approved assets to a 16:9 book

Details: `references/fast-route.md`. Sequence:

1. **Check the inputs.** Open the real logo file: what the lettering reads, which versions exist (horizontal, stacked, symbol, wordmark), one-color or multi-color, text outlined or not. Colors: the HEX codes given. Fonts: name, file, license. Missing logo versions are exported with `image-logo`, never drawn here.
2. **Ask the gaps in one round** (up to 4 questions): book language; whether the client already has clear-space and minimum-size rules; whether the book needs imagery and application pages; the layout direction (if none, propose 2-3 directions that differ in color use, type scale and page rhythm, not just one color).
3. **Check color** (`references/color.md`): HEX, RGB, approximate CMYK, contrast ratio of each text/background pair. Tell the user which colors cannot carry text.
4. **Build the book** as HTML/CSS, 16:9, 1920 × 1080 px pages; page list in `references/book-pages.md` section 1. Logo rules and measurements come from `image-logo`; existing client rules are copied exactly.
5. **View every page** at reading size plus an overview sheet of all pages. Fix overflow, contrast and misplaced logos.
6. **Approve in parts:** Logo page, then Color, then Type, then the whole book. Run the three-role review (`references/review.md`), then print to PDF.
7. **Deliver:** PDF, a single self-contained HTML file that opens offline, folders for logo / color / fonts with licenses, and a list of "could not verify" items.

## Route 2. Full: 12 stages, each approved by the user

Details: `references/full-route.md`. These are options for a new identity, not a mandatory interview: skip anything already known or when the user says "you decide".

| # | Stage | What the user approves | Reference |
|---|---|---|---|
| 1 | Brief | a 10-line brief | `full-route.md` §1 |
| 2 | Customer | an 8-line audience reading | `audience-reading.md`, `industry-notes.md` |
| 3 | Direction | 2-3 directions, each: cover, color/type page, one application | `full-route.md` §3 |
| 4 | Logo | hand off to `image-logo`; receive approved files | `full-route.md` §4 |
| 5 | Color | Color page and Color-in-use page | `color.md` |
| 6 | Shapes | Shapes page (together with type) | `shapes-and-photography.md` §1 |
| 7 | Type | Fonts page and Type-in-use page | `typography.md` |
| 8 | Imagery | a 4-line photo direction; real photos or a shot list | `shapes-and-photography.md` §2 |
| 9 | Applications | 2-4 places the brand appears most | `book-pages.md` §4, `mockups.md` |
| 10 | Book | the full book and an overview sheet | `book-pages.md` |
| 11 | Review | three review sheets: legal, design, editorial | `review.md` |
| 12 | Delivery | the file package and the "could not verify" list | `full-route.md` §12 |

Order when the logo is new: **color approved first, logo second, type last** (as in `image-logo`). Each stage shows page images for approval; never approve from a text description.

## Route 3. Logo mockups

Details: `references/mockups.md`. Brand-identity mockups (packaging, labels, apparel, bags, signs, cards, cups, vehicles) live here; mockups of posters on walls or banners on screens belong to `image-poster`.

1. **You need an approved logo** (a transparent PNG as model input; SVGs are not fed to models). Colors are needed when the mockup decides object color; fonts when the mockup has readable text.
2. **Ask with options:** which object, aspect ratio (1:1, 3:4, 4:3, 16:9, 9:16), material and print method (screen print, embroidery, emboss, foil, label), readable text or not, whether the user has a photo of the real object.
3. **Choose how the logo is placed** (`mockups.md` §2):
   - Flat, front-facing surfaces (business cards, flat signs, box front): **prefer compositing by hand in Photoshop** from the source file (Smart Object, Perspective Warp). You build the blank-surface scene; the user composites. Exact to the stroke.
   - Logo must wrap an object (wrinkled fabric, curved bottle, emboss, foil): the model draws it using a locked placement block, then inspect closely.
   - Emboss, foil, engraving, one-color printing: use the **one-color** logo version, never the multi-color one.
4. **Mockups with readable text take two steps**, each with its own go-ahead: (1) build the scene with the target surface left blank; the user approves; (2) add the logo and the exact text onto the approved scene with a text-capable model, keeping everything else. Accented text: check each character; long text is composited by hand.
5. **Inspect and report** against the mockup checklist; a wrong logo is a serious defect, not "close enough". Only approved mockups go into the book.

## Present before generating (mandatory, every credit-spending model call)

One message with four parts:

1. **What I understand:** one or two sentences: route, object, which logo version (color/black/white), what you chose yourself.
2. **The full prompt** in a code block (paste it whole even if unchanged).
3. **Parameters:** model (verify availability on the platform at that moment), aspect ratio, resolution, credit cost from the platform's estimate, and a line **"Input images: [image] used for [what]"** (or "no input images").
4. **A confirm step:** ask the user to confirm running it, naming what will be created and its cost. Do not switch on free/unlimited modes unless asked.

Work that costs no credits (building HTML, checking color) needs no confirmation but you still say beforehand what you will do; if you run commands on the user's machine (Chrome print-to-PDF, page screenshots), say what the command does first.

## Models (verify before presenting)

| Job | Suggested model | Notes |
|---|---|---|
| Mockup scenes, product images from a reference photo, recolor one item | Seedream (current version) | good default for mockups; check the platform's model list first |
| Step 2 of text mockups, logo on a surface | GPT Image (current version) | only for step 2; test accented text before relying on it |
| People (choosing a person) | Higgsfield Soul | adults only; consistent faces across images: `video-character-sheet` |
| Backgrounds without people | Soul Cinema or similar | |
| Shapes, vector patterns | a vector-capable model such as Recraft | logo symbols themselves belong to `image-logo` |
| Building the book, color and type pages | no model | write HTML/CSS with real fonts; AI does not draw text in the book |

## Building the book on the user's machine

- **Build:** write HTML/CSS in place in the project folder the user names: each page is a 1920 × 1080 px block, page size declared with `@page`.
- **Print to PDF:** the user opens the HTML in Chrome, Ctrl+P, "Save as PDF", margins "None", enable "Background graphics" (page size is preset); or you run Chrome headless (`--headless --print-to-pdf`) after telling the user; or use `puppeteer-core` (`npm install puppeteer-core`).
- **Page screenshots for review:** same `puppeteer-core`, one image per page plus an overview sheet.
- **Contrast check:** formula in `references/color.md` §3; or Chrome DevTools or a Figma plugin.
- Always open the new PDF and look: a previous successful build does not prove the new one is right.

## Related skills

- New logo, vector redraw, horizontal/stacked/one-color/reversed versions, clear space by X: `image-logo`.
- Deep customer personas: `writing-customer-persona`. Voice and the Voice page: `writing-brand-voice`.
- Product photography for the Product page: `image-product-photo`.
- Posters, banners, posts with text in the brand's style: `image-poster`. A real website: `web-design`.
- Vague ideas: `thinking-idea-brief`.

## Do not use when

- Drawing, creating, vectorizing or recoloring a logo → `image-logo`. The book only uses existing files.
- Posters, banners, carousels, price lists; wall-poster and screen mockups → `image-poster`.
- Single product photos or product ads → `image-product-photo`.
- A real website (the Applications page draws one screen to illustrate rules) → `web-design`.
- Only brand voice or only a customer portrait → the two skills above.
- Slide decks that are not brand books: no dedicated skill; say so.

## Self-check before delivering

- Logos in the book and mockups are the approved source files; none was redrawn by AI; multi-color logos stay multi-color.
- Color, logo and type were approved separately (and other stages in Route 2); no bundled approvals.
- Every color code and contrast ratio in the book matches the check; CMYK is labelled approximate; no invented Pantone; no text/background pair under 4.5:1 is marked for normal text.
- Fonts support the diacritics (sample line included) and licenses are recorded; no text under 16 px except deliberate small specimens.
- No placeholder `[...]` left; no invented figures, praise or certifications; no empty-word adjectives without detail.
- Three-role review done, with a "could not verify" section; mockups: one at a time, four-part presentation done, logo inspected.
- Book for a client: deep review level.

## Examples

**Good 1.** User sends a logo SVG (horizontal and symbol), 4 color codes and a font for a face-wash brand and says "make a compact brand book". Right: Route 1; open the real logo (outlined text, 2 versions), ask with options for book language and whether the client has clear-space rules; check color, report "the pink only carries large text (3.2:1)"; build 14 16:9 pages with a Color page showing HEX/RGB and "approximate CMYK"; ask for approval of the Logo page, then Color, then Type separately; run the three-role review; deliver PDF, HTML, asset folders and a "could not verify: trademark search, real printed color" section.

**Good 2.** User: "Put the logo on a kraft paper bag for the client to see." Right: ask aspect ratio and whether readable text is needed; choose the black logo version (light kraft); say "the logo will be sent to the image platform's servers"; present four parts for **one** scene (English prompt with a placement-lock block, cost, "Input images: black logo, transparent background, used for the mark's shape") with a confirm step; inspect the logo; because the bag face is flat, suggest the user composite it by hand in Photoshop for stroke-exact accuracy.

**Bad 1.** User: "Make a brand book for my bakery." You choose colors and fonts yourself, generate 3 mockups at once, write the cover "A luxurious, modern brand, founded in 2015, trusted by 10,000 customers", and ask for approval of the whole book in one go.
Why it is wrong: bundled approval; several generations without presenting; invented year and customer count; empty words with no detail. Right: Route 2, brief and audience reading first; color, logo, type approved separately; each mockup its own go-ahead; write only what the user provided.

## Credits

Ideas adapted (rewritten in new words; no code, scripts or data copied) from a community brand-book skill of unknown authorship and license, and from the public Higgsfield brand-asset-creation workflow (staged identity building, locked brand block for prompts, two-step text mockups). The industry notes, palettes and font pairings are original starting points to be verified against real markets and licenses.
