---
name: timed-multi-shot-prompt
description: "Write, fix and audit multi-shot video prompts with timecodes for Seedance-class models (e.g. on Higgsfield) and any model that follows second-by-second timing: ads, short clips with fixed dialogue, cut tricks (match cut, hidden cut, foreground wipe), several locations, fixed seating, one prop passed between people, packshots. Also covers building a blocking map from reference images and applying it to a video prompt, reframing 16:9 to 9:16 or 1:1 by outpainting only the top and bottom, shortened versions, small re-shoot segments, translation tabs, and an HTML deliverable with Copy buttons. Deliver in the form the user asks for: chat, a notes-app block, or an HTML file. Use when the user says: ad prompt, multi-shot prompt, shots with dialogue, timecodes, match cut, blocking map, seating, reframe 16:9 to 9:16, outpaint, Seedance. For one isolated shot use single-shot-video-prompt."
---

# Timed Multi-Shot Video Prompts

A production-grade method for second-by-second video prompts (Seedance-class models and anything that follows timecodes). It was distilled from a multi-part ad: several friends, one prop passed from hand to hand, three locations, fixed dialogue, match cuts and a closing packshot. It works for any project where one clip has several shots, exact timing, spoken lines and characters who must stay in their seats.

## House defaults

- Talk to the user in their language. Write every prompt in English unless they ask for another language. Optional translation tabs (for example Vietnamese or Chinese) are always kept in sync with the main English version.
- Audio: no music bed and no added score; sound effects and ambience per location; dialogue exactly as the user supplied. Music exists only when it comes from a real source inside the scene (see section 5).
- If it is unclear whether the job is multi-shot or single-shot, ask one question before writing.
- When finished, say which skill you used.

## 0. Conventions that must not be broken

- Asset names are `@` + the exact file name of the asset as it sits in the project folder: `@char_anna`, `@loc_cafe`, `@loc_beach`, `@prop_phone`, `@beach_topshot`. Never use `@image1`, `@video1`, grid-cell numbers or `<<<uuid>>>`; if the user pastes that style of reference, convert it back.
- Keep the destination and format the user asked for: a chat answer, an existing notes-app block, or an HTML file. Use the HTML workflow only when the user asks for it. Keep agreed asset names; do not add or drop numeric suffixes. If the user asked for backups, archive any production files you replace.
- Always deliver the complete prompt (never a diff, never "same as last time"). Keep all earlier edits unless the user says to drop them. Never resurrect a cancelled version and never invent new story beats.
- If the user asks for the prompt "in chat", paste the whole prompt in one code block and do not touch HTML unless told to.

## 1. Workflow

1. **Gather:** the user's script / dialogue with timecodes, the asset list (file names), the aspect ratio, the duration of each part, the model that will run it.
2. **Draft** the prompt for the requested part. For HTML delivery keep a `.txt` draft and merge it into the HTML with the text safely escaped; for chat or a notes app keep the format already in use.
3. **Check** timed prompts: shot headings must be contiguous (`end_i == start_{i+1}`), the final end time must equal the declared duration, and the dialogue and its times must match the SOUND list. Check every asset name against the assets supplied. Every shot describes its own background; keep the heading style already in use. A blocking-map image prompt needs no timing or sound.
4. **Deliver** in the requested form and report briefly and exactly what changed. Update only the agreed part; never overwrite unrelated files.
5. **When the user gives feedback:** edit the draft file with exact-match replacements that must hit exactly one place, then re-merge. If a replacement misses, write nothing: fix the search string, never carry on silently.

## 2. Prompt architecture (in this order)

