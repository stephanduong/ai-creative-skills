---
name: ugc-video-prompt
description: "Write prompts for UGC-style video: a fictional AI character or a product filmed on a phone so it looks like real social-media content, not an ad. Built for Seedance 2.5 / Higgsfield; works for any model with reference images. Eight formats: talking to camera with a locked voice, interview, silent text-over b-roll, continuation; unboxing, try-on, step-by-step tutorial, product with voice-over. Covers RELIGHT, ACTING TASK, product-handling rules, truth mode, a ban on invented testimonials, and showing the credit cost before generating. Any industry, cosmetics first. Use when the user says: UGC video, virtual KOL/influencer clip, talking-to-camera, interview clip, b-roll for text overlay, continue the video, unboxing, try-on, product review, how-to/tutorial, product voice-over. Do NOT use for: cinematic single shots (use single-shot-video-prompt); multi-shot ads with fixed dialogue and timecodes (timed-multi-shot-prompt); a character that does not exist yet (character-sheet); still product photos (product-photography); writing the spoken script itself (short-video-script, ai-creator-content-plan)."
---

# UGC video prompts for AI characters and products

How to write video prompts that look like REAL social content: a person (a fictional AI character) filmed on a phone, never an advertisement. The character half of this skill was refined across three fictional characters and about 40 production prompts. The product half (formats E–H) draws on public UGC-video workflows (see Credits) and was rewritten with the house rules below.

Works for any industry (fashion, home goods, tech, food); examples lean toward cosmetics.

## House rules (they win over every reference file)

1. **No music in the prompt.** The AUDIO block always contains: "No background music, no musical score, no melody, no singing. The soundtrack contains only these sound effects..." (full wording in `single-shot-video-prompt`, AUDIO block). Never a lone "no music" at the end.
2. **One output per run.** No "3 versions", no "4 people to choose from". One run = one image or one clip.
3. **Assign image roles in words, never `@Image N` / `@image1`.** Name each image by what it shows, plus what to take and what to ignore. Max 3 images per run.
4. **Voice depends on the format.** Formats C, D, E, F, G, H: the clip has no voice, only sound effects and room tone; voice or voice-over is made last, in the audio/post stage (`ai-film-pipeline`, `ai-film-post-production`). **Exception: formats A (talking to camera) and B (interview) speak inside the clip with a locked voice file.** See "Voice by format".
5. **Show the plan and the cost before anything that spends credits** (see "Present before generating") and wait for an explicit go-ahead.
6. **Two failures = stop.** If the same clip or image fails twice, do not run a third time; offer 2–3 alternative approaches with costs and ask the user to choose.
7. **When you ask the user something, offer 2–4 options** with your recommendation first and one line on what each option gains and loses.
8. **Prompts are in English.** Spoken lines inside the clip stay in the character's language, in full.

## Safety gate (before writing anything)

If any item fails, STOP. Do not work around it and do not silently change the brief.

- **Adults only, 21+.** If the brief contains a child, student, "kid", "teen", or an age not clearly adult: stop and ask. Never quietly change an age. No celebrities, real people who have not consented, or impersonation; no imitating a real person's voice.
- **A real product needs real reference photos** (ideally the white-background 4-angle set from `product-photography`; clothing: a garment sheet). No photos: ask for them; never substitute stock or AI images. Do not invent text on a side of the product that has no photo.
- **Truth mode:** only claim benefits from an approved claims list, verbatim. No list: describe only what is visible. Details: `references/script-and-hooks.md` §1.
- **No invented testimonials:** the AI character never says they bought, used for N weeks, or got results ("I've used this for three months"); no star ratings, no "real customer". **Cosmetics never promise drug-like results** (treats acne, cures pigmentation, before/after on skin). Details and banned phrases: `references/script-and-hooks.md` §2.
- **Products not to make:** prescription drugs, tobacco/vapes, gambling, weapons, counterfeits, adult products, political campaigning, risky financial services. Try-on: no lingerie, sheer garments, or suggestive posing.
- **Uploading images:** the first time in a session you upload a person or product image to a service, say in one sentence that the image will be sent to that service's servers.

