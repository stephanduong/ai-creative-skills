# Garment and accessory sheet, 2-3 panels (type 12)

One 16:9 image that shows an item the way a shop would lay it out: the front flat, the back, and a close-up
of the label or print, side by side on white. The item is **designed from text**; the only image attached
is the brand's **logo file**. The finished sheet then serves as the garment reference for model images
(type 4) and for video.

Why one image with several panels instead of three images: the model draws the same item in every panel,
so the sides match.

If the item already exists and the user has photos, use type 1 (studio) or `four-angle-sheet.md`; do not
redesign it.

## Step 1. A short intro (first time in a session)

Four or five plain lines: you will produce one 16:9 image per item (front, back, label close-up on
white); you need the logo files (symbol and wordmark as separate files, black on white) and the list of
items; each generation is one image and costs credits, so you run it only after the user says go; the logo
files will be uploaded to the image service.

## Step 2. Grouped questions (max 4, your recommended option first)

If the logo file is missing, ask for it first with one question and wait: without seeing the logo, nothing
can be decided. Then ask whatever the user's message did not answer:

1. **Which items?** hoodie / tee or long-sleeve / trousers or shorts / jacket (multiple choice; the user
   can add hats, bags, shoes).
2. **Colour?** You choose (Recommended) / brand colour / deep neutrals (black, grey, off-white) / bright
   colours.
3. **Where does the logo go?** You choose (Recommended) / large on the chest / large on the back + small
   on the chest / small and discreet.
4. **What do you need?** Prompt only (Recommended when unsure) / prompt and generate the image (costs
   credits).

If the message is already complete ("black hoodie, large logo on the back, prompt only"), just ask for the
files. If the user says "you decide everything", just ask for the files. After asking, recap in two or
three lines ("Making: hoodie and shorts; colours my choice; large back logo; prompt and images"), then
present with the four-part rule.

## Step 3. What you decide (and report in one line)

Fit, fabric, wash, colour, which mark goes where, print technique. Good defaults:

- One large graphic + at most two small ones per item. The large graphic sits on the widest unbroken fabric
  panel: the chest of a pullover; the back of a zip or placket garment (the front is split); one trouser
  leg. Leave the other side plain.
- A small black woven label inside the back neck (or rear waistband), wordmark woven in white: visible at
  the open neck in the front panel, hidden in the back panel, fills the close-up panel.
- Print the stacked lockup (symbol + wordmark) only when a ready-made lockup file exists; never ask the
  model to combine the marks itself.

## Logo files

- One mark per file, black on white, large (about 2000 px wide): the symbol alone, the wordmark alone, and
  a lockup file only if you print the lockup.
- Open and look at the files before you write: the prompt must say what to keep, which depends on the logo
  (an italic wordmark: say italic; a symbol with points, notches or direction: say so).
- Do not attach photos of other clothing: the model copies them. A logo cropped from a photo comes out
  warped: ask for a clean file.
- **Name the files in words, not `@Image N`:** "the attached wordmark file", "the attached icon file",
  "the attached stacked lockup file". Keep that naming for the whole set.

## Settings

| | |
|---|---|
| Model | Seedream 5.x (`seedream_5_5` on Higgsfield), as seen at time of writing; recheck when tools change. Any model that accepts reference images and holds text well will do |
| Size | 16:9, 4K (the close-up panel needs pixels) |
| Reference images | only the logo files |
| Model's background option | automatic or opaque; the white comes from the prompt |
| Per generation | one image. To try another colourway: one presentation, one confirmation each |

Before the first call, look at the model with the platform's model list (reference-image roles and
allowed sizes differ between models).

**No image tool available in the session:** say one line ("I can't generate images here; I'll give you the
prompt and the steps"), then give the steps: open an image generator, choose Seedream 5.x (otherwise the
strongest model that accepts reference images), set 16:9 and the highest resolution, attach the logo
files and nothing else, paste the prompt, generate. Ask the user to send the result so you can check it
and write a fix. If the tool does not accept reference images, say so plainly: the logo will be invented;
this method needs a tool that takes references. Do not say a prompt "works" until you have seen an image.

## Step 4. The five-block prompt (in order)

The square-bracket block names and the `<…>` slots are for you; do not leave them in the prompt. Separate
blocks with a blank line. Short lead-ins ("Front:", "Back:", "Label:") and capitalised panel headings stay
in the prompt (they tell the model which sentence belongs to which panel). Write sentences, not keyword
strings.