```
<One-sentence logline: duration, aspect, what happens, what the cut trick is.>
<"Opens mid-situation ..." - the state of the world at frame 0 if the clip continues an earlier one.>

REFERENCES
@handle - what it is, what to take (face/clothes/geometry), what to IGNORE (studio backdrop, people in the location plate, colour of a blocking map). Say when a location plate's camera angle IS the first shot's angle.

LOOK
One paragraph: lens family, colour intent, per-location light. If the light changes during the clip, also declare the named light states here (see section 3, "Named light states").

CHARACTERS
Name - two or three trait words + how they speak + one behavioural rule ("never laughs", "never still").

<PROP RULE(S)> e.g. PHONE RULE: screen never shown, angled screen-to-character, red back to camera, taps on the screen side, face down on tables.

WHERE EVERYONE IS - fixed for the whole clip
Per location: clock-face seats (empty side = 6 o'clock) OR plain screen-left/centre/right from a named camera side, plus what is behind each person.
<Exact placement paragraph for any recurring background group (a band, a crowd): where they stand, orientation, that they keep acting, that they never move.>

WHAT IS BEHIND EACH OF THEM - so they land in the right seats
Per location, one line: behind A ...; behind B ...; behind C ....

SHOTS
<t0-t1>s - <camera position, lens, move that runs the whole shot>. <Who is where in THIS frame>. BACKGROUND: <what is behind them from this angle>. <Action beats with timecodes>. <Line(s) with exact times and delivery>. <Cut / transition on which frame>.

SOUND
Music policy (usually none; diegetic only, with on/off frames). Ambience per location, changing on exact cut frames. Voice recording spec. "Lines, each spoken exactly once and nothing else: <time> <Name> "..." · ...". "No added words, interjections, laughter, humming or added background score." Keep any explicitly requested live music audible in its assigned shot.

KEEP CONSISTENT
8-14 one-line rules restating the things the model tends to break (see section 6).
```

Why this order works: the model reads geometry before action; each shot is self-sufficient (camera -> who is where -> background -> action -> light); the last block restates the fragile rules.

## 3. Per-shot writing rules

- **First frame:** state it outright ("THE VERY FIRST FRAME OF THE CLIP IS THIS ...") and, if a location image decides the camera angle, write "exactly the angle of @loc_x". If the user wants an establishing wide shot to open, make it its own 1.0-1.5 s shot with a hard cut, showing who sits where, with no boat / prop / close-up blocking the front. If the user later removes that shot, shift every timecode and restate the new first frame.
- **Every shot states** camera position, lens (a 16-28 mm wide look for energy), movement (about 135° orbit, push-in, travel left to right, whip, pull-back) and that the movement never stops for a line of dialogue.
- **Every shot has a `BACKGROUND:`** describing what is behind each visible person from this angle. This is the cheapest way to keep seats from drifting.
- **People out of frame:** write "X is out of frame"; never leave it implied.
- **Timecode every beat:** bite, grab, touch, glance, standing up. Each line of dialogue gets start-end seconds (a very short word needs only one time). A line never spills across a cut unless the transition needs it.
- **Ground truth for people and props in each shot:** what each hand holds, from the shot's first frame ("BOTH hands full and clearly visible").
- **Stage reactions inside the shot:** "In this same shot, right after the reveal ... Still inside this shot, before X happens ...".
- **Positive statements;** negatives only as a short tail ("no dissolve, no flash, no morph"). To get a right number, COUNT instead of forbidding: write "exactly three people visible in the frame: <who, where>" instead of "no extra people"; "exactly one phone in the whole scene" instead of "no second phone"; "the table holds two plates and one glass" instead of "no extra dishes". Put the count inside the shot it applies to and repeat it as one line in KEEP CONSISTENT; once a count is locked, every shot containing it uses the same number. Keep an approved look. If a washed-out color is a real defect, fix the relevant grade wording; do not globally ban film grain, a film look or another treatment that was chosen on purpose.
- **Object-anchor lock (things that must not drift between shots):** any object that must stay put across several cuts (a box on the floor, a bottle on a table, a machine in the corner) is anchored to a REAL-WORLD LANDMARK (floor seam, table edge, a distance from another object, aligned with a door), never to frame coordinates, because when the camera moves the frame coordinates move and the model drags the object around to satisfy them. Write the lock once, with four ideas: (1) position and orientation relative to the landmark, e.g. "it stands on the floor 80 cm in front of the door, label facing screen-left"; (2) a definition: "there is exactly one of this object in the whole clip", so wide shots do not grow copies; (3) name the drift modes to avoid (sliding, rotating, tilting, shifting, being pushed) and say the frame is not re-centred on the object; (4) every shot containing the object calls the landmark again by name, never assuming "as in the previous shot". If the object must really move once, give it a second landmark and SHOW the journey on screen; an object that changes place between two cuts without being seen to travel is a "teleport" error, worse than drift. If an object is swapped inside a hidden cut, the new object inherits exactly that landmark ("the object changes, the position does not"). If a still object still drifts after a few runs, do not describe it harder in each shot: promote it to this separate lock.
- **Cut-rhythm lock:** when a subject moves slowly and steadily but the clip must build tension, state the cutting rhythm as its own rule: from the trigger on, each shot is shorter than or equal to the one before it ("from the trigger on, every shot is shorter than the one before it"). Pair the rule with a named list of EXCEPTIONS (which shot may run long to breathe, and for how many seconds), otherwise the rule eats the beats that need to be slow. Keep the subject's own motion slow and even throughout ("never speeds up, never lurches"); only the cutting accelerates. For consecutive product shots, make each shot differ from the previous one in angle, distance and camera movement, and list their order so no close-up repeats. The timecodes of this rule must still pass the check in section 1 step 3 (contiguous, summing to the duration).
- **Named light states:** when the light changes during the clip, declare 2-4 states in order, each with a NAME and defined by its MAIN LIGHT SOURCE (window, ceiling lamp, indicator light, screen), not by mood words; for example "LIGHT STATE A: cool daylight from the window, flat and even", then "LIGHT STATE B: warm lamp from the left as the dominant source, window dimmed". After that each shot only names the state ("LIGHT STATE B") instead of re-describing it. Pin the switch to a specific frame ("A switches to B on the press, not after it"), in the same way as section 4. If a light state is the clip's key moment, tell it through light (a shadow slides off the object, a sweep of light crosses it), not with sparkle effects.
- **Props with buttons must exist on the reference image:** before writing a shot where someone presses a button, look at the reference image of that prop (remote, camera, phone) and list the visible buttons; write only actions that use those exact buttons in their exact positions ("presses the round centre button", if the image has a round centre button). If a shot needs a button the image does not have, change the shot or ask the user for another prop image; do not let the model invent buttons. If you need a new prop image, make it with a product-photography skill (every generation costs credits: quote the cost and ask first). If there is no image to check against, tell the user you could not verify the buttons; do not guess.
- **Performing groups (a band, a crowd):** exactly where they stand, which way they face, "PLAYING the whole time they are on screen", "never walk, never turn their backs".