## How to answer

1. A short opening paragraph: which creative direction you chose and why.
2. ONE complete English prompt per video, in a single code block.
3. At most 3 follow-up options, short.

Deliver prompts in chat; bundle into a document only when asked. For batches: one code block per video with a one-line title above it; still run clips ONE at a time, each with its own go-ahead.

## Step 1: Choose the format

| Situation | Format | Read also |
|---|---|---|
| Character talks to camera, filming themselves | **A. Talking clip** (locked voice) | this file |
| Character answers an off-screen interviewer | **B. Interview clip** | this file |
| No dialogue; script will be text laid OVER the picture in post | **C. Silent text-over b-roll** | this file |
| Part 2+ of a longer script; Part 1 attached as reference | **D. Continuation** | this file |
| Face-visible person opens a package and reacts | **E. Unboxing** | `references/unboxing.md` |
| Person wears/holds the item to show fit and material | **F. Try-on** | `references/try-on.md` |
| Person demonstrates use, one step per cut | **G. Step-by-step tutorial** | `references/tutorial.md` |
| Product is the hero, voice-over off-screen, person is only hands or POV | **H. Voice-over product** | `references/voice-over-product.md` |

A "product review" where the person talks to camera is format A told as a story with the product in it (structures in `references/script-and-hooks.md` §4). Formats E–H always also read `references/product-handling.md` and `references/multi-panel-boards.md`. Any format with spoken words: `references/script-and-hooks.md`. If the format is unclear, ask the user one question with options.

**Duration.** Seedance 2.5 on Higgsfield accepted 4–30 seconds per generation when this skill was written (verify with the tool; limits change). The original character workflow capped clips at **30 seconds**; the product workflow keeps each clip at 4–15 seconds and joins several clips in post. Speech estimate: about 165 words/minute at normal pace, 200+ when fast (English figures; measure other languages on a real voice file). Script plus the closing beat must fit; near the limit, shrink the post-speech beat to 1–2 s and write "audio paced to ≤28s". Longer scripts: split into two settings joined by ONE hard cut (voice and ambience stated as continuous across the cut), or write Part 2 as a Continuation prompt. Formats A–D: never more than one cut per generation. Formats E–H use multi-panel boards, so a clip has 4 or 8 hard cuts matching the panel count.

## Voice by format

| Format | Method | What the video prompt says |
|---|---|---|
| **A talking, B interview** | **Speaks inside the clip with a locked voice.** (Deliberate exception to the "voice last" rule of `ai-film-pipeline`.) | the character's voice file (generated from the "Voice prompt", approved by the user) is attached as the audio reference; dialogue quoted VERBATIM in the prompt; lip-sync matches the file (see Audio) |
| **C b-roll, D continuation, E unboxing, F try-on, G tutorial** | **Picture first, voice later** | the clip has NO voice; if the person has lines, the mouth moves naturally as if speaking, face toward camera, mouth unobstructed; do not paste dialogue into the prompt (the model will try to speak it or paint it as text); still write timecodes per phrase. Voice is made and lip-synced in the audio stage |
| **H voice-over** | **Picture first, voice-over later** | no voice; any person in frame keeps their mouth closed |

The voice file for A/B is its own generation: show the 4 parts, with cost, and wait for a go-ahead like any credit-spending step. One approved voice file is reused for every clip of that character.

## Step 2: Assemble the prompt in this order

```
TOP PRIORITY (read first): numbered list of the 4-6 rules this specific video lives or dies by
=== REFERENCE ROLES (each attached file named by what it shows; max 3 images) ===  the character sheet / the location photo or the cleaned storyboard sheet / the product reference sheet / the voice file (formats A and B only) / the reference clip (continuation)
CRITICAL — RELIGHT
IMAGE QUALITY
Style
Camera movement (or CAMERA & EDIT STRUCTURE when there is a cut)
ACTING TASK (talking/interview) or Performance (b-roll)
Physics
Composition
Consistency
Editing
Technical
ON-SCREEN TEXT: none. (Added in post.)
Audio
Mood & tempo
SHOT BREAKDOWN (timed beats)
```

