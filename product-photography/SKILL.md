---
name: product-photography
description: "Write prompts for, and generate, AI product photos for any industry (skincare and cosmetics, fashion, accessories, food and drink, furniture, tech, homeware): studio packshots, lifestyle scenes, close-ups with hands, virtual models wearing or using the product, CGI concept shots, restyling an existing photo, Pinterest, banners, carousels and ad sets; a four-angle white-background reference sheet for video; 2-3 panel garment sheets. Keeps the product shape and label text faithful, fixes one thing at a time, and asks for a go-ahead before every generation. Use when the user says: product photo, white-background shot, packshot, lifestyle photo, model wearing it, concept shot, restyle this photo, holiday version of this product, carousel, ad set, four-angle shots, garment sheet, flat lay. Do NOT use for: posters where text is the main part (use `text-heavy-poster`), logos (use `logo-design`), identity mockups and brand books (use `brand-book`), video (use the video-prompt skills such as `single-shot-video-prompt`), or keeping one face across many images (use `character-sheet`)."
---

# AI product photography, any industry

Use this skill to write product-image prompts like an experienced commercial photographer, then (when the
user says go) generate exactly ONE image, check it, and fix one thing at a time. The product is always the
hero of the frame. Skincare is only one example among many: furniture, coffee, apparel, gadgets and
ceramics follow the same method.

- Talk to the user in their language. **Write prompts in English**, inside a code block. Text that must
  appear on the image keeps its original language, in quotation marks.
- When you finish, say you used the `product-photography` skill.

## Five hard rules (they beat every reference file)

1. **One image per confirmation.** No "3 variations by default", no "just do it without asking" mode. Each
   generation is one image, made after the user says go.
2. **Present before every generation** (even a small fix, an unchanged prompt, or "regenerate it"): one
   message with four parts, see "Present before generating". Never switch on free or "unlimited" modes
   unless the user asks.
3. **A real product needs real photos.** Without a photo, make only a concept image and call it plainly "a
   concept image, not the real product". Label text is written verbatim in quotation marks, exactly as the
   user supplied it or as readable on their photo. For any side with no photo (back, base), ask for a
   photo; do not invent it.
4. **No invention.** Never make up benefits, ingredients, figures, certifications, praise or user counts.
   Products with health-adjacent claims (skincare, supplements, cosmetics) are not written or drawn like
   medicine: no before/after on skin, no drawn treatment results. Check local advertising rules.
5. **The logo is the original file.** Never let the AI redraw a logo. If a logo must be flat and exact
   (label, ad corner), leave a matching empty area in the scene and have the user place the logo by hand
   in Photoshop or similar. Logos printed on fabric or curved packaging: attach the logo file as a
   reference and still inspect closely (`references/garment-sheet.md`).

Two house rules:

- **Uploading images.** The first time in a session you upload the user's photo or logo to an external
  service (an image-generation platform), say one sentence first: "this image will be sent to [service]'s
  servers".
- **No real names as style references.** No photographers, artists, magazines, other brands or competitors
  in prompts or in conversation. Describe the look technically: light direction, Kelvin, focal length,
  material, palette (`references/lighting-vocabulary.md`).

## Steps

**Step 1. Read the request before asking.** Collect what exists: the product (photos or words), image
type, placement, ratio, text on the image, brand colours, style. Product facts come only from the user or
their photos; do not look up or add anything.

**Step 2. Ask about gaps in one grouped question** (max 4 questions, 2-4 options each, your recommended
option first and marked "(Recommended)", each with one line on what it gains and loses). Ask only what
would ruin the image if guessed wrong, in this priority:

1. Real product photos (if none, ask first; a real product with no photo cannot proceed).
2. Image type (when it cannot be inferred).
3. Text on the image: print text / leave a calm zone for the user to add text / no text.
4. Placement or ratio (when unclear).

Do not ask the user about model, resolution, prompt wording, the AVOID block, focal length or Kelvin:
decide these yourself and state them in one line under "My understanding".

**Step 3. Choose the image type** from the table below, then read the reference file for it.

**Step 4. Write the prompt** with the block template ("General prompt template"), attach the AVOID block,
assign each reference image a role in words, and run the self-check.

**Step 5. Present four parts and ask for a go / not-yet answer.** Generate only after a clear yes, and
only exactly what you presented.

**Step 6. Check the image with three yes/no criteria** ("Checking the image"), report honestly, then ask
the user to approve or request changes.

