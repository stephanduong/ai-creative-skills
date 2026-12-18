---
name: social-post-images
description: "Write English image prompts for still images that accompany organic (non-paid) social media posts, for Higgsfield (Nano Banana, Soul) or similar models: mood shots, behind-the-scenes, quote cards, video covers in 16:9 and 9:16, multi-image sets with one consistent look, AI-character portraits, caption illustrations. Turns a brand profile (colours, type feel, style, banned words) into prompt sentences, keeps ONE visual system across images and posts, leaves platform safe zones (Facebook, Instagram, TikTok, YouTube, LinkedIn, Threads) and aspect ratios; by default one short line of text, in the brand's language(s). One prompt per image in a code block, with a self-check table. Use when the user says: post image, social image, video cover/thumbnail, quote image, image set for my channel. Do NOT use for: text-heavy images (poster, banner, text carousel) -> text-heavy-poster; product-as-hero images -> product-photography; keeping one face across images -> character-sheet; writing the caption -> social-captions; video -> the video prompt skills."
---

# Social post images (organic channels)

This skill writes prompts for **still images that go with a social post** on a brand's organic (not paid) channel. What it must get right: an image that stops the scroll, one consistent "visual voice" across images and posts, nothing important hidden by platform UI, and no misprinted text.

- Chat in the user's language. **Prompts are written in English**, one code block per image, self-contained (nothing else needs to be read to understand it). Any text to be printed on the image (if any) stays in its original language, with correct diacritics, in quotation marks.
- This skill may be pasted verbatim into an automated pipeline's instructions. So: **when a brief exists, just do the work; do not ask more questions.** Missing data gets a one-line assumption (section "Assumptions") and the work continues. Stop only when something cannot be assumed: real photos of a real product, or the exact text that must be printed.

## Hard rules (they win over everything below)

1. **One image, one prompt, one version.** No "3 variants by default". A set: each image gets its own code block, all with the same series-lock block (section 5).
2. **Running the image model is not this skill's job.** It delivers prompts. Whoever runs them (the user, a pipeline) runs one version at a time, shows the credit cost first (cost-estimate tool), and does not switch on any free/unlimited allowance unless the user says so.
3. **Default: one short line of text on the image, in the brand's language(s).** If the brief says no text, drop the text (section 7). If the caption already says it, the image does not repeat it.
4. **No invention.** No made-up prices, figures, benefits, awards, praise, addresses or people's names. Cosmetics are never drawn or written like medicine: no "before and after" on skin, no treatment results.
5. **The logo is the original file.** Never let AI draw a logo. Leave one calm corner; the poster adds the real logo.
6. **No names of people, magazines or other brands as style anchors.** Describe with technique: light direction, Kelvin, focal length, grain, palette. Do not number references (`@Image N`): name each reference image by its content.
7. **The brand's banned words win.** Words, colours, shapes or topics the brand forbids appear neither in the prompt nor in the image (put shapes in the AVOID block).
8. **Two failures of the same kind = stop,** do not suggest a third run: propose 2–3 other ways (switch model, simplify the scene, take the text off the image and add it in software).

## When to use, when not

| Job | Skill |
|---|---|
| Image for an organic post: mood, behind-the-scenes, quote, video cover, channel image set, AI-character portrait, idea illustration | **`social-post-images`** |
| An image where **text is the main part**: poster, banner with lots of text, carousel whose every slide has a headline and paragraph, price list, promo | `text-heavy-poster` (use its template and its three text paths) |
| An image where the **product is the hero** (packshot, in-hand shot, model wearing it) | `product-photography` |
| Creating a character sheet to keep one face across images | `character-sheet` (once made, use it as a reference here) |
| Paid ads, multi-angle ad sets | `product-photography` (ad-set style) or `text-heavy-poster` (ad-set style) |
| Only writing the caption or the posting schedule | `social-captions`, `content-calendar` |
| Clips, reels, video prompts | the video prompt skills (`single-shot-video-prompt`, `ugc-video-prompt`, …) |

