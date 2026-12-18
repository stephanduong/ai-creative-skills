---
name: single-shot-video-prompt
description: "Write or refine a detailed prompt for ONE AI video shot and deliver a self-contained English prompt in a code block: scene context, reference images and @tags, spatial map, first frame, shot size and FOV in degrees, camera, action, performance, physics, lighting, color, audio and anti-failure locks. Includes cut and timecode rules, optical techniques (voyeur look, sports tele, small object on a wide background), special procedures (whip-pan, mixed speed, pressure cracks) and a pre-send self-check that cuts wasted re-runs. Works for any model: Seedance, Kling, Veo, Higgsfield. Use when the user says: write a prompt for this scene, write a video prompt, refine this prompt, detail shot X, single-shot prompt. For splitting a whole video into shots use video-shotlist; for ads with fixed dialogue and timecodes use timed-multi-shot-prompt."
---

# Single-Shot Video Prompt

Turn a script beat, scene or idea into a cinematic prompt for any AI video model. Stage, light and pace one shot the way a filmmaker would.

**Output: always one self-contained prompt in a single code block.**

## House defaults

- Talk to the user in their language. **The prompt itself is written in English.**
- Audio block: always include concrete sound effects and ambient sound. No music bed (music is added in editing). Dialogue only when the script has it.
- After the code block, add two or three plain-language lines explaining which camera angle and lighting you chose and why, so the user can follow without translating the prompt.
- If the user's idea is vague, ask for the missing facts before writing (see Workflow). When you ask, offer 2-4 concrete options with a recommended one.
- When finished, say which skill you used.

---

## Root principle: write what can be seen

A video model reacts to things that are **visible and measurable**, not to mood words. Translate every abstract idea into something observable.

- BAD "tense scene" -> GOOD "man freezes, slowly clenches his fist, light only from the side, half his face in shadow"
- BAD "cool cinematic shot of a car, epic, fast" -> GOOD "low tracking shot alongside the car as it powers through a wet curve, headlights glowing, spray off the tyres, hard buffeting camera shake"

Use plain, direct, instruction-style language. Few precise words beat many vague ones.

Before sending, "watch" the prompt in your head as an audience: does every phrase have one meaning, is the first frame fully specified, is it clear where the subject stands and looks, and where the light comes from?

---

## Workflow

1. **Read like a director.** Find the dramatic shape: where the scene turns, lands, and breathes.
2. **Fix continuity anchors.** Who is in frame, what they look like, what they carry across cuts.
3. **Write the prompt** using the block structure below.
4. **Tag the assets** using the tagging rules below.
5. **"Same as shot X", "like version 1", "exactly that but...":** open the approved prompt for that shot (read the text, do not substitute from memory), copy it verbatim, change only the point the user named, and show a short "changed: A to B" table. If a shot of a type that worked before fails twice, diff the two prompts line by line before rewriting; the working prompt contains locks you will not remember.

If the idea is vague, close the gaps first: actor positions, camera angle, lighting, time of day, how the character behaves, what is in the first frame, how the shot ends. Whatever you leave open, the model fills in, usually not the way you wanted.

---

## Tagging assets

Reference images (`@tag`) decide **appearance and identity**. Text decides **what happens** and locks the details that matter. You need both.

**Naming tags**

- If the user gives tags like `@tag_name`, use exactly those.
- If no tags exist, name them in upload order: `@image1 @image2 ...` for images, `@video1 @video2 ...` for videos, `@audio1 @audio2 ...` for audio.
- Otherwise follow the user's explicit instructions.

**Image + text rule:** describe a character very briefly. A long appearance description fights the reference image and degrades it.

```
@TAG: age + role/build + current state + unique visible features + action-critical details + voice (only if it has a line). 100% matches the reference.
```

When a CLIP has a first-frame image or reference images, do not re-describe the character, setting or lighting already in the image (redundant description confuses the model). Call things by a generic name ("the fox"). Describe only what the image lacks: movement, camera, rhythm of expression, sound. When a clip has NO image, and for every IMAGE prompt, describe everything, including critical small details (tiny text, logos, colors), because the model may drop them. For every prompt, do not describe anything that will not appear in the frame (if the frame crops at the waist, do not write that the character stands on the ground; legs and ground are not in frame).