Every block exists because it blocks a failure that has happened. Formats E–H add their own locks (HANDS, LABEL LOCK, BOX RULE, GARMENT LOCK, STEP LOGIC, PRODUCT IS THE HERO) to TOP PRIORITY and next to the cuts they protect.

### REFERENCE ROLES (assign each file a role in words)

- **Character sheet** ("the character sheet"; the 3-panel sheet from `character-sheet`; for try-on use the "wearing the item" sheet). Describe the identity markers VERBATIM and identically in every prompt for that character (face shape, hair, eyes, jewelry). Outfit is described per video. Always add: "identity reference ONLY (face, hair, outfit), NEVER its lighting".
- **Location photo** ("the location photo"): "Scene reference only, generic, no brands, no readable text." Reuse the same photo for every video set in the same place; that keeps the character's world consistent. Formats E–H: a cleaned board usually replaces the location photo (max 3 images).
- **Product photo** ("the product reference sheet"): "supplies only the product's exact shape, colour and label wording — ignore its white background and layout". Label-lock wording: `references/product-handling.md` §5.
- **Voice file** (formats A, B; "the voice file"): "this audio file is the ONLY spoken content; use it exactly as recorded" plus one line describing the delivery style so the face acts in sync.
- **Reference clip** (format D; "the reference clip").

A clip that must OPEN on one exact image: pass that single image as the first-frame role, with no sheet or other reference (first-frame rule in `single-shot-video-prompt`). Never combine the 4-angle product set with a first-frame image. When presenting, include a line "Images supplied: which image, what it contributes".

### CRITICAL — RELIGHT (mandatory; character sheets are flat photos on white)

Discard the reference image's lighting completely and relight the subject from scratch for the scene: name the key light and its direction, the fill, at least one COLOR BOUNCE from a named surface, and real contact shadows so the character sits in the scene. End with: "must look physically present and photographed in the location — never a cut-out pasted from a white background; never brighter than the environment." Without this block the character looks like a sticker. A product from a white-background 4-angle set needs the same relighting (contact shadow on the table, colour bounce from nearby surfaces).

If the light does NOT change during the shot (e.g. dawn), add LIGHT STABILITY: "the lighting state is constant — not a time-lapse." Models love compressing a whole sunrise into 10 seconds.

### IMAGE QUALITY: pick ONE look per character and keep it

- **Clean modern flagship** (recent phone, clean; for polished or younger characters): clean, bright, sharp; no noise, haze, vignette; real skin, no smoothing, no cinematic grade, no film grain.
- **Retro ~2016 old phone** (for rustic or nostalgic characters): 720p–1080p softness, narrow dynamic range with blown windows/sky, warm-yellow white balance, faint shadow noise, slight compression, slow auto-exposure — but NEVER a film-grain / vignette / "aged" FILTER; the poor quality is honest, not stylised.

Both looks share pore-level skin realism, "no waxiness, no plastic, no AI-smooth face". Product UGC adds: deep focus across the frame, no cinematic background blur, no slow motion.

### Camera: it must feel ALIVE, never staged

The words "fixed tripod" kill the real-footage feel. Pick one living camera setup and write out its imperfections:

- **Propped:** leaned on a stack of books / vase / teapot / jar; opens with a small settle-wobble as the phone finds its footing, then holds with a slight natural tilt, a faintly "breathing" sensor and one autofocus hunt.
- **Handheld selfie:** the character's own extended arm, bobbing with their steps, the mild wide-angle distortion of a front camera; angle changes come from the CHARACTER raising or lowering the phone, never from a cut. The holding hand is already busy: only one hand is left to work (`references/product-handling.md` §4).
- **Placement open:** the camera is already rolling while the character sets the phone down: face close and distorted, the world tilting, settling wobble, frame locking. It may never be picked up again (can end mid-take with the phone still recording).
- **Handheld by a companion:** a slight sway while standing, one small human reframe, one adjusting step.
- **Mounted in a vehicle:** locked frame but carrying the ride's real vibration and sway; light sweeping across the face.
- **Operator point of view** (format H): only ONE hand visible; the phone is never in frame.