A video cover (thumbnail) **with a large title** (YouTube-style) still belongs here if the text is short (section 7); more text → `text-heavy-poster`. Covers and posters for AI films: use the `text-heavy-poster` template; `single-shot-video-prompt` is only opened to look up its table of words that cause errors and its character-description tips, not for its template, FOV or video blocks.

## Inputs and what to do when they are missing

A brief usually contains: topic, caption draft, platform, aspect ratio, number of images, the brand profile (colours, type feel, style, banned words), and reference images (if any). For anything missing, assume as below and record it under "Assumptions":

| Missing | Silent assumption |
|---|---|
| Platform | Instagram feed |
| Ratio | by platform (section 6); video cover: 9:16 for Reels, TikTok, Shorts; 16:9 for YouTube, Facebook Watch |
| Number of images | 1 |
| Colours | 2–3 tones inferred from the topic, flagged as "my pick" |
| Typeface | none (no text printed, so none needed) |
| Style | natural cinematic, soft directional light, light film grain |
| Banned words | just the general AVOID block |
| Caption | infer the key idea from the topic; invent no detail |
| Brand profile | use `references/brand-profile-template.md` and fill it with assumptions, flagged |

Things that cannot be assumed: **real product photos** (a real product with no photos becomes a labelled "concept image", or goes to `product-photography`) and **the exact text** when the brief requires text (write `[NEEDED: ...]` and deliver the rest).

## Post image types

| # | Type | Use when | Default ratio | Text on image |
|---|---|---|---|---|
| 1 | Mood still | posts telling a feeling, "a slice of life" | 4:5 | no |
| 2 | Behind-the-scenes, workspace | process-sharing posts: desk, screen, tools | 4:5 | no |
| 3 | Quote card | a short memorable line that needs a good background | 4:5 or 1:1 | yes (one short line), section 7 |
| 4 | Video cover | covers for Reels, TikTok, Shorts (9:16); YouTube, Facebook Watch (16:9) | 9:16 or 16:9 | little (one short title) or none |
| 5 | Multi-image set, one system | multi-image posts, carousels with no or very little text | 4:5 | per section 7 |
| 6 | AI-character portrait | posts introducing or telling about a character | 4:5 or 9:16 | no |
| 7 | Idea illustration for a caption | an abstract idea needing one metaphorical picture, no real people | 4:5 or 1:1 | no |

Templates and notes per type: `references/post-types.md`. A product playing the lead in a post image → `product-photography`; a product that is only a minor detail in the scene is fine here — describe it by shape and colour, and print no label text.

## Workflow (run in order, no questions needed)

1. **Read the brief**, build the assumptions table for gaps.
2. **Translate the brand profile into prompt sentences** (section 4) and write the **series-lock block** (section 5).
3. **Choose the image type** (table above) and ratio per platform (section 6). One brief for several platforms: each ratio is its own image; do not stretch one image to another ratio (recompose, with the reference image as anchor).
4. **Decide the text path** (section 7). Default: one short line of text.
5. **Choose the model** (section 9).
6. **Write each prompt** with the template (section 8), attaching the series lock and the AVOID block.
7. **Run the self-check table** (section 10) on each prompt; fix until no "No" remains.
8. **Deliver**: the assumptions table; for each image a one-line heading (type, ratio, model), the prompt code block, an "Images supplied" line (which image, what to take, what to ignore, or "none"), and a line confirming the self-check passed; finally one line saying what the poster must do by hand (add text, add logo).

## 4. Turning a brand profile into prompt sentences

A brand profile usually arrives as text or files. Translate each part into something visible; do not leave "font name" or "style name" for the model to guess.