Never place an `@tag` in a scene where that object is not present; the model will try to force it into frame.

**Give each input image one role** (write a line "Inputs: name, what to take from it" under ACTIVE REFERENCES):

- To make the clip OPEN on exactly one image, pass ONE image only, in the first-frame role (Frame / start_image), with no character sheet or other reference alongside (mixing the two modes demotes the first frame to a mere reference). In the text, name the character briefly and lock the details to keep. If the character's face is not visible in the first frame, add a last-frame image showing the face (same background). To keep a face without opening on an exact image, use the reference role with a character sheet. (Observed on Seedance 2.0 via Higgsfield and Picsart; re-check when tools change.)
- Characters: use the original character sheet, not a scene image that happens to contain the character, as the face reference. Scenes or compositions: one scene image. Three images maximum.

---

## Context isolation

Every generation is a blank page. **The model remembers nothing about the previous shot.** One prompt is one closed document for exactly one shot.

Do not carry in: shot numbers, script titles, summaries of earlier shots, tags or characters not used here, "as above / continues" phrasing, people or props from earlier lines that this shot does not need.

---

## Style: spread it through the blocks, never as a top block

**There is no style block at the top of the prompt.** Style is not one thing in one place. It is a set of facets, each living in the block that controls it, where it works best and means the most. State the look you want, not what to avoid, and tune every line to this specific shot.

| Facet | Lives in block | Write what |
|---|---|---|
| Lighting | **LIGHTING** | source, direction, exposure, key/fill, haze for THIS shot |
| Color / grade | **COLOR GRADE** (own block if the grade is strong, e.g. desaturated teal-cyan) or folded into **LOCATION** + **LIGHTING** if natural | palette as material + light ray + role; never a bare list of colors |
| Lens character | **OPTICS** | FOV in degrees, rectilinear/anamorphic, prime-lens character, motion blur |
| Camera body / tonal character | **CAMERA** | tonal range, highlight roll-off, color science, described as a look, no camera model names |
| Skin / micro-realism | **PERFORMANCE** (or inside **ACTION**) | pore-level realism, capillary flush, living eyes, catch-lights, visible breath |
| Acting | **PERFORMANCE** (or inside **ACTION**) | small pauses, exact eye-line, restraint, emotion at facial-muscle level |
| Physics | **PHYSICS** | gravity, inertia, mass, contact shadows, fluids, particles |
| Composition / positions | **FIRST FRAME / BLOCKING** | frame rule for THIS shot; everyone moves from the first frame |
| Continuity | **POSITIVE LOCKS** | characters, props, environment identical across cuts |
| Costume | **WARDROBE** (own block when costume matters) | material + condition, consistent with the scene |
| Format / resolution / grain / fps / bitrate | **STYLE** + **OUTPUT SETTINGS** at the **end**, right before LOCKS | 8K, photoreal, anamorphic, fine grain, real-time vs slow-mo per segment |

**Placement rule:** descriptive style (light, color, optics, physics, acting) sits *inside the content block it describes*, in the body. Technical/format style (resolution, grain, fps, bitrate, overall look) forms a **tail stack at the end** (`STYLE`, `OUTPUT SETTINGS`), immediately before `POSITIVE LOCKS`. Nothing about style goes at the top: the prompt still opens with `SCENE CONTEXT` and `ACTIVE REFERENCES`.

Use only the facets the shot needs. A natural single take may have no `COLOR GRADE`, `WARDROBE` or `OUTPUT SETTINGS` block and fold those notes into LIGHTING and POSITIVE LOCKS. A graded, multi-segment piece deserves the full tail stack.

If the user supplies a style block or a passage of their own wording, use it verbatim.

---

## Prompt structure

Write the blocks in this order. Logic: context and references first, then space and time, then action and physics, then the descriptive style blocks in their natural places, then the technical style tail. Use only the blocks the shot needs; drop the rest.

