# Format G. Step-by-step tutorial

A character demonstrates real use of the product; each panel is one step. Very suitable for cosmetics (skincare routine, applying lipstick), home appliances, simple tech, food and drink preparation.

Read together with `multi-panel-boards.md`, `product-handling.md`, `script-and-hooks.md`.

## Format-specific rules

- **Analysing the real usage is mandatory.** Steps come from the packaging instructions, the manual, or what the user/client supplies. Never invent benefits or actions the product cannot do. No usage source: ask the user with options: "I'll send the usage instructions" (recommended) / "Describe only visible actions (open, take out, apply), no claims".
- **4 steps per board, numbered continuously across boards:** board 1 = steps 1–4, board 2 = steps 5–8, and so on. If real usage is shorter than the panel count, add a prep step (wash hands, take a small amount) and a closing step (replace the cap, put away). If longer, merge small consecutive actions. If the user supplies a step list, keep it exactly, one step per panel.
- **"Step N — Title" labels are NOT drawn by AI.** Board images and clips stay free of text; the user adds step labels in post (CapCut or similar). Deliver a list of labels and timecodes with the prompt. Reason: AI-drawn text warps, mis-spells, and drops diacritics.
- The top quarter of every cut stays visually calm so the label added later does not cover anything: "the top quarter of every cut stays visually calm for a step label added in post; face and product sit below it".
- One step = one action: each cut changes only one state (open the lid OR take the product OR apply).
- A short call to action in the last 0.5–1 s of the last cut of the FINAL board only (the person pulls the camera close to the face, a hand points down at the bottom edge). It is not a fifth step and has no text. The words of the call (e.g. "link below") are produced in the audio stage with the rest of the dialogue. Other boards have no such moment.

## Number of boards by duration

| Total duration | Boards (one clip each) | Steps |
|---|---|---|
| 4–15 s | 1 | 4 |
| 16–19 s | 2 (split evenly, each clip at least 4 s) | 8 |
| 20–30 s | 2 (15 + remainder) | 8 |
| 31–45 s | 3 (15, 15, remainder) | 12 |
| 46–60 s | 4 | 16 |

Each clip is its own run with its own 4-part presentation.

## Expression arc within a board

Focused preparation (cut 1) → guiding demonstration (cut 2) → focused application/use (cut 3) → satisfied wrap-up, may speak to camera (cut 4). Never repeat an expression in two cuts.

## Camera and hands

- A step needing two hands (unscrewing a lid, holding a jar and scooping, holding a bottle and pumping) → camera PROPPED STILL, no phone in frame.
- A one-handed step (applying lipstick, dabbing cream) → selfie is allowed; the other hand holds the phone out of frame and holds only ONE object.
- Name each hand's job in every cut; the total simultaneous jobs never exceed two.

## Suggested English lock

```
STEP LOGIC: each cut shows exactly one physical step of real use, in this order: [step 1], [step 2],
[step 3], [step 4]. One state change per cut. The cap comes off before anything leaves the container;
once removed it is never described again.
ON-SCREEN TEXT: none. Step labels are added in post; the top quarter of every cut stays
visually calm for them.
```

## Deliver to the user with the prompt

A label table for post-production, for example:

| Cut | Timecode | Label |
|---|---|---|
| 1 | 0–3.5 | Step 1 — Clean hands |
| 2 | 3.5–7.5 | Step 2 — Take a small amount |
| ... | ... | ... |

Labels in the video's language, with correct diacritics; 1–4 words after the dash.

## Format-specific failures

| Symptom | Fix |
|---|---|
| "Step 1" text is warped, mis-accented or odd lettering on the picture | do not ask AI to draw text; ON-SCREEN TEXT: none; add labels in post |
| Wrong step order, or an action the product cannot do | re-read the usage instructions; STEP LOGIC lists every step in order |
| Cream appears before the lid is opened | the sentence "The cap comes off before anything leaves the container" |
| Applied to the wrong place (lipstick on a cheek) | the application-place table in `product-handling.md` |
