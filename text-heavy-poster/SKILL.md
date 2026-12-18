---
name: text-heavy-poster
description: "Write prompts for, and generate, posters, key visuals, banners, carousels, ad sets, product cards, price lists, menus and info boards where the TEXT is the main part of the image, for any industry, with text that is correct character for character: verbatim quoted copy, layout described by zones, a spelling check at 2K before upscaling to 4K, per-diacritic checks for languages like Vietnamese (long text gets composited in Photoshop/Canva/Figma), aspect ratio by placement, logos from the original file and never mixed between brands. Use when the user says: make a poster, key visual, banner with text, carousel with text, price list, menu, product card with text, promo image, standee, flyer; also when you build it yourself in Photoshop, Illustrator or Canva through a connector. Do NOT use for: product photos with little text (use `product-photography`), writing the ad copy itself (use `ad-copy`), logos (use `logo-design`), brand books and identity mockups (use `brand-book`), or web pages (use `web-design-studio`)."
---

# Posters, banners and ad images with text

Use this skill when **text is the main part of the image**: posters, key visuals, text-heavy banners,
carousels with text, ad sets, product cards, price lists, info boards. The hard part is not a pretty
picture; it is **text that is correct to the last character**. So before spending any credits, settle
with the user who prints the text: the AI model, or the user in design software.

- Talk to the user in their language. **Write image prompts in English**, inside a code block. Text that
  must appear on the image stays in its original language, exact diacritics, in quotation marks.
- When you finish, say you used the `text-heavy-poster` skill.

## Seven hard rules (they beat every reference file)

1. **One image per confirmation.** Each generation is a single image, made after the user says go. No
   default "3 variations".
2. **Present before every generation** (even a one-word fix, even "just regenerate it"): one message
   with four parts, see "Present before generating". Never switch on free or "unlimited" generation
   modes unless the user asks.
3. **Verbatim text, approved by the user.** All text that goes on the image sits in one text table,
   copied exactly as the user supplied it. Do not invent long ad copy (that is `ad-copy`'s job) and do
   not silently "fix" the user's spelling.
4. **No invention.** Never make up prices, discount percentages, promo end dates, addresses, phone
   numbers, benefits, statistics, awards, testimonials or user counts. If something is missing, write
   `[NEEDED: ...]` and ask. Skincare, supplements and similar products are not written or drawn like
   medicine (no "cures", no before/after on skin). Check local advertising rules for health claims.
5. **The logo is the original file.** Never let the AI redraw a logo. For posters and flat cards, leave a
   clear corner and have the logo placed from the original file. Never put one brand's logo or colours on
   another brand's product (`references/logo-and-mockups.md`).
6. **Check diacritics one by one.** AI often drops or swaps marks (accents, tone marks, cedillas). For
   medium and long text, numbers, prices and addresses, default to recommending composited text or a
   two-step process (`references/diacritic-text.md`).
7. **Say when images leave the machine.** The first time in a session you upload the user's photo or logo
   to an external service (an image-generation platform), say one sentence first: "this image will be
   sent to [service]'s servers".

Also: never use an artist's, photographer's, magazine's or other brand's name as a style reference;
describe the look with technical traits. Do not number references as `@Image N`; name each reference
image by what it shows.

## Boundary with `product-photography`

| Job | Skill |
|---|---|
| The product photo is the point; short text alongside (a name, a slogan), or the user adds text later | `product-photography` |
| Banner with only a short headline that the user adds later | `product-photography` (banner format) |
| Carousel or ad set where the beautiful image is the point and text is light | `product-photography` (carousel, ad set) |
| **Text is the main part**: poster, key visual, price list, info board, product card with a lot of text | **`text-heavy-poster`** |
| Banner, carousel or ad set where **each image has a headline, a text paragraph, a button** | **`text-heavy-poster`** |
| Both (a great product photo placed into a poster) | `product-photography` makes the product photo first; the approved photo becomes a reference image here |

When it is ambiguous, ask: "Is the text the main part of the image, or just a companion?" The shared
pieces (AVOID block, lighting phrases, material table, platform ratios, the 12 ad angles, banner and
carousel templates) live in the `product-photography` skill's reference files. If it is not installed,
use the AVOID blocks and ratio table in this skill's references.

## Steps

**Step 1. Read the request before asking.** Collect what you have: image type, where it will be posted,
the text (supplied or not), product and real photos, logo file, the client's colours and fonts, style,
product ad or brand ad. Product facts come only from the user or their photos.

**Step 2. Ask about the gaps in one grouped question** (max 4 questions at a time, 2-4 options each, the
option you recommend first and marked "(Recommended)", each with one line on what it gains and loses).
Priority order:

1. Text: the user provides verbatim text (or `ad-copy` drafted it) / leave space and the user composites
   it / no text yet.
2. Placement or print size (decides the ratio).
3. Real product photo and logo (original file), if the image contains a product or logo.
4. Product ad or brand ad, or the style, when it cannot be inferred.

Do not ask the user about model, resolution, prompt style or the AVOID block: decide those yourself and
state them in one line under "My understanding".

**Step 3. Build the text table** (`references/text-on-image.md` section 1) and choose the image type
(table below).

**Step 3b. Choose a style** (new brief, not a small tweak). Offer the user 2-4 style directions as
options. If the user has a style-JSON cookbook, look styles up and combine them as described in
`references/using-a-style-cookbook.md`. For real-world examples first (running ads, font pairings), use
`references/reference-libraries.md`. If a style is poor for the user's script (for example it relies on
cropped or warped letters and the text is long or heavily accented), route the text through path C.
Optional: if a gallery-search tool (such as a MeiGen connector) is available, search 3-5 posters of the
same industry and format to read real prompts. Use only the free search. Learn the ideas (layout, light,
how text is described), then write a new prompt; do not copy prompts, and strip every real person, brand
or character name. Do not bulk-download.