| The brand's profile | Becomes this in the prompt |
|---|---|
| Colours (hex or name) | at most 3–4 colours tied to specific objects and roles: "dominant deep teal #0F3D3E in the shadows and walls, warm cream #F2E8D5 as the key highlight, small accent of muted gold #C8A24A on one object". Brand colours are the scene's **dominant colours**, not a flat tint over the image |
| Typeface, lettering style | only when the image has text: describe the letter shapes ("refined high-contrast serif, generous letter-spacing"), no font names, no person names. No text on the image → ignore |
| Style (minimal, warm, cinematic, rustic…) | convert to camera and light values: direction, Kelvin, focal length, depth of field, grain, contrast. E.g. "slow cinematic" becomes "soft single-source light from camera left at 3200K, shallow depth of field, 50mm equivalent, fine film grain, gentle contrast, unhurried static framing" |
| Brand personality (luxury, friendly, technical) | a visual choice: luxury = lots of breathing room, fine materials; friendly = everyday detail, slight imperfection; technical = clean lines, machined surfaces |
| Banned words, banned imagery | into the AVOID block, and do not repeat them in the body as long negatives (the body stays affirmative) |
| Logo | do not draw; leave a calm corner (section 5) |
| The brand's sample images | at most 3 references, one job each ("take the palette and light direction, ignore objects and layout") |
| Cosmetics (a priority industry) | real skin with pores, not plastic shine; texture, drops and steam described visibly; no doctor poses, no ingredient charts, no treatment results |

No profile supplied: choose per "Assumptions" and say which images are your choices. Two conflicting profiles: follow the most recent one the user gave, one line to note it.

## 5. One visual system across images and posts

The visual system is **written once as a lock block**, then **copied verbatim into every prompt** of the channel (inside a set and across posts). Never reword it between images.

```
[SERIES LOCK - identical on every image of this channel]
Palette: <3-4 colours with role and hex>
Light: <direction, quality, Kelvin>, one consistent time-of-day feel
Camera look: <focal-length equivalent, depth of field, grain, contrast>
Framing habit: <e.g. subject on the lower-left third, generous calm area upper right, static locked-off frame>
Texture and finish: <e.g. fine film grain, matte surfaces, no glossy plastic>
Text zone rule: <e.g. any text only in the bottom band, left-aligned; else no text>
Logo corner: <e.g. bottom-right kept calm; no logo drawn>
```

Rules for keeping the system:

- **Inside a set:** image 1 is the anchor. Later images use image 1 as a reference ("take the palette, light and grain; ignore content and layout") plus the lock block. Change the subject between images, never the light, colour or focal length. Image 1 uses the strongest composition as the cover; the last image leaves room for a call to action if the post needs one.
- **Across posts:** the lock block is the channel's "visual voice card"; the previous post's brief (if available) shows the block already used: copy it exactly. Each post may change only **one** thing on purpose (the subject, or one secondary tone), not both palette and light.
- **Recurring characters:** use the character-sheet image as the face reference (type 6); never re-describe the face in words each time.
- **Rhythm:** alternate wide and close, with-people and objects, so the channel's grid is not monotonous but still the same system.
- Two consecutive posts must not look identical in layout.

## 6. Ratio and safe zones by platform

These are conventions based on how platforms commonly display their UI over images — **verify in the real app** when posting; platform pixel specs change over time. The safe zone is the edge area where you place **no text, no faces, no main subject**; in the prompt, describe it in percentages of the frame.

| Platform | Ratio to use | Zone to keep clear | Prompt note |
|---|---|---|---|
| Facebook (feed) | 4:5 or 1:1 | 6% margin on each side; a 4:5 image may be slightly cropped in some placements | subject centred; a 16:9 video cover keeps text within the middle 80% |
| Instagram (feed) | 4:5 (the profile grid crops to the central 3:4) | 6% margin; keep the subject within the central 3:4 so the grid crop loses nothing | the most important image is the post's cover; a carousel uses one ratio throughout |
| Instagram Stories, Reels cover | 9:16 | top ≈14% and bottom ≈20% (UI bars, reply box, name); the Reels cover is also cropped to 3:4 in the grid | subject and text in the middle frame; faces not at the top edge |
| TikTok (images, covers) | 9:16 | top ≈12%, bottom ≈25–30% (caption, name, sound), right column ≈15% (like/comment buttons) | subject leaning left-centre; no key object in the right column |
| YouTube (video cover) | 16:9 | the lower-right corner ≈12% × 8% (duration label); the image must read at tiny size | one big subject, high contrast, few small details; a big face if there is one |
| YouTube Shorts (cover) | 9:16 | as TikTok | |
| LinkedIn | 1:1 or 4:5 | 8% margin; keep tidy and credible | suits behind-the-scenes, portraits, ideas; avoid overly entertainment-y images |
| Threads | 4:5 or 1:1 (9:16 for tall) | 6% margin | little text, everyday, looks like a real photo rather than a staged one |