No spinning or turning away from camera unless requested (the try-on turn is requested). Every angle change is caused by the character's own hand or companion. The recording phone never appears in frame; no mirrors or reflections in formats E–H.

### ACTING TASK (for every shot with a face)

Never build a performance on directed outcomes ("raise eyebrow", "look sad"). Direct a task the character is fully invested in:

```
ACTING TASK — [NAME] (fully invested; the work reads through the eyes / stillness / brow line):
SCENE DIRECTION (unspoken): one line — what this take is FOR.
MOTIVE (fuel): why THIS person pushes it — rooted in their backstory.
GOAL: their personal fight in this take.
OBSTACLE: what presses against the line; what one crack costs.
TACTIC: what they DO to the viewer/partner, with eye-work as action (checking the lens after each point: did it land?).
Moment to moment: one beat per dialogue phrase — "«words»" — action verb + what the eyes check. Mark where the register breaks (the break IS the delivery).
(Safety: gaze always engaged in the task — never frozen or glassy; natural blink cadence.)
```

Formats A, B: the Moment-to-moment line quotes the dialogue verbatim. Formats E, F, G (voice added later): replace "«words»" with a timecode plus the idea of the phrase ("2.0–4.5s — the price point"); do not paste the line.

Physical business (counting on fingers, handling a prop, adjusting a ring mid-sentence) is welcome as a CHANNEL for the task, tied to specific words. Emotion adjectives are never instructions; the audience feels something because nobody "performs" it. A character handling a product is the GUIDE or DEMONSTRATOR, not a customer who bought it (no invented testimonials).

### Props, products and other people

- Any prop that moves must be PRESENT FROM THE FIRST FRAME (glasses on head, phone in hand, coin between fingers) with a PROP RULE: "does not appear, disappear or change design; moves only in the scripted beat(s)." Otherwise it materialises from thin air.
- Product: exactly ONE unit in the whole clip; size given against the hand plus centimetres; lid opened before contents come out; one action per cut; one state per object per cut. Per-category table (bottle, jar, tube, compact, lipstick, clothing, tech, food…): `references/product-handling.md`.
- A character's signature gesture must be used SPARINGLY: one signature move (a look over the glasses, a slow closing nod) at key beats only, so it stays a brand.
- Other people: at the frame edge, softly blurred, faces NEVER visible, to protect consistency and focus.
- Phone/TV screens in the scene are always unreadable/generic (no AI-garbled text).

### No-IP (hard rule: no copyrighted material)

No real brands, logos, badges, brand paint schemes, aircraft tail numbers, licence plates, readable signs, place names or copyrighted music. Cars are "generic [style] design, no badges"; bags "no brand charms". Brand names spoken in a script the user supplied are the user's/client's editorial right, but the IMAGERY stays generic. The only exception: the user's or client's own product (with real photos) keeps its real label, locked with LABEL LOCK; no other brand's label in frame. Modest, fully clothed styling from start to finish.

### Audio

- **Every format:** list 3–5 specific sounds coming from inside the scene, then the house sentence: "No background music, no musical score, no melody, no singing. The soundtrack contains only these sound effects and room tone." Repeat one line of it in TOP PRIORITY.
- **Formats E, F, G (person speaks, voice added later):** add "No spoken voice — dialogue is added in post; her lips move naturally as if speaking, mouth unobstructed." Do not paste the script.
- **Talking clips A, B (locked voice, speech inside the clip):** lip-sync matches the voice file exactly; "lips completely still when the audio is silent, no added words, no other voices"; dialogue quoted VERBATIM; the interviewer is distant from the mic, different timbre, never in frame; the voice runs continuously across any cut.
- **B-roll:** "NO dialogue anywhere — ambient SFX only", 3–5 specific in-scene sounds laid under everything.
- **Format H:** "No spoken voice — the voiceover is added in post"; the person in frame keeps their mouth closed.
- **Music:** none, even if a source script has a "Music" line. **On-screen text:** none; add in post (including "Step N" labels of format G).

Seedance sometimes leaks a few seconds of music anyway: if the picture is good, keep the clip and filter the music in post (`ai-film-post-production`); do not rerun.