**Step 4. Choose the text path** A, B or C (section below) and explain it to the user in plain words.

**Step 5. Write the prompt** with the text template, attach the AVOID block, run the self-check.

**Step 6. Present four parts and ask the user to confirm.** Generate only after a clear yes, and only
exactly what was presented.

**Step 7. Check the text at 2K** (three passes: each word, each number, the whole block), report a
comparison table, ask the user to approve or request fixes. Only after approval (if needed) upscale to
4K, as a separate confirmation.

**Step 8. Fix if needed**, one error per round, following `references/fixing-text-errors.md`.

## Choose the image type

| # | Type | Use when | Default ratio | Text path |
|---|---|---|---|---|
| 1 | Vertical poster | event, promotion, launch | 3:4 or 2:3 | A/B/C |
| 2 | Key visual | the lead image for a whole campaign | 16:9 or 3:4 | B |
| 3 | Text-heavy banner | web, email, landscape ads | 16:9 | A/B |
| 4 | Carousel with text | 3-10 images, each with text | 3:4 or 1:1 | B/C |
| 5 | Ad set with text | several angles for paid ads | by platform | A/B |
| 6 | Product card | product image with name, features, price | 1:1 or 3:4 | B/C |
| 7 | Price list, menu | dishes, packages, prices | 3:4 or 2:3 | C |
| 8 | Info board | process, comparison, schedule | 3:4 or 1:1 | C/B |

Each type has a template and notes in `references/poster-types.md`. **Always read:**
`references/text-on-image.md` and `references/aspect-ratios.md`. Accented or non-Latin text:
`references/diacritic-text.md`. A logo or mockup in the image: `references/logo-and-mockups.md`. Style
talk: `references/poster-styles.md`. Fixing: `references/fixing-text-errors.md`.

## Choose the text path

| Path | Who prints the text | Use when | What you lose |
|---|---|---|---|
| **A** AI prints directly | the AI, in one generation | short text (about 1-4 words), few stacked accents, no numbers, social images | a wrong word means a fix or a redo |
| **B** Two steps | scene: AI (with a calm zone); text: a text-strong model in step 2 (or the user) | medium text, several blocks, accented languages, mockups | two confirmations, two prices |
| **C** Composite by hand | the user (or you, via a design-tool connector) in Photoshop, Canva, Figma | long text, price lists, numbers, addresses, legal text, print, Japanese/Korean/Chinese | the user's effort, but exact to the stroke |

Recommended default: accented text of medium length or more: C, or B with a per-character check. Very
little text on a quick social image: A, telling the user "marks may be wrong, I will check". Explain it
simply: "AI draws letters the way it draws pictures, so it drops marks; layout software sets letters
exactly."