A brief posting to several platforms: **one prompt per ratio**, same lock block; the anchor image is the reference ("same visual system, recompose for <ratio>"). A tool without 4:5: generate 3:4 and let the poster crop to 4:5, still leaving safe margins so the crop loses nothing. Fuller table and how to write the safe-zone sentences: `references/safe-zones.md`.

## 7. Text on the image

**Default: one short line of text, in the brand's language(s):** a headline or quote taken from the brief or caption draft, placed in the safe zone. If the brand uses two languages, see "Two languages" below. If the brief says no text, or the image suits being empty (portrait, pure mood), take path 1. Three cases:

1. **No text (when the brief says so, or the image suits being empty).** In the prompt write `no text, no letters, no logos, no signage anywhere` (if the frame has signs, screens, books or packaging, describe them blurred or turned away, with no readable text).
2. **The poster will add the text themselves.** Ask for a calm zone that belongs to the scene (sky, blurred wall, table surface, shadow), described in percentages of the frame; **do not** write `empty space`, `white space`, `negative space` (the model draws a flat band of colour). Sample: `Keep the upper right third calm and even in tone, part of the real scene (soft blurred wall in shadow), no hard-edged empty rectangle.`
3. **Text printed straight onto the image.** Only when the text is short and the brief really needs it: a quote, a video-cover title. Rules (as in `text-heavy-poster`): text verbatim in quotation marks (exact case and diacritics), a text table T1, T2, layout by zone, a `[TEXT TO RENDER]` block, check every character at 2K before upscaling to 4K.

Choose the path by length (three paths: A = the model prints it directly; B = the model prints it, you verify every character and fix before upscaling; C = leave a calm zone and add the text in Photoshop, Canva or Figma):

| Text | Path |
|---|---|
| Short, about 1–4 words, few stacked diacritics, no numbers | A: the model prints it; check every letter and mark; if wrong, switch to C |
| Longer text, several lines, numbers, dates, long proper names; or a script with many stacked diacritics (e.g. Vietnamese) beyond a few words | C (or B with a letter-by-letter check): the background has a calm zone, the poster adds the text with a font that has full diacritic support |
| More than 5 text blocks, tables, a carousel with lots of text per slide | switch entirely to `text-heavy-poster` |

(The thresholds mirror `text-heavy-poster`, "choosing the text path"; if that skill changes them, change them here.)

**Two languages (primary + secondary):** the primary-language line is large and short, and is what the model prints (path A); the secondary-language line is smaller, lower in hierarchy, in its own zone beneath. If the secondary line exceeds path A's limit, **do not let the model print it**: leave a calm zone for the poster to add it. The two lines are never fused into one block; the primary : secondary type-size ratio is about 2 : 1.

When printing text in a language with stacked diacritics (e.g. Vietnamese), use the sentence: `Render these lines exactly, character for character, with every tone mark and diacritic kept on the correct vowel; do not translate, do not add any other text` and add to AVOID `no missing or swapped diacritics, no look-alike letters, no invented words`.

After the image exists (the person running it does this): read every character against the text table; a wrong letter is a serious fault, there is no "close enough".

## 8. Prompt template

One shared template (one code block per image, English, sentences that describe relationships clearly, no keyword chains):

```
[FORMAT] <post type: mood still / behind-the-scenes / quote card / video cover / portrait / concept illustration>, <ratio>, for <platform>.
[REFERENCE ROLES] <each reference image named by what it shows: what to take, what to ignore. Omit if none>
[SCENE / VISUAL] <subject, setting, one clear focal point, one small human-feeling detail, what is happening>
[LIGHT & CAMERA] <light direction + quality + Kelvin; focal-length equivalent, depth of field, point of focus, grain>
[COMPOSITION & SAFE ZONE] <where the subject sits as a percentage of the frame; which edges stay clear (platform safe zone); calm area for text or logo, if any>
[SERIES LOCK] <paste the locked block from the channel>
[COLOR PALETTE] <3-4 colours, hex from the brand when given, each tied to an object or light>
[TEXT] <"no text, no letters, no logos anywhere"  OR  the text block from text-heavy-poster with T1, T2 verbatim in quotes>
[AVOID] <one merged block>
resolution: 2k   (when the model supports it)
```

