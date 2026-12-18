# Route 3. Logo mockups on objects

A mockup is a composed image showing the logo on packaging, labels, apparel, bags, signs, business cards, cups, vehicles... so the owner and the client believe the identity lives in the real world. A mockup is a **flat image**, not a print file. If an editable print file is needed (label, box face, garment artwork, sign), build the print file first (§6), mockup second.

Boundary: mockups of posters on walls, banners on screens and promotion boards belong to `text-heavy-poster`. Identity mockups are here.

## 1. What you need first

- **An approved logo** (from `logo-design`): a transparent PNG to feed the model (models do not take SVG). Use exactly one file for the whole set; do not swap in a newer or redrawn version.
- **Colors** approved when the mockup decides object color. **Fonts** approved when the mockup has readable text.
- **Aspect ratio:** ask first if not given (1:1, 3:4, 4:3, 16:9, 9:16; check against the model's list). A set of mockups shares one ratio unless split on purpose.
- **An idea for each mockup:** each mockup has a staging idea tied to this brand and industry (an object people in the trade really use, a material, a frame taken from the user's reference photos). "Put the logo on any object" is not an idea. Do not recreate the exact scene, layout or branded object of a reference photo.

Ask with options (up to 4 questions): which object; ratio; material and process (print, embroidery, emboss, foil, engraving, sticker); readable text or not; whether the user has a photo of the real object to use as background.

## 2. Choose how the logo is placed

| Surface | Recommended | Why |
|---|---|---|
| Flat, front-facing (business cards, flat signs, box front, screens) | **You build the blank-surface scene, the user composites by hand in Photoshop** from the source file (Smart Object; Edit > Transform > Perspective or Perspective Warp; Multiply blend mode for paper and kraft) | exact to the stroke, no second generation |
| Must wrap the object: wrinkled fabric, curved bottle, folded bag, emboss, foil, engraving, reflections | the model draws it using a locked placement block (§4), then inspect closely | hand-compositing struggles with folds and metallic light |
| The user sends a photo of the real object | the real photo is the background; change only the target surface | keeps the camera, light, folds and shadows |

Deterministic compositing with a script (placing at exact size and position by code) only with the user's agreement and after you say what the command does; do not write compositing code on the user's machine without asking.

## 3. Choose the logo version for the material

- **Full-color version:** a plain surface and a process that prints multiple colors accurately.
- **Black one-color version:** light kraft, natural cardboard, light fabric, stamps, dark-ink screen print, engraving, uncoated light paper.
- **White (reversed) version:** dark paper, dark boxes, dark fabric, light-ink screen print, dark signs.
- **Emboss, deboss, foil, laser engraving, one-color printing:** always the one-color version; never feed a multi-color version as the reference.
- If the needed one-color version does not exist yet: export it with `logo-design` Route C **after** the user confirms that mockup; do not prepare ahead; do not ask a model to recolor the logo.
- Record in "What I understand": which version and why it contrasts with the material. First upload of a logo to a service: say "the logo will be sent to the servers of [service]".

## 4. Prompt template (one step, no readable text)

Input images: the logo (one specific version); plus an approved product/artwork image if any. For a photo of a real object: object photo first, logo second. Refer to each image by content, never by number.

```
[ONE FINISHED BRAND MOCKUP]
<the exact object and where it lives; a believable setting for this trade; camera height and lens feel;
material; light direction and quality; composition; the single art-direction idea tied to this brand>

[THE LOGO — AUTHORITATIVE]
The supplied <full-colour / black / white> logo image is the approved mark. Keep its spelling, outline,
geometry, proportions, inner counters and colour exactly. Do not redraw, simplify, crop, stretch, outline
or add effects to it.

[PLACEMENT LOCK]
Surface: <exact panel, face or area of the object>.
Position: <alignment and location, e.g. centred horizontally on the front panel, upper third>.
Size: the logo spans about <NN%> of that surface's width, with at least <margin> of empty space around it.
Orientation: aligned to <edge / seam / baseline>; it follows the surface perspective without changing its proportions.
Colour: the supplied <variant> exactly, because <why it contrasts with this material>.

[HOW IT IS MADE]
<screen print / embroidery / blind emboss / foil / laser engraving / printed label>: show ink, thread or
relief behaving like the real process — following folds, grain, curvature, occlusion and reflections at a
plausible scale and within what the process can produce.

[AVOID]
No other logos, no letters or pseudo-text anywhere, no invented labels, no warped or floating print,
no unrelated props, no gradients or glows that are not in the brand palette, no plastic sheen on every
material, no marble-and-pedestal staging, no heavy bloom or haze.
```

"Put the logo on the bag" is not enough: the prompt needs the target surface, position, size, alignment, clear space, color version and process.

**Brand lock block** (build it once after color, logo and type are approved; copy it **verbatim** into every prompt of the same set, changing only content, format and layout):

```
[BRAND LOCK — DO NOT DEVIATE]
Brand spelling: <exact, with diacritics if any>
Logo: the supplied <variant> logo image, preserved exactly
Palette: <HEX and role, e.g. #0D6655 primary, #F4F7F6 ground>
Type character: <letter-shape description of the approved typefaces, only when text appears>
Shape language: <corner rule, line weight, the one graphic device>
Must keep: <fixed rules>
Never: <at least two forbidden treatments>
```

Each item in the block has a status in your notes: **locked** (given or approved by the user; do not change without asking), **proposed** (you filled the gap; editable), **not applicable**, **unknown** (never invented). If a missing value affects a paid generation, ask once; if it only affects layout details that can be fixed later, propose it and label it "proposed".

## 5. Mockups with readable text: two steps, each with its own go-ahead

Readable text includes: the brand name as text, a tagline, packaging labels, signs, product text, interface text.

1. **Step 1 (scene model):** build the scene at the same ratio with the target surface **left blank**: no logo, no text, no fake text, no invented graphics. The user approves or requests changes.
2. **Step 2 (text-capable model):** input images: the approved scene (keep everything) and the approved logo/artwork (take only the mark). The prompt keeps the camera, frame, object, light, material, folds, shadows, perspective and background unchanged; state the verbatim text, logo version, position, size, alignment, clear space, color and process. Same ratio as step 1.

```
[KEEP THE APPROVED SCENE]
The approved blank scene supplies everything — camera, crop, objects, light, shadows, materials, folds,
perspective, background. Change nothing except the target surface.

[APPLY TO THE TARGET SURFACE]
Logo: the supplied <variant> logo image, exact shape and colour, never redrawn.
Placement: <surface, position, size as % of surface width, alignment, clear space>.
Text, verbatim and nothing else:
  T1: "<exact text>"   (set in a <shape-of-letters description of the approved typeface>)
Render exactly these text elements and no other text anywhere in the image.
Process: <how it is printed or made, following the surface>.
```

Accented text: check each character and each accent in the output; long text, numbers and legal text: recommend the user composites by hand (Route C of `text-heavy-poster`).

## 6. Print files that accompany a mockup (when the user needs real production files)

- **Packaging, labels:** need box type and dimensions or a die line, material, print limits, exact product name, mandatory legal text, barcode, certifications (only if the client supplies them), information hierarchy, variants. Build editable SVG with live-editable text; keep fold lines, cut lines, bleed and safe area in a hidden layer shown only in a separate technical check. **Do not invent** product claims, ingredients, certifications, doses, nutrition, prices or legal text. For cosmetics and food, mandatory label text comes from the client or applicable regulations; you do not draft it.
- **Print color of packaging files:** an RGB SVG labelled "CMYK", or a CMYK table computed by formula, is **not** a color-managed CMYK print file. Without the printer's color profile (ICC) label it "provisional" and never "print-ready".
- **Printing on objects (apparel, bags, cups):** print area, process, object color, sizes, number of variants, exact text. One-color printing: use the one-color version exported by `logo-design`; do not invent cut-outs, masks or outlines to keep inner detail; if overlapping parts merge into one block, tell the user and ask before changing shapes. Follow the supplier's minimum line widths for embroidery and screen printing.
- **Signage:** sign type, environment, size, viewing distance, process and lighting, exact text and wayfinding, a photo of the facade. Do not invent destinations, sizes, safety information or fabrication specs. Legibility at that distance beats decoration.
- **Business cards, stationery:** name, title, phone, address supplied by the user; never fill in fake sample numbers.
Print files and mockups are delivered separately and approved separately.

## 7. Sets of mockups

Lock one base scene per mockup family; change only the application or object color; keep camera, light, material and layout where comparison matters; do not generate new people or scenes for each color. Each mockup still gets its own four-part presentation and go-ahead; the first must pass before the next is presented.

Review the whole set in one table, one row per mockup: `Mockup | Logo (version) | Color | Type | Shapes | Ratio | Status`. A difference without a reason recorded beforehand (e.g. "kraft uses the black version") is set drift: fix the drifting mockup, keep the good ones. Try small deterministic fixes (reposition the logo, correct one color code, fix text) before regenerating.

## 8. Inspect mockups (only if you can view the real image)

- The logo matches the source file: no misspelling, extra strokes, distortion or stray marks. A wrong logo is a serious defect.
- Correct color version with enough contrast against the material; correct position, size, alignment and clear space as in the prompt.
- The process follows folds, perspective and material; no floating relief, impossible reflections or repeated shapes.
- There is a staging idea tied to the brand; materials, props, light and place suit the industry; no random gradients, plastic gloss, glare, fake text, or generic marble-and-pedestal luxury.
- A photo of the user's real object: everything outside the target surface is unchanged; product and packaging proportions match the reference. Step 2 compared with step 1: only the logo/text changed. All mockups share one identity.
- State clearly that a mockup is an image, not an editable layered file.

If it fails: try again **once** with a tighter lock on placement, shape and color, same reference images (present four parts again). Second failure: stop, recommend hand-compositing in Photoshop or a different approach, ask with options. After inspection, the user approves before the mockup enters the book's Applications page.