Path C still uses this skill: build the background with a calm zone, deliver the background image plus
a copyable text table plus font suggestions (families that fully cover the language, from Google Fonts or
the user's fonts), sizes and positions as percentages of the frame.

If an approved title lockup already exists (a PNG with a transparent background), always take path C:
the AI draws only a background with an empty area and you composite the approved title file. Changing
its size, position or alignment is done in the compositing step (zero credits), not by regenerating the
background.

**Building it yourself in design software (optional).** If connectors for Photoshop, Illustrator or
Canva are available:
- Fonts: use only fonts installed on the machine; pick a family that supports all needed diacritics and
  ask the user whether it is installed. Do not rely on cloud-font or generative-fill features without
  checking they work in the user's setup.
- Illustrator: when drawing shapes, state "no stroke" explicitly, or shapes may get a default 1pt black
  outline.
- Work only in a new document or a copy, saved in a folder for this job; never overwrite the user's
  files. Script-running commands in Photoshop need the user's permission: warn them first.
- Division of labour: you do flat colour backgrounds, all text, rules, alignment, logo placement from the
  original file, a PSD frame with clearly named layers and ready slots for photos. Complex composites
  (clouds, colour waves hugging a scene, scene seams) are left to the user.
- Strongest when a finished master exists: batch text swaps (one data row per image) and multi-size
  export (1:1, 9:16, 16:9).
- Canva suits swapping text in an existing template, filling data into a template, resizing, exporting
  PNG/PDF; it does not do deep compositing, masks or colour work like Photoshop.
- Whatever software you build in, every rule here still applies: verbatim text, per-character check,
  layout by zone, frame by placement, logo from the original file, present to the user first. When done,
  screenshot it and check the text as in "Checking the text".

## Models (as seen at time of writing; recheck when tools change)

| Job | Model by source | Notes |
|---|---|---|
| Scene, background, calm text zone | Nano Banana Pro, 2K | same as `product-photography`; look it up in the platform's model list |
| Exact text (path A, step 2 of B), graphics with text and logos | GPT Image (2.x) | reported strong for text; test accented text before relying on it |
| Surface mockup scenes | Seedream (5.x) | see `references/logo-and-mockups.md` |
| Upscale to 4K | the platform's upscaler | priced separately; only after the text passes at 2K |
| Newer text-focused models (e.g. Kling Image) | **unverified** | vendor claims of long text, many languages, many fonts; unconfirmed for accented text. Test one sample only if the user agrees, with the price stated; not a default |

Get credit prices from the platform's cost-estimate tool at presentation time; never hard-code prices. If
a cheaper model is enough, show the comparison. Platform "ads studio" tools that write copy and draw by
themselves are not the default: see `references/aspect-ratios.md` section 5.

## Text-aware prompt template

Full templates (poster, banner, ad set) and per-type templates are in `references/poster-types.md`. The
skeleton:

```
[FORMAT] <poster / banner / card>, <ratio>.
[REFERENCE ROLES] <each image named by what it shows + what to take + what to ignore>
[SCENE / VISUAL] <subject, setting, light with direction and Kelvin, 2-3 palette tones>
[LAYOUT BY ZONE] <top band: T1 ...; centre: picture; bottom band: T2 left, T4 right; safe margin 6%>
[TEXT TO RENDER — verbatim, nothing else]
T1: "<exact text>"   T2: "<exact text>"   T4: "<exact text>"
Render exactly these 3 text elements and no other text anywhere in the image.
[TYPOGRAPHY STYLE] <shape of letters, case, spacing; no person's or brand's name>
[COLOR PALETTE] <hex from the client when given>
[AVOID] <one merged block>
```

- Text verbatim in quotation marks, exact case, marks and punctuation. No text outside the table.
- Layout described by zones (top band, bottom band, left column, right column): which text sits in each
  zone, aligned how, which size rank.
- At most 3 reference images, each with one job and an "ignore" line (models copy everything in a
  reference). Do not feed back an earlier draft of the same image when you want a different layout.
- Multi-image sets: lock the visual and text system (`references/text-on-image.md` section 6) and copy it
  verbatim into every image.

## Present before generating (mandatory, every time)

One message with four parts:

1. **My understanding:** one or two sentences: image type, placement, text path (A/B/C), which brand's
   logo, what you chose yourself. Below it, **the text table to be printed**, one block per line,
   verbatim (so the user can proofread one last time).
2. **The full prompt** in a code block (paste it whole, even if unchanged).
3. **Settings:** model, ratio, resolution, credit price, and a line **"Reference images: [image] takes
   [what]; [image] takes [what]"**. If none: "no reference images".
4. **A go / not-yet confirmation request** that names the image about to be made and the price, and
   reminds the user the text matches the table.

Multi-image sets: present an outline first (one line per image: content, which text codes, ratio) and get
approval; generate the first image as the anchor; only when it passes, present each next image, one
confirmation per image.

## Checking the text

You can only check when you can actually see the image (not a file path or job status). If you cannot,
say "I haven't seen the image, so I haven't checked; please check it against this text table." Three
passes at 2K (`references/text-on-image.md` section 5): each word, each number, the whole block. Report a
comparison table, e.g. "T1 correct; T2 wrong: 'Gran Opennig' (needs 'Grand Opening'); 1 of 2 blocks
pass". Add three yes/no questions: correct product? clean of AI errors (stray text, fake labels, odd
logos)? matches the brief (type, ratio, text, logo location)? One "No" means not passed. Wrong text is a
serious defect, not "close enough".

