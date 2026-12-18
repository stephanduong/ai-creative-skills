---
name: character-sheet
description: "Write character-sheet prompts for Higgsfield Soul 2.0 and Soul Cinema so one AI character keeps one face across every image and video: a 3-panel sheet (full body, 90-degree side profile, frontal), a close face-anchor portrait, paired sheets and look changes that keep identity anchors, face-only fixes on an existing sheet, swapping one item, and masked or face-painted characters. Includes tested wording for background, lighting, pose, real (non-plastic) skin and brand-free clothing, plus 10 fixes for common Soul failures. Use when the user says: create a character, make a character from this photo or description, character prompt, character sheet, character card, paired sheet, face anchor, fix the face, change outfit / hair / age, or sends a character profile (name, bio, appearance) or a reference photo of a look, even without the words character sheet. Not for video prompts: use ugc-video-prompt for selfie-style clips and single-shot-video-prompt for cinematic shots."
---

# Character Sheet for Higgsfield Soul

This skill writes prompts for a character sheet: the standard image that every later image and video of a character follows, so the face does not change.

## How to answer

- **Commentary in the user's language; every image-generation prompt is ALWAYS in English, inside a code block.**
- Keep answers short, no hedging.
- When fixing, deliver the COMPLETE rewritten prompt, never a diff.
- For a batch of 5 or more prompts, collect them in one document file.
- The aspect ratio is set in the platform's interface, but the line "16:9 aspect ratio" still stays in the sheet's text (standard practice).
- Be honest about generation risks: say what Soul may fail to keep and why, in plain words, so the user knows where a re-run may be needed.
- When finished, say which skill you used.

## Two-pass workflow for one character

1. **Soul Cinema: the face.** One separate prompt: a TIGHT portrait (head and shoulders) with maximum identifying detail. This close portrait is the anchor; it is never regenerated.
2. **Soul 2.0: the looks.** The 3-panel sheet and full-body outfits are assembled around the locked face (same identity anchors, verbatim).
3. **Assemble** in Seedream / Nano Banana / ChatGPT around the untouched portrait; changes (a scar, hairstyle, item, stain) are done surgically with a masked selection. A fix on a finished sheet goes through the face-fix command (below), not a regeneration.

If the user asks for "a character" without details, default to the 3-panel sheet. Make the Soul Cinema face prompt when the user asks about the face / anchor, or "what does she look like without the outfit".

## The 3-panel sheet

Panel 1: full body / Panel 2: side profile, MEDIUM bust (exactly 90°) / Panel 3: frontal, MEDIUM bust. Block order in the prompt:

```
[Opener: background + photo block + no-IP + face consistency + CRITICAL IDENTITY + "FULLY CLOTHED in the same outfit in all three panels"]
Panel 1 (left third) - Full body shot: [pose + expression]
Panel 2 (center third) - Side profile MEDIUM bust portrait: [canonical framing + what is visible]
Panel 3 (right third) - Frontal MEDIUM bust portrait: [canonical framing + expression]
Important framing rule for panels 2 and 3: face occupies upper-middle third of the panel, shoulders and upper chest fully showing, NO tight extreme face crops.
Character - strict facial consistency: [ethnicity, age, skin, face, hair, (anchors), makeup/grooming line, build]. Realistic human anatomy, five fingers per hand.
Outfit (identical in all three panels, [aesthetic]): [items with no-IP qualifiers] + Modest block.
Lighting & rendering: [light] + Face must remain identical across all three panels - same bone structure, same signature anchors, same person photographed three times. Panels 2 and 3 strictly medium bust framing, never tight face crops. [palette] palette, [quality line].
```

**Exception for animal characters or characters that run or fly:** all three panels are full body: front view, 90° side view, and back view (replacing the medium-bust panels 2 and 3).

### Background (choose one)

- **Default (flat grey):** `smooth solid plain mid-grey seamless studio background, one perfectly even flat grey tone with no texture, no mottling, no gradient, no vignette, the floor blending into the same flat grey`
- **"Alive" (use when the user complains it looks too AI / pasted onto the background):** `neutral mid-grey seamless studio backdrop with a soft mottled painterly texture and a gentle natural vignette toward the frame edges, the floor fading into the same grey` + always add: `The subject stands well in front of the backdrop with a soft natural shadow falling behind him/her - real photographic depth and separation from the wall.`
- **White:** `clean pure white seamless background`

