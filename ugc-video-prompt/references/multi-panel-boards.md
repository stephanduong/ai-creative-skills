# Multi-panel boards: keeping character and product consistent, board clean-up, checks, 4-gate approval

Used for formats with several cuts in one clip: E unboxing, F try-on, G tutorial, H voice-over (and format A told as a story with several cuts, when wanted). Formats A, B, C, D work without boards.

## 1. What a board is and why

One 21:9 landscape image divided into 9:16 vertical panels side by side; each panel is ONE scene of the clip. The image model draws the same person and the same product in every panel, so scenes match; then the board goes to the video model as a map of scene order, each panel becoming a hard cut.

| Format | Panels per board |
|---|---|
| F try-on (and A told as a multi-cut story) | 8 |
| E unboxing, G tutorial, H voice-over | 4 |

One board = one clip (4–15 s). A video longer than 15 s uses several boards and clips joined in post. Board K > 1 takes the previous board (the CLEANED and CHECKED version) as a reference for continuity. Make boards ONE AT A TIME; the next board starts only after the previous is approved.

## 2. Writing the board prompt

- Assign each supplied image a role IN WORDS, never "@Image1": "the product reference sheet supplies the exact product shape, colour and label wording only — ignore its white background; the character sheet supplies face, hair, build and outfit only — ignore its plain background and flat light; the previous storyboard sheet supplies continuity of room, light and outfit only". Max 3 images: product, character, and (one of) the previous board or the real box photo. Unboxing with both a box photo and a previous board: prefer the previous board from board 2 (the box panel exists only on board 1).
- Geometry: "one 21:9 horizontal sheet, exactly [4 / 8] vertical 9:16 panels side by side in a single row, thin neutral gutters, every panel a photoreal phone-camera frame".
- One line per panel: the panel's role, shot size (TIGHT CLOSE-UP / MEDIUM CLOSE-UP / MEDIUM / THREE-QUARTER / FULL-BODY WIDE…), camera (propped still / selfie / operator POV), each hand's job, product state (closed / open), box or bag state.
- Adjacent panels use different camera angles; 4 panels must cover close, medium and wide.
- Each panel is MID-ACTION, never a posed shot.
- NO text anywhere in the image, except the real printed text on the product: "no captions, no labels on the panels, no numbers, no watermark; the only text anywhere is the real printed label on the product".
- Paste the label lock, hand lock and box/bag lock (`product-handling.md`, `unboxing.md`, `try-on.md`).
- No mirrors, no reflections, no filming phone visible.
- Model (verify with the tool): GPT Image 2.6 (`gpt_image_2_6`), 21:9, 2k, high quality.

## 3. Board clean-up (mandatory step, never skipped)

A fresh board often has waxy skin, fake lighting and a slightly warped product. After EVERY raw board, run one clean-up: Seedream 5.5 (`seedream_5_5`), 21:9, 2k, with the raw board as the only image. Clean-up prompt (rewritten from the source idea):

```
Keep exactly the framing, composition, panel layout, camera distances, poses, identity, body, the
product's geometry and its real printed label. Change only the micro-realism: natural skin and
material texture, gentle daylight, fine phone-sensor noise, an authentic phone photo with deep
focus. Keep face proportions exactly. Avoid waxy skin, beauty filters, oversaturation, HDR glow,
oversharpening and cinematic background blur. Add no watermark and no text.
```

- Clean-up is its own generation: present the 4 parts and wait for a go-ahead (SKILL.md).
- Keep raw and cleaned boards as separate files with different names (`film-folder-structure`). Never call a raw board a cleaned board.
- Only a CLEANED and CHECKED board may serve as a reference for the next board or a clip. If clean-up fails, stop the steps after it; do not fall back to the raw board.
- Never erase the product's real label during clean-up.

## 4. Checking the cleaned board (on the real pixels)

Check only when you can actually view the image; if you cannot, say "I couldn't view it, please check these points". Check:

| # | Question | Passes when |
|---|---|---|
| 1 | Right person? | same face, hair, build in every panel; matches the character sheet |
| 2 | Right product? | shape, cap, colour, size against the hand, label text match the real photos; exactly ONE product |
| 3 | Right panel count and rhythm? | exactly 4 / 8 panels; each panel a different action; box/bag/cap state correct per panel |
| 4 | Clean of text and AI errors? | no odd lettering, no warped label, no third hand or extra fingers, no mirror, no phone |

A single "No" means not passed. Report like: "Checked the cleaned board: 3/4 passed; item 2 is off: the cap lettering in panel 3 is warped." Then ask Approve / Needs changes.

## 5. From board to clip

- Video model (verify with the tool): Seedance 2.5 (`seedance_2_5`), reference mode (`omni_reference`), 9:16, 1080p for the final. The model accepts 4–30 s; the source workflow kept each clip at 4–15 s.
- Images supplied (max 3, roles in words): the cleaned board, the character sheet (not needed for format H), the product photo. The board is a map of ORDER and SHOT SIZE, not a mould to copy frame by frame: the prompt must be rich in motion (at least 5 concrete motion details per cut, one progressing motion within the cut); a thin prompt makes the model copy the board into stiff stills.
- Each cut carries a timecode: "Cut 1 (0-3s) — ...". The first three cuts (or first seven of 8 panels) end with the exact words "Hard cut to.".
- Still camera: avoid the words "handheld", "shake", "drift", "wobble", "sway" in that cut (they make the camera tremble). Selfie camera: the holding arm may show at the edge; the phone is never in frame.
- Never mix a first-frame image with reference images (first-frame rule in `single-shot-video-prompt`). The board always goes in the reference role.
- Audio: per SKILL.md "Voice by format": E–H have no voice in the clip; a multi-cut format A speaks inside the clip from a voice file. Never music.

## 6. 4-step approval (credit-saving pattern)

Never run the final before all 4 gates. Ask at each gate with explicit options.

| Step | What the user receives | Costs credits? | Options |
|---|---|---|---|
| 1. Board plan | a text table: one line per panel (role, shot size, camera, hands, product state); then (if approved) the board image → cleaned board | the text plan: no; board image and clean-up: yes, one go-ahead each | Approve / Needs changes; Run / Not yet |
| 2. Exact script | locked lines split by cut with timecodes, already passed through truth mode and line filtering | no | Approve / Needs changes |
| 3. Draft prompt | the full clip prompt in a code block + "Images supplied" + the risks you see (e.g. music may leak, label may warp) | no | Approve / Needs changes |
| 4. Final | the 4-part presentation with price; Seedance has a 480p draft (cheap, then upgraded to 1080p within a limited window): show both prices so the user can choose draft first or straight to final | yes | Run / Not yet |

Draft price and upgrade method come from the cost-estimate tool at presentation time; do not hard-code them.
