# Shapes (stage 6) and imagery (stage 8)

## 1. Shapes: the graphic language

A logo, two fonts and five colors do not yet make a "look". What makes a brand recognizable when the logo is covered is its graphic language: the shapes it reuses, how it draws lines and rounds corners, its patterns, how it frames photos. A brand need not have patterns; if it has none, write on the Fonts page that "shapes are deliberately not used".

**Take shapes from the logo itself; do not invent decoration.** Lift 2-3 things:
- a **part:** the symbol's tip, the bowl of a letter, a counter, a dot, a notch;
- an **angle:** the slant of the lettering, the cut at a stroke end;
- a **ratio or radius:** stroke weight, corner radius, the aspect ratio of the symbol's frame;
- the **container:** the plate, circle or tag the logo sits in.

A wordmark-only logo has little to lift: take what is really there (its own detail, a stroke end, a counter, an angle). If you get one good shape, make one and say so; a second shape may come from the product's form (jar shape, label ratio, a seam line). Do not stretch shapes out of letters to fill a page. Accents in languages with diacritics are not the brand's shape unless the logo deliberately uses them.

Each shape gets a name the team uses ("needle", "tag") and a job.

| Item | Decide | The book shows |
|---|---|---|
| Shapes | 2-3 shapes, where they are used (photo frames, dividers, stickers, bullets), how many per layout at most | each shape in a cell, then in use |
| Pattern | one repeat built from one shape; its size; where allowed (lining, wrapping paper, story backgrounds), where not (under text) | one repeating tile |
| Lines | one thickness, in a unit tied to type (e.g. the stroke of body text at caption size); solid or dashed | a "lines and corners" cell |
| Corners | one decision for everything: square, one radius, or fully round; the radius is a number taken from somewhere (the logo's radius, a multiple of stroke) | the same cell |
| Icons | only if needed: built on one grid, one stroke weight; 5-6 the business really uses | one row |
| Photo frames | how photos are cropped and placed: full-bleed, in a shape, hairline border, corner cuts following the logo's angle | on the applications page |

Match the audience reading and industry: stickers, angled cuts, thick borders read young and loud; fine lines, lots of space, one small detail read quiet and expensive; soft radii and hand-drawn lines read warm; a visible grid and monospaced labels read technical. **One** language, not a mix.

**Drawing:** each shape is a small SVG in `shapes/` using approved color codes (`shape-1.svg`, `shape-2.svg`, `pattern.svg`, `lines-corners.svg`). Build from the logo's real coordinates when possible (copy the paths of that part; do not eyeball); whole numbers on a grid; the same stroke weight everywhere; choose the line-join style once. Logo assets default to flat color; expressive shapes may carry gradient, shadow or material only when the approved direction needs it, with the role stated and a flat usable version. Pattern tiles must repeat without visible seams: whatever touches one edge continues on the opposite edge. Shapes too complex for hand-written SVG: a vector-capable model (present four parts, one at a time), then check against the rules above.

**Signs of "machine-made" shapes:** blurry blobs, pale gradients, floating circles with no origin in the logo, thin-line icons in rounded squares, three corner radii on one page, the logo repeated as a 20% pattern, shapes crammed into every empty corner. A shape appears only where it has a job.

**Present:** the Shapes page together with the Fonts page; one line per shape: where in the logo it comes from, what it is for. Approve / needs changes.

## 2. Imagery: photo direction, real photos, generated photos

Images in the book are both a **direction** for later shoots and **evidence** that the identity works on real things. Plan images from the pages that need them, quote the price first, and keep **one look**.

**Order:** photos the user or client supplies first (if good enough, use them). If the user does not allow generation and has no photos: the Imagery page carries the photo direction + a shot list for the first shoot + a line "no photos yet"; the Product page draws labels and box faces flat and to scale. Never fake a product with blank rectangles.

**A 4-line photo direction** (write it before generating and copy those exact words into every prompt): who and how they stand; the place; the light (direction, hard or soft, time of day); the crop. A set where every image has a different kind of light looks like stock photography. Change the camera angle (close, full body, overhead, detail), not the look.

**List images per page** (a book typically needs 8-14): Imagery page (one main, one detail, one place; 3:4 and 9:16); Product (front, back, close-up, worn on a person for apparel; or the base image, a second angle, a detail when used with other goods; 3:4); On screen (a wide main with space for a headline, and a tall version; 16:9, 9:16); Feed and in-hand (square post, story; 1:1, 9:16); Logo on backgrounds and Misuse (one calm photo, one busy photo, reused from above). Ask only for ratios the model supports. Read the real pixel size of each image before laying out; shrink book versions to at most 2400 px on the long side so the PDF stays light.

**Present the list** (page, which image, model, ratio, total price) for the user to approve the plan; then **one image per four-part presentation and go-ahead**; the first image must pass before the next is presented. Report credits spent from the platform's transaction history, not from memory. If the platform blocks something for safety or quota reasons, do not work around it: tell the user.

**Product:** one object in every image. Make one **base image** per product, user-approved, then use it as the reference for every other angle. If a good photo exists, use it; for a rough photo, reshoot with a model using the real photo as reference (keep shape, proportions, color, material, seams, prints, logo and placement; plain grey background, even light, one soft shadow; no props, hands or extra text). With no photo, describe the product like a spec sheet (type, shape, material, exact color, every print and its placement, metal hardware, size hints) and supply the logo file as a reference so the mark is the real mark. Prompt template, AVOID block and material table: use those in `image-product-photo`. Brand text must be correct character by character; if the model misspells it, regenerate (present again); do not patch text by hand on the image and call it a model image.

**Apparel:** present each item the same way so the set reads as a collection: one three-panel image on grey (front, back, close-up of label or print), then a full-body image on a model. Use the apparel table of `image-product-photo`; the logo is the only reference image, the garment is described in words; trousers and shoes that are not the brand's stay plain, without labels.

**People:** adults only. Choose from the audience reading: the person in the image is the buyer or the person they want to stand next to. Describe each person once (age band, build, hair, skin tone, expression) and reuse the text verbatim. Choosing people: Soul, one portrait at a time; keeping one face across many images: `video-character-sheet`. Do not give generated people names, quotes, job titles or the role of "customer". Cosmetics and skincare: people appear as hands, shoulders, a resting face next to the product; do not generate "results" on skin, no before/after. Children: **do not generate**; use only photos the user supplies with consent.

**Places:** one world per brand: 3-4 places that belong together, one light. Describe place, time and light; no people (add people later with another model when needed). Then compose the scene: person, object and place as three reference images, each with a note on what is taken from it.

**Changing one thing in an existing photo** (another color of the same item, a label, a background, a product in hand): use the existing photo as the reference; say what to keep ("keep everything else exactly") before what to change. CHANGE / PRESERVE EXACTLY block: see `image-product-photo`.

**Inspect each image before it enters the book** (only if you can actually view it; otherwise say "not checked"):
- the product matches the base image: shape, color, text and logo placement;
- hands, face, teeth, fingers are right;
- no stray text, no recognizable logos or products of other brands, no resemblance to a real person;
- the image suits the page: empty areas are where text goes;
- the book marks which images are generated: one line on the Imagery page and in the file list. Photos the user took are not labelled generated.