### SHOT BREAKDOWN

Timecoded beats (0.0–4.0s — …) tied to each phrase or micro-action; one named central beat (THE PAUSE / THE FLIP / THE SIGNATURE); a final beat after the speech ends; b-roll ends so it can loop (end pose ≈ start pose). Formats E–H: each board panel is a cut "Cut N (a-bs) — [shot size] [camera]: ...", with the first three (or seven) cuts ending in the exact words "Hard cut to.".

**The 2-second opener (any format with a person):** the first frame is already mid-action; the first spoken word is content, not "OK / So / Wait / Hey guys". Eight opener types and 19 story structures (product enters at 40–60% of runtime): `references/script-and-hooks.md`.

## Format D: Continuation (Part 2, with Part 1 as reference)

Open with: "CONTINUE THE VIDEO from the last frame of the attached reference clip — seamlessly, with no visual reset of any kind." State that ALL visuals (person, room, outfit, light, framing, camera position) come from the last frame: do NOT describe framing, proximity, lighting or setting; the reference clip IS that information. Keep only: TOP PRIORITY, REFERENCE ROLES (the reference clip, no voice file: voice is made later), a restart line ("picks up mid-gesture exactly where the last frame leaves them"), ACTING TASK, minimal Physics ("everything continues as in the reference"), Editing, Audio, SHOT BREAKDOWN. Seedance 2.5 has a clip-extension mode (`video_extension`); offer it as an alternative when presenting, with its cost.

## Format C specifics: silent text-over b-roll

The script becomes text the user adds in post, so: TEXT-SAFE FRAME (top third visually quiet, subject in the lower two thirds); one micro-action with a small arc (neither posing nor chaos); 8–12 seconds and loopable; the world changes across a series (different outfit in EVERY video; hairstyle changes only occasionally, as an event).

## Voice prompt (write early for approval, generate the file in the audio stage)

A single bracketed block: `[voice: age+gender, accent with anti-drift qualifiers ("not posh"/"not frail"), timbre, pacing, signature quirks ("a drawled darling"), energy]` plus one primer sentence taken from the character's real script, containing their characteristic pauses. The voice description is approved together with the character sheet. Formats A, B: the voice file is generated BEFORE the clip to lock the voice; other formats: in the audio stage. A good primer becomes the voice file reused for everything that character says; only the recording-space note changes per format (in a room / handheld / close mic). Never imitate a real person's voice.

## Companion stills (same relighting logic)

- **Avatar:** 1:1, face fills the frame, the character's brand expression (open smile / warm eyes without a smile / smirk behind sunglasses).
- **Setting:** an empty scene, no people, "lived-in not staged", lit for the future video's key light.
- **iPhone-style photo:** "authentic candid iPhone photo, casual imperfect framing, mild HDR, true-to-life colors, subtle sensor grain, no retouching, looks like a real photo from her camera roll."
- **Multi-panel boards** (formats E–H): `references/multi-panel-boards.md`.

Each image is its own generation: present the 4 parts, one version.

## Models (verify with the tool before the first run of a session)

| Job | Model | Notes |
|---|---|---|
| Video clip | Seedance 2.5 (`seedance_2_5`), reference mode, 9:16 | 4–30 s; a 480p draft can be upgraded to 1080p |
| Multi-panel board | GPT Image 2.6 (`gpt_image_2_6`), 21:9, 2k | no text on the board |
| Board clean-up | Seedream 5.5 (`seedream_5_5`), 21:9, 2k | mandatory after every board |
| Character sheet | Soul 2.0 / Soul Cinema | see `character-sheet` |
| 4-angle product photos | Nano Banana Pro | see `product-photography` |

Check models with a free listing tool before the first run. If a model is gone, tell the user; do not silently swap.

## Present before generating (mandatory, every time, even small edits)

One message with 4 parts:

1. **My understanding:** one or two sentences — format, product, character, what you chose yourself (camera style, opener, story structure, voice in clip or added later).
2. **The full prompt** in a code block (paste it again in full even if unchanged).
3. **Settings:** model, duration (or ratio for images), resolution, the **credit cost** from the cost-estimate tool at that moment (never a hard-coded price), and a line **"Images supplied: [name] contributes [what]; …"**. If a cheaper equivalent exists (480p draft), show both prices. Write "failure N/2" on a rerun.
4. **Ask for a go-ahead:** "Run" / "Not yet", naming the exact clip or image and the cost.