### Photo block (stitched into the opener)

Editorial / beauty characters: `Editorial fashion photography, shot on Hasselblad, 85mm f1.4, shallow depth of field, hyperrealistic, ultra detailed skin texture, 8k`.
Dark / cinematic characters: `Photorealistic cinematic character photography, shot on a cinema camera, 85mm, hyperrealistic, ultra detailed material textures, 8k`.
Always follow with the anti-plastic-skin block: `photorealistic with completely matte unretouched natural skin showing authentic visible pores, fine peach fuzz, natural skin imperfections, real human texture, no plastic skin, no doll-like overdone features, no airbrushing, no skin smoothing, no porcelain finish, no CGI rendering`.
NEVER write "porcelain skin" as a desired look; it produces plastic skin.

### Lighting

- Lively, everyday: `Professional studio beauty lighting - large soft flattering light sources with gentle wrap-around falloff, soft natural shadows behind the subject on the backdrop, delicate natural sheen on the skin, no harsh speculars, no over-glamour` OR `Soft directional studio daylight from one side like a large window - gentle natural falloff, soft real shadows behind the subject, real lookbook photography depth`.
- Dark characters: `Low-key moody directional studio lighting from a high frontal-side angle` + always `both sides of the figure still clearly readable for reference`.
- "Perfectly even flat lighting + no specular highlights" turns the image dry and CGI-like; do not use it for lively characters.

### Pose

Lookbook feel, not a passport photo: for full body, weight on one leg, a hand in a pocket or on a bag strap; for frontal, `calm soft editorial gaze, relaxed alive eyes, the faintest hint of warmth at the corners of her lips`. A hard "passport-photo, NO smile" gives a dead or creepy stare; use it only when the user explicitly wants an ID-photo look.

Body symmetry: for a symmetrical pose, spell it out: `BOTH arms hanging identically, shoulders perfectly LEVEL` + in the anatomy part `PERFECTLY SYMMETRICAL PHYSIQUE - both shoulders same height and width`; describing the arms in two different positions yields uneven shoulders in the image.

## Mandatory rules

- **Identity anchors: 2-3 per character** (a mole, a scar, freckles, odd-coloured eyes, one accessory). Write them as `(signature anchor - X; second anchor - Y; third anchor - Z)`. Do not repeat an anchor across characters in the same batch. **For a paired sheet or a look change, copy the anchors VERBATIM**; only hairstyle / makeup / expression / outfit change.
- **Drift-prone points:** a lead character has a "drift-prone points" entry in the project's character notes (fur or skin texture, horn or ear shape, prop length, head proportions), approved together with the sheet. Every IMAGE prompt featuring the character copies this entry in words, in addition to attaching the sheet as a reference (if you only write "same as the image", the model redraws it differently). CLIP prompts that already have an image do not copy it.
- **Male characters:** a grooming line (`Soft natural masculine grooming with no visible makeup... matte-natural skin finish` + beard: either a specific stubble style, or `completely clean-shaven smooth face without facial hair`) + the **LEAN block, always included** (Soul tends to make men heavier): `LEAN ANGULAR face - NOT round, NOT chubby, NO double chin, NO neck fullness, sharp defined jawline with visible bone structure` and in the body part `LEAN ATHLETIC build - NOT heavyset, NOT bulky-fat`.
- **Female characters:** a makeup line is mandatory: either `COMPLETELY BARE NO-MAKEUP FACE - absolutely no makeup...`, or a specific makeup look used as an anchor (for example `GLOWING MINIMAL NATURAL MAKEUP - fresh dewy-but-matte skin finish, groomed natural brows, a hint of mascara, soft natural rosy lip tone`).
- **The Modest block is mandatory:** `Modest fully-clothed editorial styling, no sexualized framing, no revealing styling, opaque thick fabric only, no see-through fabric, no body emphasis, conservative natural styling, fully covering torso.`
  Fixes: spaghetti straps -> a fully closed top; off-shoulder -> bateau neckline; sheer fabric -> opaque fabric; short skirt -> thick tights; crop top -> hem reaching a high waist, "only a narrow sliver of midriff".