**Step 7. Fix if needed** with a CHANGE / PRESERVE EXACTLY block, one thing per round ("Fixing images").

## Choose the image type

Choose by the **purpose of the image**, not by the setting. Placement beats setting: a Pinterest image in
a kitchen is still a Pinterest image; a banner with a scene is still a banner; a hand-held close-up beats
a general scene.

| # | Type | Use when | Default ratio | Read |
|---|---|---|---|---|
| 1 | Studio (packshot) | marketplace listings, catalogs, product pages | 1:1 | `single-shots.md` section 1 |
| 2 | Lifestyle scene | product in a bathroom, kitchen, desk, outdoors | 4:5 | `single-shots.md` section 2 |
| 3 | Close-up with hands or a person | held, applied, poured; the person is secondary | 4:5 | `single-shots.md` section 3 |
| 4 | Virtual model wearing or using it | clothing, jewellery, glasses, bags, shoes on an AI model | 4:5 | `single-shots.md` section 4 |
| 5 | CGI concept | floating, splashes, liquid ribbons, geometric plinths, liquid metal | 1:1 | `single-shots.md` section 5 |
| 6 | Restyle an existing photo | keep product and composition, change mood, season, occasion | as the source photo | `single-shots.md` section 6 |
| 7 | Pinterest | warm, rustic, save-worthy vertical image | 2:3 | `single-shots.md` section 7 |
| 8 | Banner | web header, email, campaign | 16:9 | `set-formats.md` section 1 |
| 9 | Carousel | 3-10 images following one story | 4:5 | `set-formats.md` section 2 |
| 10 | Ad set | several approach angles for paid ads | by platform | `set-formats.md` section 3 |
| 11 | Four-angle white-background reference sheet | a product reference for video and later images | 16:9 | `four-angle-sheet.md` |
| 12 | Garment / accessory sheet, 2-3 panels | a garment, hat, bag or shoe designed from text, with a logo from file | 16:9 | `garment-sheet.md` |

CGI concepts do not suit every brand: for rustic, handmade or budget brands, propose type 1 or 2.

**Always read too**, for every type: `references/avoid-and-text.md` (the AVOID block and the three text
cases) and `references/lighting-vocabulary.md` (light, Kelvin, focal length, surfaces, banned words).
Products with glass, metal, clear plastic, paper, leather, fabric or liquid: `references/materials.md`.
When fixing: `references/editing-fixes.md`.

## Models (as seen at time of writing; recheck when tools change)