```
SCENE CONTEXT
[1-2 sentences: what happens, where, when. Geo-positions of characters.]

ACTIVE REFERENCES
[@tag + minimal anchor of critical details + "100% matches the reference"]

LOCATION MAP
[Foreground / midground / background, where the camera is, where light comes from, movement paths. Naturalistic color can live here.]

FIRST FRAME / BLOCKING
[Who is where in the first frame: positions, orientation, gaze. Composition rule for this scene.]

FORMAT MODE
[Choose the level of control the shot needs:
 - Single continuous shot - "one continuous shot, the camera does not cut on its own."
 - Sequence of cuts, no timecodes - "CUT 1 ... CUT 2 ... CUT 3", described in order.
 - Timed multishot - explicit HARD CUTs at stated seconds.]

OPTICS
[Shot size + FOV per segment + lens/optical character. For multishot add "no drift mid-segment".]

CAMERA
[Operator behavior: height, distance, movement, focus. Camera-body tonal character as a look.]

ACTION
[Events at the precision the shot needs. Camera motion and subject motion stated separately.]

PERFORMANCE        (when acting matters)
[Acting + skin/micro-realism: muscle-level emotion, eye-line, catch-lights, breath, pore-level detail.]

PHYSICS
[Mass, inertia, contact, fluids, particles.]

LIGHTING
[Source, direction, exposure - priority block.]

COLOR GRADE        (when the grade is strong / stylized)
[Palette as material + light + role; grade character. Omit for naturalistic looks - fold color into LOCATION/LIGHTING.]

WARDROBE           (when costume matters)
[Material + condition, scene-logical.]

AUDIO
[Only the needed sound / line.]

STYLE              (technical-style suffix)
[Overall look in words, photoreal, format, grain - no director or equipment names.]

OUTPUT SETTINGS    (when format must be pinned)
[Resolution, anamorphic, real-time vs slow-mo per segment.]

POSITIVE LOCKS
[Short fixers against likely failures, in positive form, restating critical info once. Continuity lives here.]
```

The AUDIO block follows the house rule: list each concrete sound of the scene, then a line such as "No background music, no musical score, no melody, no singing. The soundtrack contains only these sound effects...", and repeat that in one line inside POSITIVE LOCKS. Do not rely on a lone "no music" at the very end. If there is dialogue, write the exact line. Some models have no switch to turn music off (for example Kling Omni with audio generation on) and some leak a few seconds of music even when told not to; warn the user up front. If the picture is good but music leaked, keep the clip and remove the music in post rather than re-running (every re-run costs credits).

A **lock** is a short, hard fixer placed beside what it protects, for example `"headlights stay glowing in every shot"`. Write densely where you need control, sparsely where you do not. State each important thing once, clearly.

---

## Cuts and timing

Choose the precision the shot really needs. These are points on a scale:

- **One continuous take (oner)** -> "one continuous shot, the camera does not cut on its own."
- **Sequential cuts, no timecodes** -> describe in order `CUT 1 ... CUT 2 ... CUT 3`. Use when you want specific cuts but exact timing does not matter.
- **Timed multishot** -> explicit HARD CUTs at stated seconds. Use when beats must land on the clock.
- **Free b-roll** -> do not lock cuts; let the model find its own angles.

Once you specify cuts (timed or not), also lock that the camera adds none: *"cuts only at the specified points, the camera does not cut on its own."*

**Timecode form** (only when timing matters):

```
0.0s to 1.0s - [description]
1.0s HARD CUT
1.0s to 3.0s - [description]
```

**Sequential form** (cuts without timecodes):

```
CUT 1 - [description]
CUT 2 - [description]
```

**Cut types:** `HARD CUT`, `SMASH CUT`, `MATCH CUT`, `INSERT CUT`, `REVERSE CUT`, `WHIP CUT`. Use fades or crossfades only when the user asks for them.

Across cuts inside one clip, keep: the same cast, the same geometry, on-screen direction, eye-lines, lighting, wardrobe and prop condition.

---

## Direction

**Blocking.** Say exactly where each character stands, sits or moves; what the hands do; what is between them. "She sits across from him at the diner booth, knees touching under the table" beats "they sit and talk."

**Rhythm.** Read the dramatic structure. A confession needs air, long holds, silent beats. Action compresses and cuts short. A reveal lands on a held close-up.

**Performance.** Translate emotion into specific, visible direction:

- BAD "she looks sad" -> GOOD "her eyes drop to the table, jaw tightens, she swallows once before answering"
- BAD "he is angry" -> GOOD "knuckles whiten on the glass, breath shortens, eyes never leave hers"

Default to restraint: in most cases a whisper plays better than a shout.