## 4. Transitions

- **MATCH CUT on an action** (a tap, a bite): "Same <lens>, same angle, same face size, same pose, same hands, same <move> continuing without a stop. On the cut frame he is still looking at the phone. BACKGROUND behind him now: ...". Reactions to the new world come only after the cut, with timecodes. Ambience and any in-scene music change on exactly that frame.
- **HIDDEN CUT when the frame is fully covered:** the camera slides behind a near shoulder "until <fabric> and hair fill the whole frame, every edge and corner"; the world changes while covered; the camera "keeps moving at the same speed and comes out past her <side> shoulder" into the new place, naming the new geometry. If reliability matters most, prefer a match cut; hidden cuts drift more.
- **FOREGROUND WIPE:** when an approved shot uses only a partial foreground occluder, describe a solid shadow sweeping across the frame with the next setting appearing around its edge. Do not apply full-frame covering to this different transition. Keep the transition type that was chosen.
- **An object that must vanish with the world** (a pastry, a fork): "vanished with the world change, and only now, never before the cut", followed by a reaction in the same shot.

### Worked example: "tap the app, change country" match cut (living room -> beach cafe, "Smoothie!")

Pattern: the character speaks TO friends, then looks INTO the phone, a small pause to read, a one-word pleased reaction, ONE tap, and the world changes exactly on that tap while the camera move carries on. The word for the food or drink is spoken only in the new place, never at home. Two adjoining shots, written like this:

```
9.8-12.2s - Anna sitting on the sofa, 28mm, medium shot waist-up. @prop_phone in her hand, its back to camera. A clear ORBIT of about 135°: the camera starts behind her right shoulder, travels through her right profile to a front three-quarter view, pulling back slightly as it goes, and never stops for the lines. BACKGROUND turns with the orbit: ... and at the three-quarter angle lands on the sofa back with tall windows and blue dusk behind her. 10.0-11.1s, looking at her friends, not at the phone, conversational, confident, quick: "Let's check it." Only after the last syllable does she look down at the phone. 11.1-11.45s a micro-pause: her eyes scan the screen as if she has found something appetising - no swipe, no tap. 11.45-11.8s, still looking INTO the phone, not up at her friends, pleased, the mood turning from puzzled to happy anticipation: "Ooh." At 12.2s ONE tap on the screen with her index finger - and the match cut comes on that tap, with the camera at the front three-quarter angle. No waiting between tap and cut.

12.2-16.5s - MATCH CUT into @loc_beach. Same 28mm, same three-quarter angle, same size and position of Anna in frame, same orbit continuing at the same speed with the same slight pull-back. She is already seated at the cafe table, a tall fruit smoothie in front of her. BACKGROUND: the whitewashed wall with the open window and blue shutters directly behind her; as the orbit comes round to frontal, a wooden door at one edge and potted plants at the other, hard sun on the wall. Right after the cut she lowers the phone down or to the side, her eyes drop to the glass, and 12.7-13.2s, warm appetising joy, a natural short word, not stretched, not shouted: "Smoothie!" The orbit keeps moving during the line, continues to a frontal view and eases to a smooth stop by 14.9s. She then reaches for the straw. Hard midday sun, plants at the edge of frame.
```