```
[1 FRAME]
Create a photorealistic 16:9 landscape e-commerce garment sheet for one <BRAND> <piece>, with exactly
three equal-width panels on one continuous flat pure white (#FFFFFF) background. Left: the complete
front as a straight overhead flat lay. Centre: the complete back of the same garment at the same scale,
aligned with the front. Right: a sharp close-up of <the woven label / the print / the patch>, entirely
visible and in focus. Every margin and the gaps between panels stay flat pure white, with no gradient,
texture, vignette or cast shadow; shading stays on the fabric. The whole garment, including <sleeves,
hood, both hems>, fits inside both full views. Fabric, finish and colour match across all panels. No
models, props, captions, borders or panel dividers.

[2 GARMENT]
Design a <fit> <piece> from this description alone, in <fabric and weight> with <finish>. <Cut and
construction: shoulders, sleeves, collar or hood, cuffs, hem, pockets, closures.> <Where the wash or
creases show.>

[3 ARTWORK]
The attached wordmark file is the exact <BRAND> wordmark; the attached icon file is the exact <BRAND>
icon. Use them as artwork only and ignore their white backgrounds.
Front: print the <mark> from the <file> in the ink colour named in the colorway, <placement>, spanning
about <NN>% of the <body / leg / cuff> width, as <technique>. Keep its exact <what the mark is made of>.
<Second graphic: which mark, where, how big, same ink.>
Back: <plain / the one large graphic>.
Label: one small black woven label stitched inside the <back neckline / rear waistband>, with the
wordmark from the wordmark file woven in white. It is the only label on the garment.
The <BRAND> wordmark is the only visible text. No <care labels, hang tags, side-seam tabs, badges,
numbers, underlines>.

[4 PANEL NOTES — only when a panel needs its own rule]
LEFT PANEL — FRONT. <…>
CENTRE PANEL — BACK. <…>
RIGHT PANEL — CLOSE-UP. <…>

[5 COLORWAY — last line, the only line that changes between colour variants]
Colorway: <body colour and wash>, <ink colour>, <hardware or trim>.
```

**Name no colour anywhere above the last line.** The fabric block states only material and wash; the logo
block says "in the ink colour named in the colorway"; colour appears only on the Colorway line, so a
colour change never contradicts the earlier paragraphs.

Length: usually 2000-3000 characters. Under about 1200 characters the model fills the gaps itself: write
more.

### Rules for the artwork block (each from a past failure)

- **Left and right:** state by the wearer, with the viewer's side in brackets: "on the wearer's right
  thigh (viewer left)". The brackets are only right for the front panel; on the back the wearer's right is
  the viewer's right, so centre back graphics or restate the side.
- **Size:** as a proportion of a part of the item: "about 75% of the body width", "a quarter of the cuff
  width". Not "large" or "small".
- **"Exact" and what to keep:** for a wordmark keep letterforms, spacing, proportions (and slant if any);
  for a symbol keep the outline, proportions (and points, notches, direction if any). A mark with
  direction or asymmetry, or one that appears on both sides (shoes, two pockets): add "in its supplied
  orientation, without mirroring it".
- **Text running down a sleeve or trouser leg:** "as one continuous graphic rotated 90° clockwise, the
  first letter nearest the waistband; the letters are not stacked or turned one by one".
- **Avoid seams, zips, pockets:** "inside its fabric panel, with a clear margin from the seams".
- **Name the technique:** matte screen print, cracked plastisol, satin-stitch embroidery, debossed
  leather patch, woven label, rubber patch, reflective transfer, jacquard knit.
- **Count the graphics** when a face has more than one: "the front carries exactly two graphics: …".

### Panel notes (only when needed)

- **Plain back** (the model often copies the front print to the back, especially on trousers): "CENTRE
  PANEL — TRUE BACK, NO GRAPHICS. The front prints face down and are completely hidden. No ink, letters,
  icons, bleed-through or wrap-around at the side edges."
- **Large graphic on a hooded back:** "the hood lies up and flat so it cannot cover the artwork".
- **Print on a quilted jacket:** "one continuous transfer aligned across the quilted sections, not split
  into segments".
- **Close-up panel:** name the exact object and "the entire label and all <n> letters in sharp focus"; the
  close-up is filled with fabric.