**A clip that must hold one expression throughout:** describe it by facial parts (brows, lids, eyes, mouth) at the start of ACTION, at the moment it changes, and in POSITIVE LOCKS ("same determined expression from the first frame until the eyes close at 4.0s"). State change moments in seconds. Avoid emotion names, and avoid "eyes wide" (models draw it as surprise or panic).

**Crowds (five or more subjects):** state the number of clusters and the count in each; "each facing a different direction at different heights, no rows, no formation"; give each one's size as a number relative to the frame; give each one's state (standing, hovering, bending to feed). Models love to line things up, grid them and bloat them. If it fails twice, generate individuals separately and composite them onto an empty background (in post or on the still image).

**Continuity** (keep in mind; not a block): carried state (wet / dry / bloodied), appearance that does not drift, emotion carried from the prior shot, one time of day and one weather unless the location changes.

**Camera language.** Be specific: FOV in degrees, height, movement, motivation. Every camera move has a reason.

- "Low-angle 18° dolly-in, slow push from waist to chest as she realizes."
- "Static 47° two-shot, eye-level, locked off - lets the silence sit."
- "Handheld 63°, follow from behind - camera lags half a beat."

---

## Prompt-writing rules

- **Positive statements only.** Describe what should happen, not what to avoid.
  BAD "does not fall backward" -> GOOD "stays upright, feet planted."
  Exception: the "No background music..." line in the AUDIO block.
- **Speed in km/h.** BAD "fast/slow" -> GOOD "moves at 40 km/h", "camera pans at 5 km/h."
- **Four-legged characters running hard:** name the visible gait and speed: "gallops like a racehorse at 30 km/h, long strides, body low, all four hooves leave the ground at moments"; PHYSICS says only "slight bobbing". Avoid "short bouncy strides" (the model gives a gentle hop).
- **Atmosphere in percent / meters.** BAD "light fog" -> GOOD "fog density 40%", "haze visible at 15 meters depth."
- **Atmosphere escalates in steps across shots.** Shot 1: fog 20% -> Shot 2: 40% -> Shot 3: 60%.
- **Giant scale relative to human height.** BAD "huge", "three meters tall" -> GOOD "stands as tall as four humans stacked head to toe."
- **Left / right are from the camera's point of view.** "Subject moves left" = screen-left.
- **Describe environment interaction with physics.** Snow melting on skin, rain running down hair, wind pulling fabric.
- **Emotion through muscle movement, not labels.**
- **Audit every key verb and adjective.** Ask: "what is the most common meaning of this word, and what other object or motion could the model draw?" Replace with a description of what is visible. One wrong word can cost a whole generation.

**Words that commonly misfire (illustrative; also applies to image prompts).** The right column is the kind of fix that works:

| Risky wording | What the model tends to draw | Replace with |
|---|---|---|
| "fly" for a character with no wings | invents wings | "leaps and hangs weightless in mid-air, only legs and tail visible, bare body" |
| "flap like wings" | a scarf flaps instead of the limbs | "front legs paddle", scarf tied tight |
| "head over heels" | sideways tumbling | "spins on the vertical axis from head to toe, like a ballet dancer, head always above feet" |
| "both front legs" in a half-body crop | draws three front legs | "exactly two front legs, exactly two paws visible in the whole image" + "hind legs and rear half are outside the frame"; add "a third leg" to the avoid list |
| "bright head + glowing tail" for a shooting star | bullet with a long straight tail | small point of light the size of the brightest star, thin stardust tail, gently curved path |
| "eyes wide" | round surprised or panicked eyes | brows lowered and drawn together, upper lids half closed, eyes narrowed |
| "sits" for a character in flight | sits on a hill | a flight-posture verb, never "sits" |
| "lowered eyebrows" | drooping brows | describe the brow as a slight curve |
| "one meter" for a cliff height | low cliff, open sky | drop the number; describe the cliff filling the frame |
| "cliffs, rims, edges" | tilted 3/4 view or a deep pit | describe only the silhouette mass, not the surface |

---

## Optics: shot size, lens, FOV

Two levers decide "how it is shot": **shot size** and **focal length**.

### Shot size