Supporting lines elsewhere in the same prompt: SOUND - "Ambience cuts with the match cut at 12.2s." and "\"Smoothie!\" is spoken only at the beach, never at home."; KEEP CONSISTENT - "12.2s is a hard cut that changes only the world - same orbit, same speed, same framing." and "the tap at 12.2s lands on the screen side." Reuse this shape for any tap-the-product transition: talk to friends -> look into the phone -> pause -> "Ooh."-style reaction -> tap = cut -> the craved item's word is spoken in the new world.

## 5. Dialogue and voice

- The dialogue is the user's fixed text; never add or swap words; each line is spoken exactly once. Keep one canonical list `Lines, each spoken exactly once and nothing else:` with times identical to those in the shots.
- Delivery of each line: rhythm, emotion, where the eyes are ("looks AT THE SCREEN for the whole line", "addressed to the friends but eyes stay on the pastry"), body state ("MOUTH FULL, cheeks slightly puffed").
- One character interrupting another: put the interrupter's first word inside the other person's gesture ("while the mouth is still wide open ... cuts in ... focus racks on her very first word"), and forbid a gap.
- A voice spec for clean audio: "clean, close, professional studio dialogue recording on a professional studio microphone - dry, no echo, no noise; the microphone never appears in frame".
- Audio policy: no music bed, no stings, no whooshes; music only from a source built into the scene, in or out of frame, with on/off frames; ambience per location.
- Voice-over / packshot: give the exact voice-over text, its timing, the voice's character and any pronunciation guide ("BREW-ley").

## 6. KEEP CONSISTENT: frequently used lines

These are optional examples. Apply only the constraints that fit the current clip; do not copy durations, framing or character rules from the examples into an unrelated prompt.

Faces/clothes exactly as references (+ per-character quirks: "no freckles, never a cropped head", "beanie and hood on in every frame, including out-of-focus background") · seats never change within a location, restated per location with backgrounds · the clip opens on <first shot>, never on a close-up/boat · one prop, who holds it when, where it ends · the two cut frames and what kind of cut each is · group keeps performing · "camera never stops for a line" · "X never laughs" · table dressing exact ("three settings, two shared plates, no extra place") · colour "rich and saturated in every shot - never washed out, faded, hazy or pastel" · no subtitles, no on-screen text · what is NOT in this clip ("no packshot, no kitchen - ends on the doorbell").

## 7. Symptom -> fix table

| Symptom | Fix |
|---|---|
| Clip opens on the wrong shot (boat, close-up) | Explicit first-frame sentence + "never on ..." in KEEP CONSISTENT; make the wide shot its own hard-cut shot |
| People swap seats between shots | Clock-face / screen geometry block + `BACKGROUND:` in every shot + WHAT IS BEHIND EACH OF THEM |
| Washed-out colour | Remove film-emulation words; write "clean modern digital cinema look, deep clean blacks, punchy contrast, saturated like the location references" |
| Eyes closed / look asleep | "eyes OPEN for the entire shot, pupils clearly visible" + one rule line |
| Line addressed to the wrong person or spoken twice | Recipient + eye direction in the shot; canonical dialogue list; "The line is not repeated" after a match cut |
| Band / crowd freezes or walks off | Exact placement paragraph + "playing every moment on screen", "never walk" |
| Prop appears / vanishes too early | List what each hand holds in every shot + "only with the world change, never before the cut" |
| Model ignores the blocking map | Tie the map's colours / positions to character names and separate geometry from appearance. On a conflict, follow the requested layout; do not silently drop an approved map |
| A still object drifts, rotates or duplicates across cuts | Object-anchor lock tied to a world landmark (section 3), count "exactly one", re-call the landmark in each shot |
| Even cutting rhythm, no building tension, or the rhythm rule swallows the slow beats | Cut-rhythm lock with a named exceptions list (section 3) |
| Lighting jumps around between shots | Named light states, each shot names its state, pin the switch frame (section 3) |
| Character presses a button the prop does not have, or the prop grows buttons | Match buttons against the reference image before writing (section 3); fix the shot to match the image |
| Transition drifts (frame-covering type) | Check the camera path and the amount of covering first. Suggest another transition type only if the user wants to change the approved approach |

