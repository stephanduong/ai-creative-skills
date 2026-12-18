# Templates and notes for each post image type

Every template below is a sentence skeleton to adapt, not a mandatory mould. Always add the `[SERIES LOCK]` block, `[AVOID]` and a `[TEXT]` line as in SKILL.md section 8. Prompts are written in English; text in curly braces is a slot to fill.

## 1. Mood still (4:5)

A quiet moment, an object or a corner, a small figure in the frame or none. The feeling comes through light and breathing room, never through an emotion label.

```
[FORMAT] Mood still, 4:5, for Instagram feed.
[SCENE / VISUAL] {a quiet corner: e.g. a window seat at early morning, one ceramic cup, steam rising slowly},
one small lived-in detail {a folded cloth with a crease}. No people.
[LIGHT & CAMERA] Single soft window light from camera left, 3200K, long gentle shadows; 50mm equivalent,
shallow depth of field focused on the rim of the cup, fine film grain.
[COMPOSITION & SAFE ZONE] Subject in the lower-left third, filling about 35% of frame height; upper right
third calm and soft in tone (part of the real wall); 6% margin kept clear.
```

Note: describe the feeling with visible things ("steam rising slowly", "light moving across the table"), not "peaceful mood". Include one everyday detail so it does not look like stock.

## 2. Behind-the-scenes, workspace (4:5)

A desk, a screen, tools, hands at work. Honest rather than glossy; a little deliberate mess is fine.

Fill in: which object is in the foreground, what is half-done (a hand holding a stylus, a screen turned at an angle with content **blurred or abstract, no readable text**), two light sources (warm desk lamp + cool window light). Hands: write "exactly five fingers on the visible hand". Print no text on screens or paper; if the brand has a logo, leave a corner, do not draw it.

## 3. Quote card (4:5 or 1:1)

A good background, a calm zone for text, one short line. Three ways (SKILL.md section 7):

- A short line (up to about 8 words) in a simple script: path A, one T1 block in one zone.
- A longer line, or a script with many stacked diacritics, or a bilingual pair: the background has a calm zone, the poster adds the text (recommended).
- Many lines, many quote slides: switch to `text-heavy-poster`.

```
[FORMAT] Quote card background, 4:5.
[SCENE / VISUAL] {soft textured wall in shadow with a thin band of window light / dusk gradient over still water}
[COMPOSITION & SAFE ZONE] Calm, evenly toned area across the central 50% of the frame, part of the real
scene (not a flat band); 10% margin on all edges.
[TEXT] (path A) T1: "{exact quote}" set in {refined high-contrast serif, generous spacing},
centred in the calm area, warm cream on the dark ground. Render exactly this one text element and no other text.
   (path C) no text, no letters anywhere.
```

Do not use big quotation marks or quote icons as decoration unless the brand wants them (models often draw them wrong). Do not attribute a quote to a real person unless the user supplied that; do not invent a source.

## 4. Video cover (9:16 or 16:9)

- 9:16 (Reels, TikTok, Shorts): subject and text in the middle frame, avoid the top 14% and the bottom 25–30% and the right column 15% (see `safe-zones.md`). A Reels cover is also cropped to 3:4 by the grid: the subject must survive in the central 3:4.
- 16:9 (YouTube, Facebook Watch): one big subject, strong contrast, few small details, readable at thumbnail size; keep the lower-right corner clear (duration label).
- Text: at most one short title (1–4 words). More → add it by hand or use `text-heavy-poster`.
- The cover must be **a frame that could really appear in the video** (the same character, setting and light as the video), or viewers see a mismatch between cover and content. If a scene from the video exists as a reference, use it: "take the light, palette, character; ignore the layout".
- A cover for an AI film: use the `text-heavy-poster` template ([FORMAT], [REFERENCE ROLES], [SCENE / VISUAL], [LAYOUT BY ZONE], [COLOR PALETTE], [AVOID]).

## 5. Multi-image set, one system (3–10 images, 4:5)

Plan first (one line per image: content, shot size, ratio), then write each prompt. Rules:

- The same `[SERIES LOCK]` in every image; image 1 is the anchor, later images use image 1 as a reference "take the palette, light and grain; ignore content and layout".
- Vary shot size across images (wide, medium, close, detail) for rhythm; never vary the light.
- Image 1 is the cover (clearest subject, fits the central 3:4); the last image closes (leave a calm zone if the post needs a call to action).
- If every image has its own text, it is a text carousel: switch to `text-heavy-poster`.
- Each image is one picture and one prompt; never merge several slides into one image.

## 6. AI-character portrait (4:5 or 9:16)

- Face: from the character sheet image (`character-sheet`); if no sheet exists, record the assumption "one-off image, face not locked" and tell the poster that later images will have a different face.
- Model: Higgsfield Soul (2.0 or Cinema) when a consistent face matters; Nano Banana Pro when the face need not match.
- Describe with visible things: approximate age, face shape, hair, clothing, gaze, posture. No real person's name, no "looks like actor X".
- Real skin: pores, a few stray hairs, single-source light; no plastic gloss.
- Crops that cut the body: state the number of visible limbs as a number and what lies outside the frame; for hands, "exactly five fingers" when they are in frame.
- Non-human characters (animals, creatures): describe by visible shape; check the error-causing-words table (in `single-shot-video-prompt`) before choosing verbs.
- Cosmetics: a person using a product → `product-photography` (in-use or model styles).

## 7. Idea illustration for a caption (4:5 or 1:1)

An abstract idea ("slowing down", "feeling lost") becomes one metaphorical object or scene.

- Choose **one** metaphor; do not stack symbols (no clock + tree + person at once).
- Build the scene like a real photograph (materials, light, depth) unless the brand wants an illustration; for an illustration, describe the line quality (pencil line, flat watercolour) rather than an artist's name.
- No text, no symbols that contain text. Sensitive themes (health, mental state): a gentle image, no clinical imagery.