Writing rules:

- **The body is affirmative only;** whatever to avoid goes in AVOID.
- **One main point of view,** one small everyday detail (a damp patch, a fabric fold, steam) so the picture does not read as stock.
- **No vague words** ("beautiful", "high quality", a lone "cinematic"): replace with light direction, Kelvin, focal length, grain, surface.
- **Speeds, sizes, atmosphere as numbers** ("haze visible at 15 metres", "subject fills 40% of frame height").
- **Interrogate each key verb and adjective:** ask "what is the most common meaning, and what other object or action could the model draw?", then replace with something visible. For words that have caused errors (e.g. "fly" for a wingless character, "both front legs" in a half-body crop, "eyes wide"), look up the table of error-causing words in `single-shot-video-prompt` (consult that table and its character-description advice only). In a crop that cuts the body, state the number of visible limbs as a number and what lies outside the frame.
- People in the image: describe what is visible (approximate age, build, clothing, gaze), no real names; real skin with pores and natural light.
- References: at most 3, each with one job and "ignore what". Do not feed the previous draft of the same image when you want a new composition.

Merged AVOID block (keep only the sentences that fit the image, drop overlaps):

```
no AI artefacts, no smeared or invented lettering, no plastic or waxy surfaces, no cartoon rendering,
no extra fingers or limbs, no melted or doubled objects, no HDR halos or oversharpening, no flat
fluorescent light, no stock-photo poses, no generic over-staged look, no unrelated logos, no watermarks,
no artificial sheen on skin or hair, no flat solid colour bands or hard-edged empty rectangles,
no <the brand's forbidden items>
```

With people add: `no distorted or uncanny faces, no uneven eyes, no warped hands, no over-smoothed skin, no stiff posture`. With text add: `no extra text outside the quoted lines, no garbled letters`.

## 9. Models

As seen when this skill was written; re-check with the model-listing tool when running; take prices from the cost-estimate tool, never hard-code them.

| Job | Model | Notes |
|---|---|---|
| Scenes, mood, behind-the-scenes, idea illustration, backgrounds for quote cards | Nano Banana Pro (`nano_banana_pro`), 2K | default |
| AI-character portrait with a stable face, people that look like real photos | Higgsfield Soul (Soul 2.0 or Soul Cinema) with the character sheet as the face reference | sheet made with `character-sheet` |
| Images with text printed directly (path A, step two of path B) | GPT Image (version 2.6 at the time) | verify every diacritic when the text has them |
| Upscaling to 4K | an upscaler tool | only after any text is correct at 2K |

Put the intended model and a short reason on the first line of each image; whoever runs it may change it.

## 10. Self-check table (run on every prompt before delivering)

| # | Ask | Passes when |
|---|---|---|
| 1 | Does the prompt stand alone? | everything needed is in the code block (lock block copied verbatim, no "like the previous image") |
| 2 | One main point of view? | one subject, one small secondary detail, nothing scattered |
| 3 | Are the brand's colours and style now visible sentences? | colours with hex and role, style as camera and light values, no font name or style name |
| 4 | Any banned word of the brand left? | none in the body; in AVOID if it is a shape |
| 5 | Safe zone right for the platform and ratio? | subject, face and text sit outside the covered bands (section 6) |
| 6 | Text per the rules? | default one short line (a brief saying no text gets `no text`); text verbatim in quotes, path matching its length, long secondary lines left for the poster |
| 7 | Any invention? | no figures, benefits, praise, names; cosmetics not like medicine |
| 8 | Logo? | not drawn; calm corner left |
| 9 | References? | at most 3, each with "take what, ignore what", no `@Image N` |
| 10 | Key verbs and adjectives interrogated? | no word from the error-causing table; no vague words |
| 11 | Visual system kept? | the same lock block as the other images; only one deliberate change |
| 12 | People, characters? | face from the character sheet if recurring; limb counts in cropped frames written as numbers; real skin |