- **No-IP (no copyright contact):** `No real brand logos, no commercial branding, no copyrighted graphics or text, no monogram patterns, no designer brand prints, no copyrighted accessories. No celebrity likeness, no real-person likeness, no movie character references - character is an original generic {archetype} archetype only with his/her own original face. ALL graphics and patterns must be original generic abstract designs.`
  If a reference image shows a celebrity or a film character, take only the archetype / style / build; the face and designs are original (for a caped-vigilante look: no pointed ears, no chest emblem; for sneakers: `strictly not a three-stripe layout`). EXCEPTION: the user's own product or their client's product: write the brand verbatim + `The [product] worn is the model's own branded product - keep all branding details exactly as specified.`
- **No weapons on the sheet:** `His hands are EMPTY in every panel - no weapons anywhere on the sheet` + empty sheaths / racks (`EMPTY holster`, `twin EMPTY scabbard mounts`). In video, weapons return through a line `Action-critical prop for this shot only: ...`.
- **Key props / styling** (glasses, face paint, jewellery, wet hair, paint) -> always `identical in all three panels`.

## Fixes proven on Soul 2.0 (breaking one = a wasted generation)

1. **Tail cut-off:** keep the prompt at about 3500 characters or fewer. Everything crucial (age, ethnicity, gender, bald / beard / face paint, FULLY CLOTHED) goes in the OPENING paragraph; Outfit goes before / right after the Character block. Soul silently truncates the tail of a long prompt (it has produced a nude old man, and a 40-year-old in place of an 82-year-old).
2. **Negatives are ignored:** "sunglasses OFF" is ignored. Write the positive: `completely bare face with her eyes fully visible, no eyewear of any kind`, and do NOT mention the word "sunglasses" in clean panels. An accessory in panel 1 still leaks into panel 2 about half the time: tell the user honestly and fix it by re-running.
3. **Closed neckline for women:** "high neckline" is ignored; `TURTLENECK` works.
4. **Ethnicity:** "Caucasian" is ignored for glamorous archetypes. Write `EUROPEAN woman/man with FAIR LIGHT PALE skin`.
5. **Age:** old: `genuinely elderly, visibly aged wrinkled face, NOT young, NOT middle-aged`; softer: `exceptionally well-preserved X-year-old who looks like ... in her late 60s` + `NO deep heavy furrows, NO leathery texture`. Young: `clearly reads EARLY TWENTIES - NOT thirty, NOT mature: soft youthful cheeks, smooth unlined forehead`.
6. **Strong features** (bald, long beard, face paint, oversized glasses): stitch them in three times: opening paragraph + each panel + the Character block. Otherwise Soul drops them.
7. **Jewellery by count:** `exactly TWO slim gold bangles on one wrist and none on the other`, otherwise you get a pile of bangles. For a small item hidden under a beard or collar, say where it shows (`visible at the sides of the neck where the beard narrows`).
8. **Outfit drifts between panels** -> lock it three times: the opener `She wears ONE SINGLE OUTFIT across the entire sheet`, panels 2/3 `wearing the SAME [coat] over the SAME [top] as in the full body shot`, and the heading `Outfit (identical in all three panels...)`.
9. **Eyes without a contact-lens look:** `natural soft green eyes - muted sage-green with warm hazel flecks, NOT saturated emerald, NO colored-contact-lens look`.
10. **Alive, not sterile AI:** textured grey backdrop + a shadow behind + directional light + a lookbook pose (see above). A flat even background + a passport face = a "sticker".

One more common failure (unnumbered): image models often ignore left / right on a character (horns, spots, one-sided props). If a sheet fails left / right more than twice while everything else is fine, pick the nearest version and then edit the text description to match the image (the sheet becomes the standard) instead of running a third time. Do not flip the image horizontally yourself (flipping swaps the side of the identity anchors).

## Masked or face-painted characters

When the face is covered, identity anchors move to the visible skin (stubble, a scar on the chin / lip) and to fixed costume details (a specific groove on a helmet, rows of buckles, a belt buckle).

Face paint is `REAL greasepaint sitting on real human skin: visible pores and stubble showing through the paint, cracked and faded in places` + the pattern is an anchor `identical in all three panels`.

