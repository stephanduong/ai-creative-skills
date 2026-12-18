---
name: video-shotlist
description: "Kick off an AI video project: read an idea or script like a director, build an asset registry (@tags for characters, props, locations), split it into a numbered scene list, and write each prompt as a standalone clip of about 15 seconds with a shared style block; long scenes split into Na/Nb/Nc. Delivers a single-file HTML shotlist with Copy buttons and done checkboxes, or ready-to-paste prompt blocks. Works with any video model (Seedance, Kling, Veo, Higgsfield). Use when the user says: plan a video, break into scenes, make a shotlist, storyboard, start a new video project, split this script into clips. Write one scene in depth: single-shot-video-prompt; an ad with fixed dialogue and timecodes: timed-multi-shot-prompt; selfie-style clips: ugc-video-prompt; a full film with approval gates: ai-film-pipeline."
---

# Video Shotlist

This skill opens an AI video project. Its job: turn an idea or a script into a numbered list of scenes, and write the prompt for each clip in the same frame so the whole video looks as if one person shot it.

Two foundations:

- **One prompt = one standalone clip of about 15 seconds.** Video models do not remember the previous clip, so the shared style block (Style Prefix) sits inside every prompt.
- **A scene longer than 15 seconds is split** into Na / Nb / Nc under one scene number (for example 3a, 3b, 3c).

**Scope:** the two rules above (with the 3-SHOT frame inside a prompt) are for ads, standalone videos, and work outside a film pipeline. When splitting scenes for a film made with `ai-film-pipeline`, that pipeline's Stage 3 rules win: each clip has one main action and one camera move, 4-10 seconds, and a clip over 8 seconds is split into linked shots; the final duration is the user's decision, and you state the price per second and mention the 8-second rule once.

Works with any AI video model: Seedance, Kling, Veo or similar.

## House defaults

- Talk to the user in their language; write every prompt in English.
- Audio: always environmental sound effects and ambience; no background music (it is added in the edit); dialogue only when the script requires it. The `Audio:` line in the style block below already follows this rule. If the user wants something different, change that line.
- If the idea is vague (unclear who the video is for, what it is for, how long), ask before splitting scenes; if it is very vague, use `idea-clarifier` first.
- When finished, say you used the `video-shotlist` skill.

## How to work

When the user gives a script or an idea:

1. Read it like a director: where the story turns, where the beats land, where it needs to breathe.
2. Build the **asset registry** (section 2): every recurring person, prop, location and effect gets an `@tag`.
3. Number the scenes.
4. Decide how many prompts of about 15 seconds each scene needs (a long scene becomes Na / Nb / Nc).
5. Write each prompt in the **frame** from section 3, following the **consistency rules** in section 4.
6. Deliver as described in section 6.

## 1. Shared style block (written once, placed at the top of EVERY prompt)

```
Style: 8K cinematic. Photorealistic — no 3D render, no game engine, no game-cutscene aesthetic.
Cinematography: naturalistic master cinematography.
Lighting: Natural light only — contre-jour backlight, camera on shadow side, atmospheric haze. Key light from sky and windows only.
Color: 60:30:10 — dominant / secondary / accent.
Camera: Physical cine lens. 180° shutter motion blur.
Skin: Pore-level realism — vellus hair, asymmetric moles, capillary flush, pore-shadow matching on-set light.
Acting: top-tier cinematic — micro-pauses before reactions, precise eye-line, wet living eyes with catch-lights, visible breath and chest rise.
Physics: Gravity and inertia respected — mass has real weight, correct contact shadows. No floating props.
Composition: Rule of thirds + golden ratio. Every person moving from frame one.
Continuity: Characters, props, environment identical across every cut. No identity drift.
Technical: 24fps smooth motion. 8K detail. No jitter.
Audio: Environmental SFX only — name the specific sounds of this shot. No background music, no musical score, no melody, no singing. No subtitles.
```

If the user supplies their own style block, use theirs verbatim instead of this one.

## 2. Asset registry

Every person, prop, location or effect that appears more than once gets an `@tag`. Tags **must match exactly** the Element names in the video model the user is working with. Typical tags to define: `@hero`, `@hero-alt`, `@rival`, `@prop`, `@location`, `@effect` / `@scheme`.

`@scheme` is a top-down layout diagram used as a positional reference.

For objects with two states (a box sealed then opened, a bottle full then emptier, a door closed then open), record the **starting state** next to the tag in this registry (for example `@prop — sealed box, lid not yet opened`). The object's reference image must also show exactly that state, because the video model follows the image and the object will not open or empty itself. Where the state changes from clip to clip is tracked in the state column of the shot table (rule 11). For product images in the right state, see `product-photography`.