### Exclusions

Close the frame and artwork blocks with the things the model likes to add for this kind of item: care
labels, side-seam tabs, hang tags; a second label; captions, borders; around a print: circles, stamps,
badges, numbers, underlines, rules; knit hats: pom-poms, cords, tassels; anything that looks like another
brand's logo. The sentence "The <BRAND> wordmark is the only visible text" blocks most of this.

## Other sheet formats

| Item | Panels |
|---|---|
| Tee whose point is the chest print | two panels: front flat, print close-up. Write "exactly two panels, no back view, no third panel" |
| Trousers, shorts | three panels; the close-up is the waistband label or leather patch. Almost always needs the plain-back note |
| Jackets, puffers | three panels, zipped closed. With a hood: hood laid flat. With a collar: folded down so it does not cover the back graphic. Large graphic on the back. State which parts are which fabric |
| Knit hats, caps | three panels: straight front, straight back, embroidery close-up. List what a plain hat does not have |
| Bags | two or three panels: front three-quarter, back three-quarter, logo close-up; "strap arranged so it leaves the front graphic clear" |
| Shoes | a pair seen from above lying on the inner side, or a pair at three-quarter, one side view, a logo close-up. One logo per outer face, "without mirroring it" |

Items that do not lie flat: replace "overhead flat lay" with the angle name ("front three-quarter product
view from a shallow angle"); keep everything else.

## Step 5. Check each sheet (view at full size)

Passes when all eight hold:

1. The right number of panels, in the right order.
2. One flat white background, no shadow under the item, no divider between panels.
3. The same item in every panel: colour, wash, cuffs, pockets.
4. The logo matches the file: every point, notch and letter, the slant, not flipped.
5. Nothing added: no stray text, labels, numbers, badges or rules.
6. The back is as requested: plain, or exactly one graphic, whole and uncovered.
7. The label exists, is legible, and is the only label.
8. Nothing cropped: sleeves, hood, both hems.

These eight fold into the three general criteria: (1) correct logo = points 4, 7; (2) free of AI errors =
points 2, 5, 8; (3) matches the brief = points 1, 3, 6. **A wrong logo is not "close enough"**: it makes
the image useless for the brand.

## Step 6. Fix with one sentence, do not rewrite the prompt

Add or sharpen **one sentence in its own block**, then present again (the limits still apply: 3
submissions; two failures on the same error means stop).

| The image has | Add this sentence |
|---|---|
| Four panels, or no back view | "exactly three equal-width panels" at the start, with the left-to-right order |
| Grey floor, soft shadows, divider lines | "every margin and gutter is flat pure white; no cast or contact shadows; no panel dividers" |
| Front print also appears on the back | the plain-back note above |
| Text down a trouser leg stacked or turned letter by letter | "one continuous graphic rotated 90° clockwise; the letters are not stacked or turned one by one" |
| Print over seams or pockets | "entirely within its fabric panel, with a generous margin from the seams"; technical garments: "seams and zips run away from the printed area" |
| Logo on the wrong side | the wearer's side with the viewer's side in brackets |
| Symbol flipped | "in its supplied orientation, without mirroring it" |
| Stamps, numbers, underlines around the logo | "the print consists of exactly <n> elements: …" and add the stray things to the exclusions |
| Care label, side-seam tabs | "the black woven neck label is the only garment label; side seams, cuffs and hem carry no tags" |
| Hood covering the back graphic | "the hood lies up and flat so it cannot cover the artwork" |
| Logo split by quilting cells | "one continuous transfer aligned across the quilted sections, not split into segments" |
| Close-up shows another label or part of it | name that label again: "the entire label and all <n> letters" |
| Colour differs between panels | "fabric, wash and colour match across all panels" at the end of the frame block |
| Logo blurred, redrawn or misspelt in every run | the fault is in the file: ask for a larger, cleaner, black-on-white file, one mark each |

## Handover

For each item: one or two lines on what you decided; the prompt in a code block; three other Colorway
lines to swap in (each is its own presentation and confirmation if the user wants to generate); a settings
line (model, 16:9, 4K); the list of logo files and each file's role. If you have an image, say which sheet
passes the eight points. When the user picks a sheet, remind them: that sheet is now the garment
reference for model images (type 4): attach it and describe only the person, pose and place.