| Abbrev. | Meaning | What is in frame |
|---|---|---|
| ECU | Extreme Close-Up | one detail: an eye, a button, a headlight, a hand |
| CU | Close-Up | the whole face / one thing filling the frame |
| MCU | Medium Close-Up | head and shoulders |
| MS | Medium Shot | down to about the waist |
| WS | Wide Shot | the whole person + surroundings |
| EWS | Extreme Wide Shot | scale, location |

### Focal length (mm, for your own thinking; do not put mm in the prompt text)

| Lens | Effect | Use for |
|---|---|---|
| 24-35mm wide | spacious, mild perspective distortion | action, immersion, wide scenes |
| 50mm normal | natural perspective, "like the eye" | realism, neutral scenes |
| 85mm portrait | soft blurred background, subject separates | portraits, emotion |
| 135mm+ tele | strong compression, "watching from afar" | observation, distance, sports |

In the prompt text use **FOV in degrees** from the table below, not mm.

### FOV reference (degrees to put in the prompt)

| FOV | Approx. mm | Purpose | When |
|---|---|---|---|
| 180° | Fisheye | spherical distortion | POV, dream states |
| 107° | 14-16mm | ultra-wide architectural | huge interiors, epic openers |
| 84° | 20-24mm | wide | establishing, blocking a group |
| 63° | 28-35mm | observational | wide observation, documentary |
| 47° | 40-50mm | human, neutral view | all-purpose opener, medium shots |
| 29° | 75-85mm | portrait compression | medium-subject separation, bust-level dialogue |
| 18° | 100-135mm | natural portrait | portrait close-ups, keeping identity |
| 12° | 180-200mm | detail tele | hands, objects, details on a wide background |
| 8° | 300-400mm | extreme compression | observation, broadcast |

Use only the discrete steps in the table. Never write "23°"; use 18° or 29°. In multishot, set the FOV per segment and add `"no drift mid-segment"`.

### Where the camera goes in the prompt

Camera information belongs early in the core layers (subject -> action -> camera -> style -> constraints). Push it to the very end and the FOV gets ignored; push it to the very top and it fights the character's identity. The block structure above satisfies this by placing OPTICS and CAMERA right after the spatial blocks and before ACTION: treat them as "the third layer", not first and not last.

---

## Optical techniques

**Voyeur look (the hidden-camera effect)** needs all three at once:

1. Foreground occlusion: a blurred object in the near foreground covering 20-30% of the frame (wall, pillar, branch, archway).
2. Atmospheric haze: fog / dust / heat between camera and subject.
3. Distance vantage: super-tele 8°-12°, the camera operator anchored far away.

Change the occluder between beats; keep a single vantage point.

**Sports broadcast:** `8° super-tele + handheld 1-2cm tremor + "anchored at distance, finding the action"`.

**Small object on a wide background (snake-cam):** `84° wide FOV + low-angle right up against a small object`. The foreground object is magnified and the background recedes deeply.

**Intimate wide:** `63-84° wide FOV on a close face`. The face is centered and the surroundings read without blurring.

**Compressed air column at tele** 8°-12°: `"dust suspended in the long compressed air column between camera and subject"`, `"heat shimmer compressed into a wall of haze in front of the figure"`.

---

## Special procedures

**Four-mechanism consistency stack for multishot with extreme FOVs (8°, 107°):**

1. Sequence-wide identity lock: one single setting image for every beat.
2. LENS LOCK opener: a sentence stating the FOV at the start of each beat.
3. LENS CHECK closer: re-confirm the FOV at the end of the beat.
4. Color through material + light, never a bare list.

All four are required; otherwise an extreme-FOV multishot falls apart after 2-3 beats.

**Whip-pan timing:**

```
0.3s - Subject A settled
0.8s - WHIP motion-blur transition
1.4s - Subject B settled
```

A whip shorter than 0.8s becomes a hard cut with no blur.

**Mixed speed (real-time + slow-mo):** use only hard cuts between the two speed modes. Each shot keeps one speed from start to finish.

**Cracks and breaks not caused by impact (anti-impact lock):**

- "crowd PRESSES, not strikes"
- "fracture originates from edge stress, not center impact"
- "no impact point - pressure-based crack"
- timing runs from the edge inward, not radiating from a single point.

---

## Camera, light, color

**White balance** in Kelvin, set by the mood of the scene and fixed within a shot (3200K / 4000K / 5600K / 8500K).

