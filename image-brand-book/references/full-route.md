# Route 2. Full: 12 stages

Use for a new identity, a rebuild, or when imagery, packaging, applications, multi-color or wordmark-only logos are involved. Each stage ends with something the user **sees** (page images, a short table) and an approve / needs changes step. Do not move to the next stage until the previous is approved, unless the next does not depend on it.

Setup (once): the user names the project folder. Inside it you create: `brief.md`, `audience.md`, `direction.md`, `logo/`, `color/`, `type/`, `shapes/`, `photos/`, `pages/` (an image per stage), `book/`. Later stages read these files, not the whole conversation. If a tool is missing (no Chrome to print PDFs, no way to screenshot pages), say so at the start, not at the end.

## 1. Brief

At most **two rounds of at most 4 option-questions**; skip any question already answered. Each question has an "Other" answer.

Round 1:
1. Brand name and what it sells (typed). No name yet: you may propose one, labelled as a proposal; a web search for conflicts is not a trademark search.
2. Who buys (multi-select): students / young professionals / people starting families or businesses / middle-aged / older adults / parents buying for children / businesses / other.
3. Industry (single choice; see `industry-notes.md`).
4. Logo: exists (send the file) / exists but needs cleaning / none yet.

Round 2:
5. Feeling (max two): bold / quiet, elegant, premium / warm, friendly, handmade / clean, trustworthy / playful, colorful / technical, precise / "you propose" (then the 3 directions in stage 3 spread wide).
6. Where people meet the brand most (max two): phone feeds / marketplaces / own website / shelves and packaging / storefront and signs / documents and presentations.
7. What to keep or avoid: colors and fonts to keep / product photos supplied / nothing yet / things not to see.
8. Book: language; whether paid image generation is allowed (yes, ask the price each time / no, use only supplied photos).

Handling the answers:
- Write `brief.md` in about 10 lines.
- Several age groups chosen: ask which group must win first. A book "for everyone" is a book for no one.
- Parents buying for children: two readers (parents decide, the child must like it).
- A logo supplied: look at it now; its type is a fact the direction must live with or deliberately change.
- Apparel or physical products without photos: tell the user stage 8 must describe the product like a spec sheet first.
- No image generation and no photos: say in one line that the book will carry a photo direction and a shot list, labels and packaging drawn flat, and no photos. Never fake a product with rectangles.
- Do not ask here about budget, competitors or mission: competitors are researched in stage 2; the user can give a mission any time.

## 2. Customer and position

Read `audience-reading.md` (reading by evidence) and exactly one row of `industry-notes.md`. For an existing brand, confirm context rather than running a strategy workshop. Deep portraits: `writing-customer-persona` does them; this skill receives the result. Output an 8-line audience reading (template in `audience-reading.md` §5), approved until the user says "yes, that's the buyer".

## 3. Design direction

If the user already gave a concrete direction, skip. Otherwise build **2-3 directions**, each with **three real pages**: cover, one color-and-type page, one application suited to the industry (so the system is shown working, not just a mood board). Directions differ in type character, scale, image treatment, density and color structure. Three example directions (hints, not molds):

- **Bold graphic:** large type, full-bleed color, a confident one-color logo, a few strong shapes.
- **Editorial:** lead photography, strong type-scale contrast, a typeface pair with personality, varied density.
- **Precise system:** disciplined measurements, tight alignment, sharp type, tidy diagrams, one color or one material signature.

**One expressive point per direction:** expressive logo means quiet color and type; expressive color means simple logo and layout; expressive type means minimal accompanying graphics. Every proposal must trace to the brief (product fact, what the buyer wants, name, reference images). Ask "would this work unchanged for a different brand name?"; if yes, the direction is not specific yet.

Add a one-direction recommendation tied to the brief. Read the user's reference images as a system: note what is **visible** (cover layout, type size and weight, color relations, white space, photo treatment, grid, rhythm, applications) separately from what you **infer**. If a source cannot be opened, say "not viewed"; never guess from a name. Transfer the principles to this brand; do not copy another brand's logo or work. Record the chosen direction in `direction.md` (fonts, color roles, layout, photo treatment, a few rules that make the system recognizable).

## 4. Logo

Hand off to `image-logo`. Existing logo: keep it as is; check transparent background, clean outlines, legibility small; if cleaning, same idea with even strokes and gaps, with before/after side by side. No logo yet: Route A of that skill (color first). Choose the logo type on purpose:

- **Wordmark only:** short, new names that need to be remembered; most fashion, cosmetics and food start here. Needs a short form for small spaces.
- **Symbol + wordmark:** brands that live in small squares (app icon, avatar, woven label, zipper pull). The symbol must stand alone at 24 px.
- **Monogram:** long names with strong initials. **Mascot, emblem:** only when the industry and client need it (children, food, clubs).
- One logo, one idea. Checks: still itself in one color; still itself at 24 px; does not turn into a strange shape upside down; stands beside 3-4 competitors without resembling any; a web search of the name + "logo" finds nothing close in the same industry (and say it is **looking, not a trademark search**).

Receive from `image-logo` the approved files (named by role) and measurements in X, into `logo/`.

## 5. Color → `color.md`
## 6. Shapes → `shapes-and-photography.md` §1 (presented together with type)
## 7. Type → `typography.md`
## 8. Imagery → `shapes-and-photography.md` §2
## 9. Applications → `book-pages.md` §4 and `mockups.md`
## 10. Book → `book-pages.md`

From stage 3 on, build each stage's pages as a small HTML file (`pages/stage-N.html`) and screenshot them; the screenshots are what the user approves. Stage 10 assembles the approved pages in order into `book/book.html`.

## 11. Review → `review.md`

## 12. Delivery

- Package: PDF; one HTML file that opens offline; `logo/` (SVG + PNG by role); `color/` (code table, color file for the web); `shapes/` (SVG shapes and patterns); `photos/` (full-size images, with origin recorded); `fonts/` (open-license font files + license files; fonts the client bought are not redistributed without confirmation).
- Before packaging: move test versions and discarded options out of the delivery folder (into `options/`), keep only final files. The "Files" page in the book must match the package file names exactly.
- Packaging and deleting an old package: **ask before deleting** an earlier delivery folder.
- Hand-over note: three lines of review results; every "could not verify" item (usually: trademark search of the name, real printed color, every claim about the product); which images are generated; what is still missing. Never call untested work "passed".
- Keep the source files so the book can be edited later.