## 7a. Blocking maps and seat-reference images

This is the blocking part of the skill; no separate blocking skill is needed.

**Choose the view to match the shot.** A straight-down shot gets a top-down map. A frontal or oblique shot uses the requested angle. When the user is designing a new angle, do not copy the perspective of the source image.

### Writing a blocking-map prompt

- Decide the role of each supplied image. A setting image may decide the round table and the plate style; the user's text decides seating and counts. A faulty generation may show an extra place setting; do not keep it when the user asks for a fix. Never treat a finished map as existing before it has been generated.
- Translate the desired geometry into an image-generation prompt. If no coordinates exist, propose rough X/Y percentages for the requested layout; never mention "coordinates below" that do not exist. Keep the perspective reference separate from the new camera angle.
- Use simple thin lines on a white background, one muted colour per person, furniture and tableware in light grey. The map has no facial detail, clothing or photographic texture. No labels or letters on the image unless requested. A faint grid is optional; omit it for plain-background maps.
- State the exact count and position of personal place settings, shared dishes, chopsticks and phones. A shared dish is not an extra seat. A seating-only map drops irrelevant background and props.
- For an exact redraw, keep the source image's crop. For a new composition, or one that needs headroom, use the requested target frame. Do not apply a blanket rule to crop heads or to invent missing body parts.
- Return the whole map prompt in the requested format. Keep the project's chosen map name, for example `@beach_topshot`; do not impose a new tagging style. A tag becomes a usable asset only after the map has been generated and saved.

### Applying an existing map to a video prompt

- Use the map for positions and place-setting geometry. Use the setting image and character images for the room, light, identity and clothing. State these roles clearly; colours on the map only identify people, they are not clothing colours.
- Bind each colour straight to the existing character name. Letter aliases are optional and must not replace agreed names. Example: orange on the left = `@char_anna`; blue at the top = `@char_ben`; green on the right = `@char_cleo`. The bottom edge has no personal place setting. These are directions on the top-down map, not fixed screen positions at every camera angle.
- Keep every needed reference image alongside the map. Attachment order is not a general requirement; name each role by its own name. If a model needs a different order, follow its actual interface and update the description to match.
- A location-specific map applies only to that location. Other locations keep their own food and props. When linking shots, distinguish a camera-angle change from a real change of seating.
- Keep the user's approved dialogue, timing and action. For an edit request, change only the layout, shot or timing requested; do not add new sequences.
- Check that the text, the map and the named images agree. When examining a real result, separate the intended instruction from an observed deviation or from a take the user explicitly accepted. Never claim that the prompt guarantees that exact result.

## 8. Common variants

- **Shortened version** (for example dropping the opening wide shot): remove that shot, shift every later timecode by exactly its length in a single regex pass (regex: a search-and-replace pattern that changes many numbers at once), restate the first frame, update SOUND and KEEP CONSISTENT, then re-check.
- **Small re-shoot segment** (2-3 shots): the same opening blocks trimmed to that location, opening "mid-situation", with the same dialogue and geometry as the main version.
- **Translation tab:** translate the complete current main version and keep it in sync on every edit.
- **Loosen the seating on request** ("don't say where X sits"): remove every positional adjective for that character, keep only what the shots need, add "each keeps the place of their first shot".

## 9. Aspect-ratio reframe / outpaint prompt (16:9 to 9:16 or 1:1)

First analyse the final cut (`ffprobe`, scene-cut detection, a 1 fps contact sheet) to get a shot list with cut times. Then:

```
GENERATIVE REFRAME 16:9 -> 9:16 ... Outpainting only.
INPUT @final_x - duration, resolution, fps, N shots, finished sound.
OUTPUT size, fps, exact duration, same cut points. Audio: source track passed through - no generated sound.
HOW THE FRAME IS BUILT - TOP AND BOTTOM ONLY: fit the entire source uniformly to the output width, with left and right edges aligned to the output; zero pixels generated on the sides; keep that fixed scale and exact vertical centre in every frame, with no crop, animated zoom or repositioning; the middle band contains the complete source picture; two equal bands of M px above and below. Composition of the original shot IS the composition of the output. Seams invisible. No zoom, crop, pan-and-scan, letterbox, blur/mirror fill.
RULES FOR THE GENERATED BANDS - environment only; no new people/hands/faces/animals/food/phones/screens/text/logos; no duplicates of existing objects; bodies cut by the edge continue as clothing only; perspective of wide lenses; camera moves carried with parallax; hard cuts hard on the same frame; match cuts change bands on the same frame; colour stays saturated.
SHOT BY SHOT - per shot: ABOVE: ... BELOW: ... (ceiling/sky vs floor/table), what must stay a single object.
AUDIO - NOTHING IS GENERATED: source track only, list every forbidden category (music, ambience, foley, voices, effects), "silence is preferable to any new sound".
KEEP CONSISTENT.
```

Band size: (output height - output width × 9/16) / 2. For 1080×1920, fit the source at about 1080×608 and add 656 px above and below. For 1080×1080, add about 236 px per band. Round to whole pixels consistently; the source is scaled uniformly to fit, not kept at native pixel size. Tell the user that if the tool still crops or shifts the source, its fit/fill setting is overriding the prompt, and that re-attaching the audio track in an editor is a safe fallback.

## 10. HTML deliverable

One file, dark or light theme, `.tabs{display:flex;flex-wrap:wrap}`; each tab is a `<button role="tab" id="tab-X">` with a label + duration + character count in `<span id="tabcount-X">`; each content panel has a Copy button (`data-copy="prompt-X"`), an info line ("N references · set 21 s / 16:9 / 1080p · <b id="count-X"> chars") and a `<pre id="prompt-X">` holding the escaped prompt. JS: fill the counters from `textContent.length`, switch tabs, copy to the clipboard. The page header states the total duration. Add a tab by extending the list of letters in all three JS arrays. Verify tag balance after every merge.

## Handing off to other skills

For a multi-shot ad where one key shot needs extra detail: build the frame with this skill, then write that shot in detail with `single-shot-video-prompt`. Note that skill names tags by upload order when no names exist; inside a project already using this skill, the file-name asset names from section 0 win. For keeping one face across shots see `character-sheet`; for splitting a whole video into shots see `video-shotlist`.

## Self-check before delivery

- Shot headings contiguous (`end_i == start_{i+1}`), final end time equals the declared duration, every shot has `BACKGROUND:`.
- Dialogue matches the user's text word for word, each line spoken once, times in the shots equal the "Lines, each spoken exactly once" list.
- SOUND: no music bed, ambience per location, dialogue only if the user supplied it.
- Every @tag equals an asset file name the user gave; no @image1 / @video1.
- Anything that must stay still has an anchor lock to a world landmark and every shot calls the landmark; the cut rhythm has named exceptions; if the light changes, each shot names its state; every button used in a shot exists on the prop image; important counts use "exactly N" instead of negatives.
- Review rules: give feedback at the right place, cap revision rounds at three, and match depth (quick / normal / deep) to the stakes.

## Examples

**Good 1.** User: "A 15-second ad: three friends in a cafe, fixed dialogue, tapping the app switches to the beach."
Right result: logline, REFERENCES (`@char_anna`, `@loc_cafe`, `@loc_beach`), `0.0-4.0s ...`, a match cut on the exact second of the tap, SOUND: `Lines, each spoken exactly once and nothing else: 4.2s Anna "..."`, `No added background score.`

**Good 2.** User: "Convert this 16:9 version to 9:16."
Right result: a GENERATIVE REFRAME prompt that outpaints only the top and bottom bands (1080×1920: source about 1080×608, each band 656 px), AUDIO "nothing is generated, source track only".

**Bad 1.** User: "A 3-shot ad prompt with dialogue and timecodes." Wrong result: three separate single-shot prompts in the SCENE CONTEXT structure, dialogue without times, SOUND adding "uplifting background music".
Why it is wrong: this needs the multi-shot method (timecodes, a canonical dialogue list) and the house rule is no music bed.

## Credits

Adapted from a community skill of unknown authorship (`higgsfield-timed-prompts`, a single SKILL.md with no author or license stated). This version is a rewrite in English with its full capability kept; all example names, scenes and dialogue are newly written.

If you are the original author and want this removed or credited differently, please contact me: https://stephanduong.com/about-me/