Do not switch on any free/unlimited allowance unless the user asks. Run exactly what was presented. Formats E–H pass four approval gates (board plan → exact script → draft prompt → final): `references/multi-panel-boards.md` §6.

## Posting: label it as AI-generated

When delivering an approved clip, include a reminder (rewrite in your own words):

> This is an AI-generated promotional video, not a real customer review. The person is an AI character. When posting: switch on the platform's "AI-generated content" label, do not write "customer bought this", no customer names, no star ratings; every claim must be true for the real product.

TikTok, Facebook/Instagram and YouTube have AI-disclosure labels or toggles; platform rules change, so check the platform's policy page before posting for a client. Sponsored or paid posts: add the ad disclosure the platform and local law require.

## Known failures → fixes

| Symptom | Fix |
|---|---|
| Character looks like a sticker | RELIGHT block missing/weak: name the key-light direction + colour bounce + contact shadow |
| Prop appears like magic | Prop present from the first frame + PROP RULE |
| Sunrise/sunset plays as a time-lapse | LIGHT STABILITY line |
| Too glossy, looks like an ad | Living camera: settle-wobble, casual tilt, autofocus breath; never "tripod" |
| Dead, glassy eyes | ACTING TASK with eye-work as the action + blink-cadence safety line |
| Face drifts | "face and identity match the character sheet 100% for the entire take" + identical identity wording |
| Over-acted / puppet-like | "never staged, never stiff, never puppet-like"; task over choreography |
| Wrong language spoken | "speaks ONLY English throughout, never Chinese or any other language" in TOP PRIORITY and Audio (swap in the script's language) |
| Does not fit 30 s | speak faster note, 1.05x audio speed-up, or split with a hard cut / continuation |
| **Text painted on the picture** (captions, "Step 1", odd lettering, screen text) | "ON-SCREEN TEXT: none" + "no captions, no subtitles, no watermark; the only text is the real printed label on the product"; do not paste dialogue/voice-over into the prompt; add text in post |
| **Label warped or misspelled** | straight-on sharp real product photo (4-angle set); LABEL LOCK with the exact label text; move the camera closer instead of enlarging; still warped after 2 runs: composite the real label in post |
| **A second box (or second product) appears** | BOX RULE and ONE PRODUCT in TOP PRIORITY; state the box's condition per cut; no look-alike objects on the table (`references/unboxing.md`) |
| **Third hand**, extra fingers | HANDS lock; name each hand's job per cut; selfie = one working hand; objects rest on a table instead of floating; split multi-step work across cuts (`references/product-handling.md` §4) |
| Product unnaturally large | size against the hand + cm, never against other objects |
| Cap both on table and on bottle; spray/pump repeats | one state per cut; one action per cut; drop "again", "back and forth" |
| Cables/buttons sprout on a "wireless" device | write what is ABSENT as imagery in both the cut description and the final lock |
| Recording phone or mirror visible | "the filming phone is never visible; no mirrors, no reflections" |
| Music leaks in | keep the clip if the picture is good, filter in post; next time check the no-music sentence sits in both AUDIO and TOP PRIORITY |
| Invented testimonial / drug-like claim in the lines | delete the line (do not rewrite it stronger); keep only approved claims verbatim |

## Related skills

| Situation | Skill |
|---|---|
| No character sheet yet, or a "wearing the item" sheet for try-on | `character-sheet` |
| No product reference photos (4-angle set, garment sheet) | `product-photography` |
| A content plan and scripts for an AI character | `ai-creator-content-plan` |
| A video script for a real client's product | `short-video-script` |
| Multi-shot ad with fixed dialogue and timecodes | `timed-multi-shot-prompt` |
| One cinematic shot, or a silent product clip with no words | `single-shot-video-prompt` |
| Joining clips, step labels, subtitles, voice dubbing, lip-sync | `ai-film-post-production` |
| A multi-stage film (voice is made in its audio stage) | `ai-film-pipeline` |
| Naming and storing board, clean board and clip files | `film-folder-structure` |

## Do NOT use when

- A carefully built cinematic scene with cinematic lighting → `single-shot-video-prompt`.
- A multi-shot ad with fixed dialogue and ad-film timecodes → `timed-multi-shot-prompt`.
- Still product photos, banners, ad image sets → `product-photography`.
- You only need the spoken script, not the prompt → `short-video-script` (real-client product) or `ai-creator-content-plan` (AI character).
- Screen recordings of websites or apps (the "website" format of some source workflows) are not covered here; tell the user.

## Self-check before delivering

- Audio has specific in-scene sounds plus "No background music, no musical score, no melody, no singing..."; b-roll says "NO dialogue anywhere — ambient SFX only"; no Music line anywhere.
- Voice matches the format: A and B have an approved voice file, verbatim dialogue, lip-sync lock, a single language; C–H have no voice and no pasted dialogue. Fits the duration or was split.
- RELIGHT (key + bounce + contact shadow) and ACTING TASK present; the camera is "alive", never "tripod".
- REFERENCE ROLES are assigned in words, no `@image1`/`@Image N`, max 3 images; ON-SCREEN TEXT: none; no real brands except the user's/client's own product.
- With a product: real photos, LABEL LOCK with the exact label text, size against hand + cm, HANDS naming each hand, one product, one action per cut; person is 21+; no invented testimonials; cosmetics make no drug-like promises.
- The 4-part presentation with a tool-sourced price and a go-ahead was shown; one version per run; "failure N/2" noted.

## Examples

**Good 1.** User: "Write a prompt for an elderly character sitting and talking to camera about money, phone-filmed." Correct result: format A, speech inside the clip; `the character sheet — identity reference ONLY, NEVER its lighting`; `the voice file — this audio file is the ONLY spoken content; use it exactly as recorded`; verbatim dialogue; RELIGHT (window key light, warm bounce, contact shadow); propped camera with settle-wobble; `Audio: room tone, tea cup clink. No background music, no musical score, no melody, no singing...`. Present the 4 parts, ask Run / Not yet.

**Good 2.** User: "Give me a silent b-roll shot so I can put text over it." Correct result: format C, 10 seconds, loopable, `TEXT-SAFE FRAME` (top third calm), `NO dialogue anywhere — ambient SFX only`, 3–5 specific sounds, `ON-SCREEN TEXT: none`.

**Good 3.** User: "Make an unboxing video of a face cream jar, a virtual influencer opens the package, 15 seconds" (jar photos attached). Correct result: format E. Ask: is there a photo of the real box; is there an approved claims list. Present the 4-panel plan (SEALED → REVEALED → ADMIRING THE PRODUCT → SATISFIED), then step by step: board → clean-up → clip prompt with BOX RULE, ONE PRODUCT, HANDS, LABEL LOCK with the exact label text, a jar "about 7 cm wide, sits on her palm", lid unscrewed before scooping. The script contains no "I used it for two weeks and my skin is smooth". One go-ahead per step.

**Bad 1.** The prompt says "@image1 is the girl, @image2 the room", "fixed tripod, flat studio light", adds "soft ambient music", generates 3 versions at once, and has the character say "I've used this for three months and my acne is gone". Why it is wrong: numbered image tags instead of roles; tripod kills the real-footage feel and the missing RELIGHT makes a sticker; music and multiple versions break the house rules; invented testimonial and drug-like claim.

## Credits

- The talking/interview/b-roll/continuation formats (A–D) are adapted from a community skill, `ugc-influencer-video`, of unknown authorship (the original was written in Russian), then rewritten and extended.
- Formats E–H (unboxing, try-on, tutorial, voice-over product), multi-panel boards, hook and story-structure ideas were learned from Higgsfield's public `/ugc-video` workflow, the `higgsfield-ugc` skill, and an article titled "4 AI Video Ad Skills" (authors/licences not recorded here). Their wording was rewritten; no source code or data files are included. Check each source's own terms if you plan to redistribute.