**Equipment:** describe the look, not the kit. Do not name camera bodies, film stocks or lenses; they are ignored or break complex motion.

**Color rule:** tie color to **material + light ray + compositional role**, never a bare list.

- BAD "the woman wears red, the man wears blue"
- GOOD "crimson silk scarf catching the cold tungsten spill from the corridor"

**Layered background:** describe foreground / midground / background separately.

**Camera on the dark side**, with the operator's axis stated.

---

## Self-check (before every prompt)

- Blocks in the right order: context and references, then space/time, then action/physics, then style in its own blocks, technical style tail last?
- Tags follow the rules (`@tag_name`, or upload order `@image1`/`@video1`/`@audio1`, or the user's instructions)?
- Each `@tag` appears only in a shot where that object is present?
- No style block at the top; the prompt opens with SCENE CONTEXT / ACTIVE REFERENCES?
- Each style facet is in the right block (light -> LIGHTING, color -> COLOR GRADE or LOCATION, acting / skin -> PERFORMANCE, format / grain -> STYLE + OUTPUT SETTINGS tail)?
- Style tuned to this shot, not generic?
- Every sentence is positive (no "does not X")?
- Speed in km/h, atmosphere in % / meters, giants relative to human height?
- Emotion through muscle movement, not labels?
- Left / right from the camera's view?
- FOV in degrees from the reference table (no mm, no arbitrary numbers)?
- CAMERA block in the third layer position?
- White balance in Kelvin matching the mood?
- Color through material + light + role, not a list?
- Camera on the dark side with the operator's axis stated?
- Background layered foreground / mid / back?
- Multishot: FOV per segment + "no drift mid-segment"; extreme FOV -> all four consistency mechanisms?
- If a composition image is supplied as a reference, the text agrees with it (shapes, positions, character sizes), except for motion after the first frame?
- AUDIO has concrete sounds / ambience, no music, dialogue only if the script has it; includes the "No background music..." line, repeated in POSITIVE LOCKS?
- Clip with a first-frame image: the image alone in the first-frame role (no character sheet alongside)? The prompt describes only what the image lacks and nothing outside the frame?
- Every detail traces back to the approved plan or a reference image (no invented ideas)?
- Every key verb and adjective checked against the misfire table? If a similar shot was already approved, was it copied verbatim with changes listed?
- Review rules: give feedback at the right place, cap revision rounds at three, and match depth (quick / normal / deep) to the stakes.

---

## Final rules

- **The prompt is English only.**
- **Positive statements only**: name the destination, not the prohibition.
- **No director names, no famous works as templates, no equipment names.** Exception: if the user themselves names a famous character, you may use it ONLY to describe a pose or gesture ("flies like a superhero"); never to take a face, costume or style, and never use brand names or logos on objects.

For other jobs: splitting a whole video into shots -> `video-shotlist`; multi-shot ads with fixed dialogue -> `timed-multi-shot-prompt`; real-person-style selfie or UGC clips -> `ugc-video-prompt`; keeping one face across shots -> `character-sheet`.

## Examples

**Good 1.** User: "Write a prompt for a girl at a window reading a letter, just gently sad."
Right result: one English code block opening with SCENE CONTEXT / ACTIVE REFERENCES, no style block at the top; emotion as muscle movement ("her eyes drop to the page, jaw tightens, she swallows once"); `Camera 47°, locked off, eye-level`; WB 4000K; `AUDIO: soft room tone, distant rain on glass, paper rustle. No background music.`

**Good 2.** User: "Detail the close-up of coffee being poured."
Right result: FOV 12°, speed in km/h, liquid physics and contact shadows in PHYSICS, POSITIVE LOCKS all positive; AUDIO only the cup touching the table and the pour, no music.

**Bad 1.** A prompt with a full camera setup and beautiful lighting but an AUDIO block saying "soft cinematic piano score."
Why it is wrong: the house rule is no music bed; only sound effects and ambience, with dialogue when the script has it.

## Credits

Adapted from a community skill of unknown authorship (`video-shot-detail`, a single SKILL.md with no author or license stated). This version is a rewrite in English with its full capability kept and examples replaced; no text was taken from third-party code or data files.

If you are the original author and want this removed or credited differently, please contact me: https://stephanduong.com/about-me/