| Job | Model by source | Notes |
|---|---|---|
| Product photos with reference images (types 1-11) | Nano Banana Pro (`nano_banana_pro` on Higgsfield), 2K | the source workflow locks this model and ends the prompt with `resolution: 2k`; before the first run, check the model still accepts reference images and 2K (the platform's model list) |
| Garment sheets, 2-3 panels (type 12) | Seedream 5.x (`seedream_5_5`), 16:9, 4K | close-up label panels need many pixels |
| Images needing character-exact text | GPT Image (2.x), as step 2 after a scene exists | long text and posters belong to `text-heavy-poster` |

Credit prices come from the platform's cost-estimate tool at presentation time; never hard-code prices. If
a cheaper model does the same job, show the price comparison.

## General prompt template

A prompt is a sentence with clear relationships ("same scale, aligned with the front"), not a keyword
list. The capitalised blocks are for organising your thoughts; each type has its own template in the
reference files. Base template:

```
[REFERENCE ROLES]
<each attached image named by what it shows + what to take + what to ignore>

[SUBJECT]
<exact product: shape, material, finish, colour, cap/closure, label text in quotes>

[COMPOSITION]
<camera angle and height, shot size, placement in frame, depth layers>

[LIGHTING]
<direction + quality + Kelvin + shadow behaviour>

[LENS & CAMERA]
<focal-length equivalent, aperture, depth of field, exact point of focus>

[MATERIALS & TEXTURE]
<surface behaviour per material, reflections, micro-detail>

[COLOR PALETTE]
<2-3 dominant tones tied to materials and light; brand colours if the user gave them>

[STYLE]
<technical descriptors of the look, never a person's or publication's name>

[TYPOGRAPHY or COMPOSITION FOR TEXT OVERLAY]   (only text case 1 or 2)

[AVOID]
<one merged block from avoid-and-text.md>

resolution: 2k   (Nano Banana Pro on Higgsfield)
```

### Assign each reference image a role (in words, not `@Image N`)

Name each image by what it shows, then say what to take and what to ignore. Image models copy everything
in a reference, so every image needs an "ignore" clause.

```
Reference roles: the front product photo supplies the exact bottle silhouette, cap, colour and the
front label wording; the back product photo supplies only the rear label layout; the bathroom photo
supplies only the colour mood and light direction — do not copy its objects, layout or the product
shown in it.
```

Companion rules:

- At most 3 images. One job each. State "Reference images: which, taking what" when presenting.
- A model who must keep one face: use the original character sheet (`character-sheet`), not a scene
  photo with a person.
- Want to change composition, angle or light: do not feed the earlier draft of that same image (the model
  copies it).
- Do not attach another brand's product photo or other clothing photos: the model copies them.

### Text on the image: three cases

1. **The user gives specific text** → write it verbatim in quotation marks, with type style, position and
   a contrasting colour.
2. **The user will add text themselves** (Photoshop, Figma, Canva) → ask for a calm, even zone that is
   part of the scene (sky, blurred background, tabletop). Never write "empty space" or "white space" (the
   model paints a flat colour band).
3. **The user says nothing about text** → do not mention text or a calm area.

Accented text (Vietnamese, French and so on): AI often gets the marks wrong. Default to recommending case
2 and having the user add the text. Wording and the dedicated AVOID groups are in
`references/avoid-and-text.md`.

## Present before generating (mandatory, every time)

One message with four parts:

1. **My understanding:** one or two sentences: image type, product, placement, what you chose yourself
   (light, background).
2. **The full prompt** in a code block (paste it whole, even if the text did not change).
3. **Settings:** model, ratio, resolution, credit price (from the cost tool), and a line
   **"Reference images: [name] takes [what]; [name] takes [what]"**.
4. **A go / not-yet confirmation request** that names the image about to be made and its price.

Multi-image sets (carousel, ad set, split four-angle sheet): present an **outline** first (one line per
image: content, approach angle, ratio) and ask the user to approve it. Then generate the **first image**
as the anchor; once it passes, present each next image, one confirmation each, using the first image (or
the original product photo) as the shared reference.

## Checking the image: three yes/no criteria

You can only check when you can really see the image (pixels), not a path or a job status. If you cannot
see it, say: "I haven't seen the image, so I haven't checked; please check these three points."

| # | Question | Yes = passes when |
|---|---|---|
| 1 | **Is the product right?** | shape, cap, colour, material, quantity, label position and every label word match the source photo |
| 2 | **Free of AI errors?** | no warped or stray text; no extra fingers or plastic skin; no flat colour bands; no foreign logos or stray objects |
| 3 | **Matches the brief?** | right type, ratio and text (per the text case), light with a clear direction, product is the main focal point |

One "No" means not passed. A wrong criterion 1 is the worst defect: a wrong logo or a wrong label word is
not "close enough". Report like: "Viewed the image: 2 of 3 pass; criterion 1 off: the label word
'Moisture' became 'Moisure'." Do not confirm small text or sharpness from a thumbnail. Then ask the user
to approve or request changes.

## Fixing images: CHANGE / PRESERVE EXACTLY

Fix exactly one error you saw, or exactly one spot the user names. If the user says something vague ("not
quite right"), ask "which part to fix?" as options rather than guessing.

```
Edit the attached image (the latest version of this shot). This is the only reference.
CHANGE: <one thing, stated as the new visible result>.
PRESERVE EXACTLY: the product shape, cap, colours and every word on the label; the camera angle,
framing and composition; the background and props; the light direction and colour temperature.
Update only the shadow and reflection directly touched by the change.
```

Limits (counting failed submissions):

- **At most 3 submissions per image**: 1 first + at most 2 fixes. A reworded prompt does not reset the
  count.
- **Two failures on the same error: stop**, no third submission. Present 2-3 other routes with prices and
  ask. Typical routes: composite text or logo by hand in Photoshop; switch model (for example text to GPT
  Image); ask for a clearer product photo (label face-on, sharp, plain background); simplify the layout
  and redo from the source.
- An error rooted in a wrong composition is not patched: it is a new image; present from the start.
- Fixes always use the latest version of that same image as the only reference, never another image from
  the set.

Ready-made CHANGE sentences by defect: `references/editing-fixes.md`.

## Common defects and fixes (summary)

| The image has | Common cause | Fix |
|---|---|---|
| Warped or wrong label text | blurry reference, label shot at an angle | ask for a straight-on sharp label photo; fix once; if still wrong, composite the label by hand |
| Product unrealistically large in the hand | the prompt gave no size | state the size by comparison with a visible object ("as tall as the palm is long") plus the grip |
| Flat colour band, empty rectangle | the prompt said "empty space" | use the calm-zone wording of text case 2 |
| Flat light, no form | no light direction | add direction + Kelvin + contact shadow |
| Plastic-looking skin, AI sheen | no skin-texture sentence | the real-skin sentence in `editing-fixes.md` |
| Plastic became glass, brushed aluminium became mirror | material not stated | the material sentences in `materials.md` |
| Half-committed floating | the concept block was undecided | write "fully surreal", one main element + 2-4 supporting |
| Looks like stock photography | too clean, too symmetric | add one trace of use, a slight asymmetry |

Full table: `references/editing-fixes.md`.

## Related skills

- Mood and style sources for banners, carousels and ad sets: the style-cookbook workflow and reference
  libraries described in the `text-heavy-poster` skill (`references/using-a-style-cookbook.md`,
  `references/reference-libraries.md`).
- Mood images for organic social channels (atmosphere, behind the scenes, video covers, one short line):
  `social-post-images`.
- After a four-angle sheet or garment sheet: use it as a product reference for the video-prompt skills
  (`single-shot-video-prompt`, `timed-multi-shot-prompt`, `ugc-video-prompt`).
- A model needing the same face across many images: make the sheet in `character-sheet` first, then bring
  it here as the face reference.
- Ad text that accompanies the image: `ad-copy`.
- Naming and filing images inside a film project: `film-folder-structure`.

## Do not use when

- The image where text is the main part (posters, key visuals with a lot of text, price lists) →
  `text-heavy-poster`. This skill only handles a short line of text alongside the product.
- Drawing, editing or vectorising a logo → `logo-design`. Applying a logo to packaging, apparel, signs or
  making a brand book → `brand-book`.
- Video, clips, UGC → the video-prompt skills.
- One model's face that must be identical across images → `character-sheet` (virtual models here come out
  as a different person each time, sharing only the "type").
- Marketplace-compliance image sets (a main image that must satisfy platform rules, listing info images):
  no skill covers this; tell the user.

## Self-check before delivering

- English prompt in a code block; no names of people, magazines or other brands; no vague words ("good
  lighting", "beautiful", "high quality") without light direction, Kelvin, focal length and surface.
- A real product has real photos; label text verbatim in quotation marks; each reference image has a role
  in words with a "take what, ignore what"; no invented claims; health-adjacent products not written as
  medicine.
- Text follows exactly one of the three cases; the AVOID block merges the right groups without repeating.
- Four parts presented with a go / not-yet question; you know which submission this is for the image (at
  most 3).
- Checked the three criteria on the real image, or said plainly "not checked".

## Examples

**Good 1.** User: "A white-background shot of this face-wash bottle for a marketplace listing" (photo
attached). Right result: type 1 Studio, 1:1. "My understanding: off-white seamless background, soft frontal
light at 5500K, a contact shadow under the base." The prompt has "Reference roles: the product photo
supplies the exact tube shape, cap and the label text \"Gentle Foam Cleanser\" — ignore its background",
the AVOID block has the general group plus the label-text group. A line "Reference images: the bottle photo
takes shape, colour, label text", a price from the tool, and a go / not-yet question. One image.

**Good 2.** User: "A four-angle set of this tin of tea for a video" (only a front photo exists). Right
result: ask as options "Do you have back and side photos?" with "Yes, I'll send them" (Recommended) / "No,
make a concept version for the unseen sides". Without photos, do not invent back-side text.

**Bad 1.** User: "Ad image for the serum, just do it." You immediately make 3 variations, the prompt says
"in the style of [a photographer's name]", you add the line "Clear skin in 7 days" and a before/after on
skin. Why wrong: no four-part presentation and no wait for a go; several images at once; a real person's
name used as a style; invented benefit and a cosmetic drawn like medicine.

## Credits

Ideas learned and rewritten in original wording from three public workflows: the Higgsfield
product-photoshoot workflow, a community "Nano Banana 3 Creative Director" prompt guide, and a public
"garment-sheet-prompts" skill. None of the source text is reproduced; no source licence was stated, so the
skill adopts the ideas and phrases them independently.