A single "No" means not passed: fix and re-check. The same fault surviving more than 3 fix rounds: stop, say what was tried and propose another approach. Record the rigor used: images about to be posted publicly or for a client get **Deep** (re-read the whole table, ask a fresh pair of eyes to review if possible); drafts get **Quick**.

## 11. Two ways to run

- **Inside an automated pipeline that pastes this skill into its instructions:** deliver only the prompts and the self-check section. The pipeline quotes prices, the human approves cost, and images are generated there.
- **In chat with the user:** after the prompt, present 4 parts: the prompt, model and ratio, the price (looked up with the cost-estimate tool, never guessed), which reference image plays what role. Ask the user for an explicit go-ahead ("Run" / "Not yet"). Generate only after they agree, one version at a time. Two failures of the same kind: stop and propose another way (switch model, move text to path C), no third run.

## Related skills

- Text-heavy images, text carousels, tables, posters, the template with `[LAYOUT BY ZONE]`, the three text paths, 2K spell-checking: `text-heavy-poster`.
- Product as the hero: `product-photography`. Face-locking character sheets: `character-sheet`.
- Captions, tone of voice, posting schedule: `social-captions`, `brand-voice`, `content-calendar`.
- Logos and brand books: `logo-design`, `brand-book`.
- Turning an image into video: the video prompt skills (`single-shot-video-prompt`, `ugc-video-prompt`, …).

## Do NOT use when

- Text is the main part of the image, or the post is a carousel whose every slide has a headline and paragraph → `text-heavy-poster`.
- The product is the hero and needs an exact label and shape → `product-photography`.
- Paid ads with several audience angles → `product-photography` (ad sets) or `text-heavy-poster` (ad sets).
- Creating a new character sheet → `character-sheet`. Video, clips, UGC → the video skills.
- Image sets that must follow an e-commerce marketplace's rules: not covered; tell the user.

## Self-check before delivering

- Each image has an English prompt in a code block that stands alone, with lock block and AVOID; no names of people, magazines or other brands.
- The assumptions table covers every gap; the brand profile became visible sentences; no banned word slipped through.
- Safe zone matches the platform; each ratio is its own image; text follows section 7 (default: one short line).
- No invention; cosmetics not like medicine; logo not drawn.
- Section 10 table run with no "No" left; rigor level recorded.

## Examples

**Good 1.** Brief: "Facebook post about a slow morning at work, 1 image, 4:5, caption: 'One coffee, one empty frame.' Channel: a small coffee roaster, slow tone, deep teal and cream." Correct result: type 1 or 2, 4:5, `no text`; an assumptions table (the brand forbids nothing, I chose Nano Banana Pro); a prompt with the lock block (3200K light from the left, 50mm, film grain, teal #0F3D3E and cream #F2E8D5), subject in the lower-left half, calm area at upper right because Facebook crops slightly, full AVOID block; the self-check table passed 12/12.

**Good 2.** Brief: "16:9 YouTube cover, title 'Slow Roast' and subtitle in another language beneath." Correct result: type 4; short text so path A; text table T1 "Slow Roast" (large), T2 (smaller, its own zone, flagged "few words with stacked diacritics: check every mark"); lower-right 12% × 8% kept clear; one large high-contrast subject.

**Bad 1.** Same brief as Good 1. The prompt reads "beautiful cinematic coffee photo, high quality, in the style of [a named director]", prints a long sentence directly on the image, places it at the bottom edge, has no lock block, states no ratio, and says "I made 3 versions for you to choose from". Why it is wrong: vague words and a person's name as an anchor; long text left to the AI and dropped into a covered area; no lock block so later images drift; several versions at once; the image repeats a caption needlessly.

## Credits

Original work, written with ideas borrowed from the sibling skills `text-heavy-poster` and `product-photography` (text paths, safe margins, reference-role wording). Safe-zone values are conventions, not platform specifications.