## 3. The frame for one prompt (in exactly this order)

```
[FULL STYLE PREFIX — verbatim]

SUBJECT — Who/what is in this shot, each @tag "matches input 100%". One line on the goal + emotional beat. WB <temp>. MULTISHOT.

LOCATION — @location is a STYLE REFERENCE ONLY, not a fixed keyframe. Mood/architecture/light. The model may freely extend the world; the subject moves through space — NOT pinned to the input frame. Do not reproduce the reference 1:1.

[LAYOUT — optional: use @scheme (aerial layout) as a positional reference so recurring elements stay in consistent places.]

ACTION — one line of intent, then break 15s into shots:
SHOT 1 (0:00–0:0X) — blocking, gesture, eye-line, the beat. Hard cut.
SHOT 2 (0:0X–0:0Y) — next beat. Hard cut.
SHOT 3 (...) — final beat.

CAMERA — per shot: angle, height, lens feel, movement, motivation.

STYLE — Dominant 60% / Secondary 30% / Accent 10% for THIS shot. WB <temp>. Reinforce lighting (sun/window position, haze).

CONSTRAINTS — hard rules: 16:9, NO/USE slow-motion, camera behavior, legibility, scale locks, continuity must-holds, NO eye glow.
```

## 4. Consistency rules

1. **One prompt of about 15 seconds, filling all 15 seconds**, no dead time. Longer scenes split into Na/Nb/Nc. (In a film made with the pipeline, its Stage 3 rules win: see Scope above.)
2. **Physics described in general terms**: broad descriptions with real weight and gravity. Precise numbers for force, tilt or other physical quantities break the physics. The exception is a subject's speed, which is written in km/h as in `single-shot-video-prompt` (30 km/h for a gallop, and so on).
3. **Camera with purpose**: angle + height + movement + WHY. Mix styles: locked-off, handheld with shake and dutch angle, FPV drone, super-macro, crane, continuous one-take.
4. **Slow motion only when called for**: default NO slow-mo; when wanted, call SPEED-RAMPING at a specific beat and return to normal speed.
5. **The location is a reference image, not a fixed frame**: the character moves through space; do not recreate the input image 1:1.
6. **Use `@scheme`** for anything that must stay in exactly one place across scenes.
7. **Continuity lives inside the wording of SUBJECT / ACTION**, never as a separate visible block.
8. **Avoid copyrighted titles, real people and brands**; use generic descriptions. Exception: when the user themselves says so, a famous character may be named ONLY to describe a pose or posture ("flies like Superman"), never to borrow face, costume or style; no brand names or logos on objects.
9. **State scale when it matters** ("small 0.33L can", "human-scale 1.85m"); when needed, repeat "normal size, NOT oversized" in CONSTRAINTS.
10. **Write acting as concrete details**: "eyes widen, lips part, a half-beat pause", not "he's surprised".
11. **Continuity between two shots**: when the emotional beat or camera position changes between two shots, ask the user one question — "do we need a 3-4 second bridge shot (the character pauses, looks, changes expression)?" — with a suggested angle. Add two columns to the shot table: the direction the character exits or enters the frame (left or right from the camera's view) and which side off-screen objects sit on, so prompts do not make the character turn back. Add a third column, **object state**: for each clip, record the state of each object when the clip begins and ends (sealed or open, full or empty, intact or partly used), taken from the registry in section 2. If a clip changes an object's state, say at which beat; the next clip must start in the previous clip's end state; a prompt containing the object states its state as an affirmation ("the box stays sealed"), never leaving the model to guess.
12. **First and last frames**: the first frame must not contain anything that will move during the clip (flying objects, shooting stars); if the last frame contains a moving object, the object stops exactly there, so a clip meant to send an object fully out of frame ends on an already-empty frame or has no last frame.

## 5. Blank template

```
[STYLE PREFIX]

SUBJECT — @____ (matches input 100%) ... WB 6500K. MULTISHOT — <beat>.
LOCATION — @____ STYLE REFERENCE ONLY, not a fixed keyframe. <mood/light>. Model extends the world; subject moves through space.
ACTION — <intent>.
SHOT 1 (0:00–0:0_) — <beat>. Hard cut.
SHOT 2 (0:0_–0:0_) — <beat>. Hard cut.
SHOT 3 (0:0_–0:15) — <beat>. Hard cut.
CAMERA — SHOT 1: <angle/height/lens/move + why>. SHOT 2: <...>. SHOT 3: <...>.
STYLE — Dominant <…> 60% / Secondary <…> 30% / Accent <…> 10%. WB 6500K.
CONSTRAINTS — 16:9. <slow-mo?> <camera> <scale/legibility> <continuity> NO eye glow.
```

## 6. Delivery

- **The user wants a shotlist**: deliver one self-contained, editable HTML file with:
  - a collapsible Style Prefix block;
  - a "done" checkbox per scene, state saved in the browser (localStorage);
  - a Copy button on every prompt.
  Save the file into the video project's folder (or the working folder if there is none) and give the path.
- **Otherwise**: give the prompts as copy-ready code blocks.

Include a short summary table: number of scenes, total clips, estimated total duration, and the asset list the user must prepare (which character and location images).

**Per-run cost column.** The shot table (both in the HTML file and in chat) has an extra "estimated credits" column: one row per clip and a total row at the bottom. Prices come from the platform's own price-estimate tool (price queries only, nothing is generated), never guessed or remembered from earlier; if the price cannot be queried, write "price unknown" and do not fill in a number. Prices depend on length, resolution and model; if a cheaper option exists for the same clip (a low-resolution draft first, a finished version later for clips that passed), show both columns so the user can choose. Each generation run makes only one version. The table is only an estimate for decision-making: when it comes to actually generating, every credit-costing step still needs a quoted price and an explicit confirmation; viewing the table is not consent to generate. If the shot split is for a film made with `ai-film-pipeline`, use the same figures as that pipeline's cost estimate, not a second version.

## 7. Handing off to other skills

| Situation | Skill |
|---|---|
| One important scene that needs to be written very carefully (lens, light, acting, physics) | `single-shot-video-prompt` |
| A multi-scene ad with fixed dialogue, timecodes, linked scenes, seating continuity | `timed-multi-shot-prompt` |
| Selfie-style clips of a real-person-looking AI character | `ugc-video-prompt` |
| No character images yet | `character-sheet` |
| A whole film with approval gates, voices, post-production | `ai-film-pipeline` |

When you hand a scene to `single-shot-video-prompt`, note that it has its own rules and they win inside the prompt it writes (style spread across the blocks instead of one shared block at the top; speed written in km/h; tags set in the order images were uploaded if the user has not named them). Inside this skill keep the rules in sections 1-4.

## Self-check before delivering

- Each prompt opens with the shared style block (or the user's own) and the Audio line states "Environmental SFX only... No background music, no musical score, no melody, no singing."; no dialogue unless the script requires it.
- Each prompt fills about 15 seconds, the SHOT timestamps are contiguous and end at 0:15; long scenes are split into Na/Nb/Nc.
- (Within a film pipeline) one job per clip, 4-10 seconds, and the table has the enter/exit-direction columns.
- The shot table has an object-state column (entering / leaving each clip) and each next clip starts at the previous clip's end state.
- The table has a per-clip estimated-credits column and a total; prices came from a price tool, or say "price unknown".
- Every @tag used in a prompt is in the asset registry and appears only in scenes containing that thing.
- The summary table is complete: number of scenes, number of clips, duration, images the user must prepare.

## Examples

**Good 1.** User: "Break my 30-second sunscreen video into scenes: a girl walks along the beach."
Correct result: an asset registry (`@hero`, `@prop` sunscreen tube, `@location` beach), 2 clips of about 15 seconds; each prompt opens with the Style block, has `SHOT 1 (0:00–0:05)...` through `SHOT 3 (0:10–0:15)`, and ends with `Audio: Environmental SFX only — wind, footsteps in sand, distant waves. No background music, no musical score, no melody, no singing. No subtitles.`

**Good 2.** User: "This chase scene is very long, split it."
Correct result: scene 4 splits into 4a, 4b, 4c, each a standalone 15-second prompt with the same Style block and the same @tags; no dialogue because the script has none.

**Bad 1.** User: "Split a 45-second ad with fixed dialogue and timecodes for each line."
Wrong: using this skill as is, 15-second clips, with dialogue drifting off its timecodes.
Why: multi-scene ads with fixed dialogue and timecodes belong to `timed-multi-shot-prompt`; this skill only splits the frame and does not lock dialogue to the second.

## Credits

Adapted from a community skill of unknown authorship (a "video storyboard" skill whose source file named no author). This version was rewritten and extended: the house defaults, the object-state column, the first/last-frame rule, the per-run cost column and the hand-off table are additions.

If you are the original author and want this removed or credited differently, please contact me: https://stephanduong.com/about-me/