## Fixing and limits

Use the CHANGE / PRESERVE EXACTLY block for text: `references/fixing-text-errors.md`. At most 3
submissions per image (1 first + 2 fixes). **Two failures on the same error: stop**, do not send a third.
Present 2-3 alternatives with prices (the user composites the text in software; switch model; redo from a
simpler scene) and ask. If the layout is wrong at the root, do not patch: make a new image.

## Related skills

- Ad copy (headlines, calls to action, funnel variants): `ad-copy`; this skill takes its text from there.
- Social posts for organic channels (mood images, behind-the-scenes, video covers, one short line):
  `social-post-images`.
- Brand voice: `brand-voice`.
- A beautiful product photo to place into a poster: `product-photography`.
- New logo or vectorising one: `logo-design`. Brand books and identity mockups: `brand-book`.
- Web pages and interfaces: `web-design-studio`.
- Turning a poster into video: a video-prompt skill such as `single-shot-video-prompt`.
- Cover art, posters and thumbnails for AI films: write them with this skill's template ([FORMAT],
  [REFERENCE ROLES], [SCENE / VISUAL], [LAYOUT BY ZONE], [COLOR PALETTE], [AVOID]); do not use video
  prompt blocks or FOV language. When a frame crops a character mid-body, state the number of visible
  limbs and what lies outside the frame.

## Do not use when

- The product photo is the point, text is light or the user adds it → `product-photography`.
- You only need to write the ad copy, no image yet → `ad-copy`.
- Drawing, editing or vectorising a logo → `logo-design`. Brand book or identity mockups → `brand-book`.
- Building a web page or app screen → `web-design-studio`. Video → the video skills.
- Marketplace-compliance image sets (a main image that must satisfy platform rules): no skill covers this;
  tell the user.

## Self-check before delivering

- Every piece of text on the image is in the verbatim table; no text outside it; no invented prices,
  figures or benefits.
- You named the text path (A/B/C) and why; accented text of medium length or more was steered to B/C;
  every diacritic was checked.
- English prompt in a code block, layout by zone, no person or brand names; reference images have a role
  in words and an "ignore" line; one merged AVOID block, no repeated ideas.
- Logo from the original file, right brand, never redrawn by AI; ratio right for the placement.
- Four-part presentation done and confirmation obtained; text checked at 2K before any 4K upscale; you
  know which submission this is for the image.

## Examples

**Good 1.** User: "Make a New Year poster for my shop: headline 'Fresh Start Sale', below it 'Take 20% off until 15 February'." Right result: ask who
prints the text; recommend path B (build a festive background with a calm band, then fill in the text)
and explain "AI drops marks and misspells"; text table T1 "Fresh Start Sale", T2 "Take 20% off until 15
February" copied exactly; 3:4; four-part presentation with a go / not-yet confirmation for step 1. After the scene:
check the table at 2K, only then upscale to 4K.

**Good 2.** User: "A price board for a small spa, 8 services" (names and prices supplied). Right result:
recommend path C: you build the background and frame (calm zones), deliver a copyable text table in "name
- price" form, suggest fonts that fully cover the language and positions as percentages; the user
composites in Canva. Never invent a missing service or price: write `[NEEDED: price of service 6]` and
ask.

**Bad 1.** User: "Make a serum poster, write the benefits so it sells." You write "Clear skin in 7 days,
99% satisfied", let the AI print the whole long line, let the AI draw the logo, and generate 3 versions
without asking. Why wrong: invented benefit and statistic, a skincare product written like medicine, long
text left to the AI, logo redrawn by AI, no text table, no four-part presentation, several versions at
once.

## Credits

Ideas learned and rewritten from public Higgsfield workflows (ads-studio, brand-asset-creation) and a
public Kling Image 4.0 announcement; the prompt phrasing was rewritten in the author's own words. The
optional style-cookbook workflow works with the "AI Visual Prompt Cookbook" by VigoZhao / @VigoCreativeAI
(https://github.com/VigoZhao/AI-Visual-Prompt-Cookbook; code MIT, style.json content CC BY 4.0); it is not
bundled here, see `references/using-a-style-cookbook.md`.