Masks / helmets: describe the geometry (dome, slits, rim) and wear in concrete terms; for a "half helmet with an open mouth" write `ends in a clean ANGULAR LOWER EDGE just above the mouth - mouth, jaw and chin fully EXPOSED`.

If the character also has a civilian (unmasked) sheet, the visible anchors must match it verbatim.

## Face prompt for Soul Cinema (the anchor)

`Cinematic close-up portrait photograph of a real man/woman - head and shoulders framing, face filling the frame at maximum identity detail.`
+ the photo block + the anti-plastic-skin block + a not-a-celebrity line + one Character block with maximum facial detail and the anchors + a neutral clothing base (plain black tee) + lighting with the note "every pore and scar clearly readable". No outfit, no pose, no panels.

## Face-fix (pass 2)

The left full-body panel is blurry or shows a different face -> one edit command that redraws ONLY the head:

```
Edit the existing image. Keep the three-panel layout, {bg} background, outfits, poses and both right portrait panels completely unchanged.

LEFT PANEL FACE FIX: In the left full-body panel, redraw ONLY the head and face of the {woman/man in outfit} so it becomes the same identical face as in the frontal portrait panel on the right - identical facial structure, identical features, {anchors verbatim}. Make the face sharp, crisp, photorealistic, with natural matte skin texture and correct proportions at full-body scale - no blurry, no mushy, no simplified face. Do not change the pose, body, {outfit} or framing of the left panel.

Photorealistic result, no plastic skin, no smoothing, preserve the original lighting and colors.
```

Glasses / head tilt / raised hands: lock them explicitly so the editor does not "remove" them. To swap one item: `Replace ... in every panel where visible. Match fabric texture, stitching and lighting exactly. No other changes.`

## What NOT to do

- Do not run test generations unless asked: the user wants the prompt right away, without trial runs (test only when they say "try it" / "check it").
- Do not deliver a diff instead of the complete prompt.
- Do not ask more than one clarifying question: at a fork (background, the state of a pair, glasses on the face vs in the hand) pick a sensible default and say in one line how to change it.
- Do not write an aspect ratio outside the standard line, and do not add a NEGATIVE CONSTRAINTS section.

## Handing off to other skills

A finished sheet is the `@image1` input for `ugc-video-prompt` (selfie-style clips) and the character reference for `single-shot-video-prompt` and `timed-multi-shot-prompt`.

## Self-check before delivery

- English prompt in a code block, long enough but not over about 3500 characters; age, gender and strong features in the opening paragraph.
- 2-3 identity anchors (verbatim for paired sheets / look changes), the Modest block, the No-IP block, the anti-plastic-skin block; men have the LEAN block, women have the makeup line.
- 3-panel sheet: the "16:9 aspect ratio" line, FULLY CLOTHED, empty hands (no weapons), outfit locked three times; animal / running / flying characters have all three panels full body.
- Are the drift-prone points on file and copied into image prompts featuring the character?
- This is an image prompt, so there is no audio; if the user wants a video prompt, switch to a video skill.
- Review rules: give feedback at the right place, cap revision rounds at three, and match depth (quick / normal / deep) to the stakes.

## Examples

**Good 1.** User: "Create an 82-year-old grandmother who loves telling stories, character sheet."
Right result: a 3-panel sheet, `genuinely elderly, visibly aged wrinkled face, NOT young, NOT middle-aged` in the opening paragraph, 3 identity anchors, `Modest fully-clothed editorial styling`, `no real brand logos`, `16:9 aspect ratio`, the complete prompt in one code block.

**Good 2.** User: "The left full-body panel has a blurry face, fix it."
Right result: the complete face-fix command: `Edit the existing image... LEFT PANEL FACE FIX: redraw ONLY the head and face... anchors verbatim`, layout, outfits and poses unchanged.

**Bad 1.** User: "Make a character sheet for a security guard"; the result writes "porcelain skin, passport photo, no smile" and delivers only a patch.
Why it is wrong: "porcelain skin" yields plastic skin, a passport face yields a dead stare, and the complete prompt must be delivered, not a diff.

## Credits

Adapted from a community skill of unknown authorship (`charsheet-soul`, a single SKILL.md with no license stated). This version is a rewrite in English with its full capability kept; examples are newly written.

If you are the original author and want this removed or credited differently, please contact me: https://stephanduong.com/about-me/
