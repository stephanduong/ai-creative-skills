# Format H. Product as the hero, off-screen voice-over

The product is the main character in every cut. A person, if present, is only supporting: hands only, cropped body, the operator's point of view, or far away; no locked face, no talking to camera. The words are an off-screen voice-over. Very suitable for cosmetics, household goods and food.

Read together with `multi-panel-boards.md`, `product-handling.md`, `script-and-hooks.md`.

## When this is the format

- The user wants the product described in a voice-over. A SILENT product ad with no words is not this format: use `single-shot-video-prompt` (one shot) or `timed-multi-shot-prompt`.
- You need real product photos (ideally the 4-angle set from `product-photography`). If there are none, stop; do not substitute stock or AI images.

## The voice-over is made in the audio stage

By house rule the generated clip has NO voice: only sound effects and room tone. The voice-over (the locked script) is recorded or synthesised in the audio stage and laid under the picture in editing (`ai-film-post-production`). Therefore:

- Any person in frame keeps their MOUTH CLOSED: no lip movement, no talking gesture to camera.
- The voice-over script is still written and locked BEFORE generating the clip, split to match the 4 cuts, so the picture leaves room for the words.
- The video prompt does not contain the voice-over lines (the model would try to speak them or paint them as text).
- The voice-over's gender is decided once; any supporting person in frame matches it.

## The 4-panel flow of board 1

| Panel | Role | In frame | Suggested camera |
|---|---|---|---|
| 1 | INTRODUCTION | the product in its proper place (bathroom shelf, desk); not yet used; environmental movement (light sliding, a curtain stirring); no person, or only one hand at the edge | still, wide |
| 2 | USE — ANGLE 1 | the product working: the mechanism running, the target reacting (mist leaving the nozzle, cream on a fingertip) | still, medium |
| 3 | USE — ANGLE 2 | CLEARLY different from cut 2: a different action, target or a close-up of the mechanism | close, or operator POV |
| 4 | RESULT | the state after use (a visible result produced by exactly the actions of cuts 2–3) or the product in a frame CLEARLY different from cut 1 | still, wide |

Rules:

- Cut 4 must not look like cut 1 (angle, size, surface). The result must trace back to an action already seen: no full glass if no pouring was shown.
- Each cut has at least 5 concrete motion details (product catching light, a mechanism's click, mist beads dissolving, dust floating in a sunbeam…) and one progressing motion within the cut. No sentence merely restates what the board already shows.
- Operator POV: the filming phone is NEVER visible; only ONE hand appears.
- 4 product states: at rest → in use from angle 1 → in use from angle 2 → after use. No repeated state.

Suggested timing: 10 s clip: 2 / 3 / 2.5 / 2.5; 15 s clip: 2.5 / 4.5 / 4 / 4.

Board 2 onwards: add new use angles; no re-introduction, no recap.

## Two different uses by product type (cuts 2 and 3)

| Type | Cut 2 | Cut 3 (clearly different) |
|---|---|---|
| Perfume, facial mist | cap lifted straight off, nozzle pressed, mist hits the wrist | close: mist beads settle on skin, then fade |
| Dropper serum | dropper lifted, bulb squeezed, a drop falls on a fingertip | close: two fingertips press serum into the cheek, absorbed |
| Jar cream | lid twisted open, fingertip scoops cream | close: fingertip presses cream onto the back of the hand, absorbed |
| Lipstick | cap pulled off, base twisted, the stick rises | close: one stroke of colour across the lower lip |
| Drink | poured in a stream into a glass | a hand lifts the glass to the mouth for one sip |
| Clothing | two hands hold the item out in front | close on a worn torso, a hand smoothing the fabric flat |
| Blender | button pressed, contents spin | poured out in a curved stream into a glass |
| Vacuum cleaner | the head glides over a rug leaving a clean stripe | a different surface (a wall corner) or a close-up of what is picked up |

A type not in the table: choose two visibly different movements, targets or surfaces; not merely the same scene at two sizes.

## Suggested English lock

```
PRODUCT IS THE HERO in every cut. Any person is supporting only — hands, cropped body or the
operator's point of view — never a focal portrait. Their mouth stays closed in every cut: no
lip-sync, no speaking gesture toward the lens.
FIRST-PERSON CUTS: the filming phone is never visible; exactly one hand appears.
CAUSE BEFORE EFFECT: every visible result comes from the action shown earlier in this clip.
AUDIO: [named in-scene sounds]. No background music, no musical score, no melody, no singing. No
spoken voice — the voiceover is added in post; the soundtrack contains only these sound effects and
quiet room tone.
```

## The voice-over script (written to lock, recorded in the audio stage)

- Open straight on a visible detail or an approved claim, with no greeting ("Hi everyone", "Today I'll introduce…").
- One idea per cut; no repetition between cuts.
- Say what the product DOES and how it feels to use (the cream's texture, the scent, the click), not generic praise.
- Claims only verbatim from the approved list (truth mode, `script-and-hooks.md`).

## Format-specific failures

| Symptom | Fix |
|---|---|
| The person in frame lip-syncs | "mouth stays closed in every cut"; keep the voice-over lines out of the prompt |
| The recording phone is visible, or two hands in POV | FIRST-PERSON CUTS: one hand, no phone |
| Cut 4 is identical to cut 1 | change angle, size, surface; or show the result |
| Cables or buttons sprout on a "wireless" product | write what is ABSENT as imagery in both the cut description and the final lock (see `product-handling.md`) |
