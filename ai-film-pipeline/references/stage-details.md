# Stage details, working rules and technical appendix

Reference file for `ai-film-pipeline`. The six founding principles and the stage-selection table are in `SKILL.md`. This file is generic: nothing in it belongs to one film. For each stage: what it is for, what to do, what the user gets, the approval gate, and why the stage exists. "The user" approves; "you" are the AI doing the work.

---

## C. THE NINE STAGES

### Stage 0. Film brief

**Purpose:** everyone (and every future working session) understands the film the same way before anything is made.

- End goal: what the film is for, who watches it, where it is published.
- Format: aspect ratio, resolution, duration, dialogue and subtitle language.
- Tone: three reference films or images plus one sentence describing the feeling.
- Tools: which tool does which job (character images, scene images, image edits, video, voice) and the real price of each.
- Models: choose one image model and one video model, record the reason and the real price (no separate testing; just work in script scene order). Criteria: holds character faces between images; performs the motion in the prompt; produces sound effects and ambience but does not add music or voice by itself; price per image and per clip; maximum clip length; supported aspect ratios; accepts first frame, last frame and reference images. The user approves the models with the brief.
- Budget: a cap for the whole film and for each episode.
- Working mode, ask the user to pick one: (a) lock the shot table first (Stages 3-5 as normal); (b) decide each shot after seeing the real picture: lock only the script down to scene level, narration, character cards and the continuity table; later shots are soft suggestions; new linking shots are named by the user, you propose them in one sentence and do not write a whole table. Films of 3 minutes or more default to (a); short films default to (b). Reason: users change their mind when they see real images, so a pre-locked table gets rewritten.
- Who does what: who approves, who edits, in what software.
- Unified vocabulary table: every character, costume and prop has exactly one name.
- Film-specific rules.

**User receives:** a 1-2 page film brief (template: `film-brief-template.md`).
**Gate:** the user reads and agrees.
**Why:** images made before the format was fixed had to be redone; an ambiguous name (for example "the red scarf") was read as a different object.

### Stage 1. Lock the script

**Purpose:** every content change happens on paper, while it is free.

- Work from small to large: a one-line summary, then an outline by part, then the full script with dialogue.
- Write a full beginning, middle and end, including transitions and the closing scene.
- Divide by the film levels fixed in Stage 0: multi-episode by episode, sequence, scene; single episode by scene (add sequences if used); number them `SQ01`, `SC01`... Each scene records: place, time of day, who is present, what happens, dialogue. Do NOT write shots (shot size, angle, camera move, how many clips); shots change constantly during video work and are decided in Stage 3.
- Write only what a camera can see. Not "he is angry inside", but "he narrows his eyes and slowly strokes his beard".
- Mark three kinds of speech: spoken aloud, thought in the head, off-screen narration. If not separated the AI will have characters mouth their inner thoughts.
- The first three seconds need conflict or curiosity; each episode ends on a cliffhanger.
- Produce 3 companion tables: what is planted where and paid off where; timeline and character ages; the emotional beat of each part (laugh, fear, cry).
- Review for gaps and illogical spots and give the user a Keep / Drop / Fix table, one choice per item.
- When presenting several ideas or options, each option tells the whole story (beginning, middle, end) in plain words with its emotion; the opening line and technical frame come after. Never present a table of only titles, hooks and frames: the user must understand what the video is about to choose.
- Check risks outside the script: copyright, and scenes AI tools often refuse (violence, children, famous people).

**User receives:** a locked script, 3 companion tables, a list of characters, environments and props to make.
**Gate:** the user approves the script. No images before this. Later edits are still allowed, but on paper first.
**Why:** an episode ending written during video generation made the number of required images balloon.

### Stage 2. Characters, environments, props (voices only described in words)

**Purpose:** every later image anchors to one standard set; characters do not change face, clothes or voice.

- The models fixed in the brief are used for the whole film. Change model mid-film only when one task fails twice (two-failure rule), and tell the user first because changing models easily shifts the visual style. Edit an image with the same model that made it (see Stage 4).
- Each character: the user approves the written description first, then you create the character card.
- Voice: no voice is generated at this stage. Each speaking character gets one sentence describing the voice (age, timbre, pace, accent) for approval; real voices are generated in Stage 7.
- Main environments get a reference image with NO people. Make the environment EMPTY: no people, no stray objects; leave the places where characters will walk or work (walkway, tabletop, floor centre) clear from edge to edge, because every object left there is one more thing the video has to keep still or avoid. Shoot from the exact angle and light of the first shot that uses the environment, so this image is the base reference for the whole scene (one image does one job: the scene's volume). Background people and objects needed for action are written in the video prompt as behaviour, not painted into the image. Objects that must be seen whole on a white background (products, props) are made separately (see `product-photography`).
- An environment with its own geometry that is shot from more than one angle needs multi-angle images, or an approved rough 3D model (Appendix section 10), before any shot from a new angle. With a one-sided image the AI will invent the geometry.
- A dialogue scene gets three environment images: seen from person A's side, seen back from person B's side, and a wide establishing view showing who stands where.
- Important props get their own image on white and a real size ("the teacup is 8 cm wide, fits one hand") so objects do not grow and shrink.
- Continuity table: who wears what, where each object is, time of day, sun direction and weather per scene.

**User receives:** the character cards, voice descriptions, environment images, continuity table.
**Gate:** enough reference for the part about to be made (no need to make everything at once).
**Why:** cards were redone many times when the written-approval step was skipped; one character's voice drifted between scenes.

### Stage 3. Detailed shot table

**Purpose:** know before spending anything how many clips there will be, what each contains and what it costs.

- This is where shots are born: split each script scene into shots, one row each, numbered within the scene (`SH01`, `SH02`...). Shots can change during video work (add, remove, split, merge) while the script stays untouched.
- Each row is one shot = one clip: code `E01-SQ02-SC03-SH04`, duration, shot size and angle, action, dialogue (recorded only to make the voice in Stage 7), sound effects (clips carry their own effects and ambience), which image is used and in what role (first frame, first and last frame, or reference), estimated price.
- One-clip rule: one main action, one camera move, at most one line of dialogue.
- A clip longer than 8 seconds, or one of the "hold still, then move" type, is split into two linked clips. For a film made with this pipeline the 4-10 second rule wins over the "15 seconds, 3 shots per prompt" rule of `video-shotlist`. The user decides the final duration (a continuous 10-second one-take can work immediately); you state the price per second and remind about the 8-second rule once.
- Cutting rules: cut on speaker change; cut on emotion change; split a big action into three beats (prepare, do, result); never put three shots of the same shot size in a row.
- When emotion or camera position changes between two shots, ask the user one question: "do we need a 3-4 second bridge shot (the character pauses, looks, changes expression)?" with a suggested angle, because a straight cut tends to feel abrupt. Add two columns to the table: the direction the character exits or enters the frame (left or right relative to camera) and which side off-screen objects sit on, so prompts do not force the character to turn back.
- "Decide each shot" mode (Stage 0): the table holds only the shots decided so far, later shots are soft suggestions, and the gate is approving each shot right before its image and clip are made.
- Hard shots get a fallback recorded in the table (a "fallback" column). Hard shots are the ones that tend to fail: tools or hands entering the frame and acting on an object (pouring, cutting, squeezing, opening a lid), many small objects moving at once, or props with buttons. The fallback is a passive replacement shot: a close-up of the object or the face, same duration, same shot code, an angle near the original, nothing entering the frame. Write only one sentence describing it; do not make images or clips in advance; use it only when the main shot has failed (two-failure rule) and it still goes through R1 (price, wait for go). A fallback does not change the shot count.
- Keep dialogue within reach: a 5-second clip should carry one or two short lines. Because voice is created later, a speaking clip must be long enough for the line (estimate by word count and read it aloud silently), with the face clearly visible and the mouth unobstructed so lip-sync works in Stage 7.
- Plan reaction shots: each main character gets a few 3-5 second clips with no dialogue, only facial expression, for use in the edit.
- Mark linking shots and insert shots (scenery, details).
- Codes are fixed from here on and include every film level in use: the image and clip of the same shot share the root code; first frames, last frames and inserted shots are named per `film-folder-structure`.

**User receives:** the episode's shot table, total clip count, total estimated cost.
**Gate:** the user approves the table and the total.
**Why:** clips carrying many jobs were redone repeatedly and still discarded; image and clip counts drifted because numbers kept changing.

### Stage 4. Key images

**Purpose:** a key image is an approved image used to make a clip. Right image, easier right clip.

- A key image has two roles. Role one: first frame (or first and last frame) of the clip. Role two: reference image, which the AI looks at to build action and composition, used when the clip has moved to another scene and need not start exactly from that image. The shot table records which role each image has.
- A still-image prompt describes a single standing moment: environment, composition, shot size, angle, light, characters and props. No camera motion, no timecodes, no sustained action, no audio blocks; those belong to Stage 6. Writing method: Appendix section 6.
- A first-frame image must be the moment just BEFORE the action begins, not mid-action, and must not contain anything that will move during the clip (flying objects, shooting stars: let the clip make them). Reference images are not bound by this.
- When the camera angle changes, check two things before writing the prompt:
  - The light source in the scene stays the same, but recompute which side of the new frame the sun and shadows fall on.
  - For two shots with continuous action, the next shot's first frame matches the pose, expression and position at the end of the previous shot. In Stage 4 compare with the approved key image or the written end state of the previous shot; in Stage 6, once a clip exists, compare against its real last frame before running the next shot.
- Continuous linked shots: the default method is to cut the last frame of the previous approved clip (with ffmpeg, zero credits) and use it as the next shot's first frame, named per `film-folder-structure`; do not generate a new image. The cut image must match the film's aspect ratio and be approved before asking to run.
- Environment images are made EMPTY as described in Stage 2: after generation, check for any people, shadows of people or stray objects in the middle of the frame or on the walkway; if present, discard. Do not leave them to be fixed in video. A base image for a scene with a fallback shot can be shared.
- Before an environment prompt, check 4 lines: (1) camera height and the object's height above ground, are there cast shadows; (2) where the clouds are relative to the cliff or peak; (3) sun and shadow of each object along the camera axis; (4) which objects the film has removed (clouds, moon, buildings). A logically wrong scene makes the user discard the whole image.
- Using a 3D model as a composition image: follow the four rules in Appendix section 10.
- Work scene by scene; after finishing a scene, lay its images side by side to check consistency (costume, props, colour, background) against the continuity table before showing the user.
- Edit an image with the same tool and model that made it. When an image is wrong in composition, angle, light or character scale from the second failure on: generate anew from the source image with a shortened prompt instead of editing on top of the draft (stacking edits makes the model change the angle on its own and errors accumulate). Use the edit command only to remove or change ONE small detail, stating "No other changes".
- Small details that must be exact in count, position or size (counting stars, shrinking a flock, deleting an object, zooming close to a face): if the AI draws it wrong twice, switch to compositing, cropping or scaling on your own machine (ffmpeg or an image editor, zero credits); the user approves the composite before it becomes a frame. Limit: never use manual colour grading to turn day into night; for a different time of day let the AI paint real light (manual grading is only for mild colour matching).
- Two-failure rule: a key image that fails twice stops; do not rewrite the text and run a third time. Label each round "failure N/2". Find the cause, and at failure 2 present 2-3 different approaches with prices: generate anew from the source image instead of editing on top; change or drop a reference image; composite, crop or scale locally (zero credits); change how the composition is built (for example a rough 3D block-out); change model; change angle or split the shot; accept a near-pass. The user may order a third try: record it in the film log. The shot table records the number of attempts for each image.
- A last-frame image is made only when the shot table says the clip uses first and last frames. If the last frame contains a moving object, the object stops exactly there: a clip where an object must fly out of frame ends on an already-empty frame, or has no last frame. Make the last frame by editing the approved first frame (same model), same background, same face size; overlay the two images to check for drift before asking to run.
- "Decide each shot" mode (Stage 0): make each shot's images right before its clip; Stage 5 merges into reviewing shot by shot.

**User receives:** the approved key images, named by the shot-table codes.
**Gate:** the user approves each image.
**Why:** images that did not match each other only showed up at clip time; an image captured mid-action cannot be a first frame.

### Stage 5. Still-image animatic

**Purpose:** see the film's pacing while it is nearly free.

- Lay out all key images in order, each with its duration and dialogue line, as a page or a still-image video.
- The user looks for: missing linking shots, dragging spots, colour jumps, confusing parts.
- Fix the shot table and key images from what is seen.

**User receives:** the final clip list.
**Gate:** the user locks the clip list.
**Why:** without this stage, missing bridging shots and slow parts only showed up after video money was spent.

### Stage 6. Video, one clip at a time

**Purpose:** the most expensive stage, so go slowly and surely.

- Send the "here is what I understood" message (all four parts of R1) containing only what is in the clip, with the price, and wait for the go-ahead. One go-ahead covers exactly one clip. If the shot needs exact facial expression, character size or object scale, the first-frame or reference image must be approved first (principle 1 in SKILL.md).
- Do not preset a method. For each clip choose one of three depending on need: (1) one image as the first frame, ending described in words; (2) first and last frame, when the clip must end on exactly one picture; (3) a reference image, when the clip has moved to another scene and the AI only needs to look at it to build action and composition. The chosen method is written in the "here is what I understood" message for approval.
- To make a clip OPEN exactly on an image (method 1): supply a single image in the first-frame role (Frame / start image), with no character card or reference image attached (mixing the two modes downgrades the first frame to a loose reference); in the prompt name the character briefly and lock the details to keep in words. If the first frame does not show the character's face, add a last-frame image that does (same background). To keep a face without needing to open on an exact image, use the reference role with the card. This behaviour was observed on Seedance 2.0 through third-party apps; recheck whenever the tool changes.
- Long clip: run a 5-second test first; run the full length only after it is satisfactory.
- Multi-character scene: test each person alone first; once faces are right, combine them in one clip.
- Each scene locks one lighting set-up (light source position, warm or cool, time of day) and keeps it identical in every prompt of the scene; only which side of the frame the sun and shadow fall on is recomputed per shot angle.
- A shot continuous with the previous one: compare the first frame with the real last frame of the previous clip before running.
- Every clip made here still carries full sound effects and ambience (footsteps, wind, objects) but NO spoken voice and NO background music: the prompt says "environmental sound effects only, no background music, no spoken voice" (write "no background music", not just "no music"), placed in the prompt's AUDIO block (full wording in `single-shot-video-prompt`). Some models (for example Kling Omni) cannot switch music off: tell the user beforehand that music may leak in. If a clip's picture passes but music leaked in: keep it and filter it in post (`ai-film-post-production`); do not re-run. When a film follows this pipeline, the no-voice rule wins over the dialogue rules of the video prompt skills. Voice and music are made in Stage 7.
- A character who is speaking: the prompt describes the mouth moving naturally as if talking, face toward the camera or turned slightly, mouth not covered by hand, hair or object; do not write the content of the line into the prompt.
- The prompt describes action with timestamps and numbers; the camera is static by default; left and right are from the camera's point of view.
- Self-check using a frame table and report honestly what is right and what is off.
- The user watches (you cannot see small motions). The user hears the clip's effects, but there is no voice or music to hear at this stage.
- A clip with a flaw is handled from cheap to expensive: a flaw at the head or tail is cut in post; a flaw in the middle: capture the frame just before the flaw, fix that image, and regenerate only the part after; regenerating the whole clip is the last resort.
- Two-failure rule: a clip that fails twice stops; do not rewrite the text and run a third time. Label each round "failure N/2"; at 2 present 2-3 approaches with prices, chosen from: fix the key image (generate anew from the source instead of stacking edits); change or drop a reference image; split the clip in two or change angle; switch to the fallback shot recorded in the shot table (Stage 3) if this is a hard shot; change model; accept the near-pass and fix in post. The user may order a third try (it happens): record it in the film log; do not treat it as permission to try on your own.
- A clip the user praised but wants to try variations of: keep that version as a backup before making a new one.
- The user says "like shot X", "like version 1", "exactly like... but...": open the approved prompt of that shot (read the text, do not substitute from looking at the picture), copy it verbatim, change only the point the user named, and show a change table "change: A to B" (details in `single-shot-video-prompt`, Process section).
- After approval: save under the exact name, record it immediately in the shot table, and move every draft of that exact shot to the trash (local machine, cloud drive trash, removed from the generation tool's project; some tools only remove from the project while the original stays in history) without asking again. Everything else (approved files, the drafts folder when the film is finished) is still asked first.
- Leave for post-production, do not fix with prompts: volume, trimming head and tail, flipping, adding or replacing sound effects missing from a clip, joining two clips to stretch a moment.

**User receives:** approved clips, a shot table with complete status.
**Gate:** the user approves each clip.
**Why:** a very large share of earlier spend went on discarded versions, mostly because ideas were added unasked, clips carried too much, or prompts were used to fix what prompts cannot fix.

### Stage 7. Audio and post-production

**Purpose:** generate voice and music (effects already exist in the clips; only add to them) in one pass after picture and video are finished, then assemble the complete film. Done last because voice and music must fit the length and rhythm of the final clips; made earlier, any clip change means redoing the sound.

Tools and methods for this stage (joining shots, trimming dead parts, separating music, effects, music, a real editing project edited back and forth with the user, export): `ai-film-post-production`.

**7a. Audio (before editing, in this order):**
- Lock the final clip list (after Stage 6) and the dialogue table: which line, whose, in which clip. Quote the audio price for the whole batch and wait for the go (rule R1). Before asking to run a batch: list approved items that already have files, generate only what is missing, and write "already have N, generating M, price", so nothing approved is paid for twice.
- Voice: generate each character's voice from the description approved in Stage 2. For each character the user hears one test line and chooses; the chosen description and voice stay identical for the entire film. If the user rejects a voice, ask "what voice do you want?" (age, timbre, pace) before looking for samples; never send a sample you picked yourself.
- Lip-sync: join the voice to speaking clips with a lip-sync tool; test one clip first, then batch. If lip-sync fails twice change approach (two-failure rule): use an image with a clearer face angle, change tool, or cover the mismatch with a reaction shot.
- Off-screen narration: generate a separate narration voice and lay it under the picture. Very short lines needing energy (3 words or fewer): add a "primer" word (the character's name, a repetition: "Name, look down!"), an exclamation mark, no ellipses or broken-up phrasing; speeding the audio up in software is not enough. Generate at most 2 versions then give the user a different direction to choose (change text, change voice); never run a third time with the same method.
- Sound effects: keep the effects and ambience already in the clips; add or replace only where a clip is missing or wrong, following the shot table's effects column.
- Music: choose or generate music last (clips contain no music), after the film has its real rhythm; music in and out follow the edit list.

**7b. Post-production:**
- Prepare an edit list: which clip is kept from which second to which second, where reaction shots go, where voice, effects and music enter and leave; plus the subtitle file and narration text.
- Long dialogue scene: keep the speaker's audio and lay the listener's picture (reaction shot) over it for 1-2 seconds. This relieves stiffness and hides any lip mismatch.
- Three sound layers: dialogue loudest, effects medium, music quietest and ducked while anyone speaks.
- Volume differences between clips are balanced once in the editing software, not fixed with prompts.
- The user edits (in the editing software of their choice) or approves your assembly.
- Watch a rough cut; if a shot is missing, go back to Stage 3 and add exactly that shot.
- For multi-episode films: fully finish episode one's edit before starting episode two, so every missing thing surfaces.

**User receives:** approved voices and music, the complete film and per-platform cuts.
**Gate:** the user approves voices (and lip-sync) before editing, then approves the final cut.
**Why:** a rough cut was never assembled on earlier films, so nobody knew what was missing. Audio comes last so voice and music never have to be redone each time a clip changes.

### Stage 8. Retrospective and pipeline update

**Purpose:** the next film is faster and cheaper than this one.

- Record total spend, the part used and the part discarded.
- Gather lessons with `film-lessons-learned`: reread the film's sessions, find every time the user corrected, criticised or asked for a redo and every time credits were spent regenerating, and present a proposed rule table. Short films: the 3 biggest lessons only.
- A lesson that holds for this film only goes into the film brief.
- A lesson usable for other films goes into the relevant video skill (prompt, this pipeline, post-production, folder structure); the user approves before anything is written.

**User receives:** a one-page retrospective; an updated pipeline.
**Gate:** the user reads and agrees to the updates.
**Why:** this pipeline is itself the result of retrospectives of earlier films.

---

## D. WORKING RULES BETWEEN USER AND AI (apply at every stage)

- **R1. Generate only on go.** Never generate an image, video or voice before the user explicitly says go (or clicks a confirm button). One go covers one item, one version at a time; never generate two versions "so there is a choice". Before EVERY generation, on every platform, including small edits, cheap runs, an unchanged prompt, or a user message like "just redo it": one message with four parts: (1) "I understand..." in one or two sentences; (2) the full prompt in a code block (paste it again even if unchanged); (3) model, duration or aspect ratio, price, and an "input images: which image, what is taken from it" line; (4) a Go / Not yet question. Run exactly what was presented; do not change model, duration or images after the user confirms. If an equivalent cheaper model exists, state the price comparison. Phrases often misread as permission: "make the card" (it means write the description for approval), "redo it", "fix one detail", "no need to wait".
- **R2. A question gets an answer.** "Can we...?", "why...?", "I'm asking" are questions: answer, do not act. When the user merely describes an idea (without saying "do it"), restate "I understand..." and ask for confirmation. A 3D project, image or file the user is viewing or editing: do not modify or overwrite until the user clearly says "edit".
- **R3. No unrequested ideas.** If you think something should be added or changed, propose it in words and add it only after the user agrees. For plan details the user has not stated (count, direction, new objects, shot names and numbers, flip or crop, extra files): ask one question with the answer you lean toward; do not choose yourself. Every detail in a prompt must trace to an approved plan or a reference image; if it does not, remove it.
- **R4. Dropped means dropped.** Do not mention, or put into a prompt, anything the user dropped, not even as "don't include...".
- **R5. Honest reporting.** State what is right and what is off, with timestamps. Say plainly what was not checked. Motion can only be checked from a clip; you cannot hear audio. When only still images were reviewed, use: "Viewed N still frames: X correct, Y off. Motion and audio not checked: please watch or listen." Never promise "fix it in post" without naming the concrete tool (measuring sound, separating stems) and the price.
- **R6. Ask first for anything hard to undo.** Deleting, overwriting, mass renaming, overwriting a file in use: say so beforehand and wait for agreement. Discard to a trash folder, not permanent deletion. The one standing exception: drafts of the exact shot just approved go to trash automatically (Stage 6).
- **R7. The user decides numbering and naming.** Ask before assigning a number to anything new.
- **R8. Re-read the brief at the start of every session and before every shot.** At the start of each session, after each conversation summary, and before each shot proposal, prompt, or narration line that contains a number or connects to another line: open the film brief, shot table and approved-decision log, check every detail (are there clouds, which direction, how many, how the character ended the previous shot) and note the source beside it. For narration: reread the entire sequence after dropping or changing one line.
- **R9. Tool errors or blocks: try a workaround before saying "can't".** Order: (1) reread the film's tool notes and the skills; (2) try a workaround that has worked before (for example, if one platform refuses an image, upload it through another); (3) ask another session that has done it; (4) if still stuck, report the exact error with 2 proposed ways forward.

## E. FILE SET FOR A NEW FILM

| File | Used for |
|---|---|
| `film-brief.md` | Stage 0. One file, read first. |
| `script.md` | Stage 1. The locked script and its 3 companion tables. |
| `continuity-table.md` | Stage 2. Who wears what, where objects are, time of day, sun direction. |
| `shot-table-ep-N.md` | Stage 3. Also the status table: add columns for approved image, approved clip, path, cost. |
| `cost-log.md` | Balance at the start and end of each session; spending caps; warn at 80%; for each approved shot three numbers: spent, kept, discarded (section 7). |
| `retrospective-ep-N.md` | Stage 8. |
| Folders | Folder layout and file names: follow `film-folder-structure` (single source). |

---

# APPENDIX: TECHNICAL DETAIL

Where this differs from sections A-E above, follow the sections above.

## 2. Folder structure
- Follow `film-folder-structure`: create it in Stage 0, before any file is made.
- Record the IDs of key folders on any cloud tool in the film brief.

## 3. Naming convention
- Follow `film-folder-structure` (single source; do not copy naming rules here so they cannot drift).

## 4. Character cards (detail for Stage 2)
- Standard 3-panel card layout on a **plain single-colour grey background, no environment**: panel 1 full body standing, facing camera; panel 2 90-degree profile portrait cut at mid-body (look direction and back direction fixed for the whole film); panel 3 front portrait cut at mid-body.
- **Each character has 2-3 identifying anchors** (a scar, a mole, an accessory...). Reused in prompts they must **match the approved card exactly**; never invent new anchors.
- Write card prompts with `character-sheet`, not from memory.
- Use the original card as the reference image to keep the face; add "take only the face and costume from the reference image".
- Costume or state change (sick version, disguised version): state "keep face and hair identical, change only the costume".
- Make **one card at a time**, approve, then the next. Test the hardest case early (a group of several people, height differences).
- If a model refuses, **change model**; do not force the prompt. Avoid sensitive words that trigger refusals (weapons, violence).
- Image models often ignore left and right on a character (horns, spots, a prop on one side). If a card fails more than twice on left/right while the rest passes: choose the near-pass and edit the written description to match the image (the card becomes the standard); do not run a third time. Never flip a character image horizontally (flipping swaps the side of identifying marks).

## 5. B-roll: side scenes without the main character (detail for Stages 3 and 4)
- Purpose: let the audience breathe, hide cuts in the edit, give narration something to play over, add atmosphere or plant a detail.
- **Each b-roll image must clearly DIFFER from existing key images** (angle, composition or content). Before creating, compare against the nearest approved images; drop duplicates.
- Process for each image: (1) list the "here is what I understood" requirements: angle, composition, content, light, what each reference image is used for; (2) the approver answers open questions; (3) the approver says go and only then generate; (4) check, then present with Approve / Redo buttons.
- When using a prop as a reference: list every part of the prop and include them all in the prompt.
- An image that edits a small area of an approved image: use exactly that image as the primary reference and **do not add other scene images** (the model copies that scene and loses the character); describe the object to change in words plus the prop image.
- For every reference image (not only small edits): each image does ONE job, written in an "Input images: name, take what (face / scene volume / lighting)" line; image models copy everything in a reference image. Characters: use the original character card, not a scene image containing the character, as the face reference. Scene or composition: one scene image. Do not feed the previous draft of this same image when you want to change composition, angle or light (the model copies the old one). At most 3 images. To change only daytime to night: one source image and a prompt that changes only the time of day.
- Examples of b-roll: environment shots (street, forest), close-ups of objects (props), shots that plant a detail, a shopfront seen head-on.

## 6. Writing still-image prompts (shared lessons)
- When a shot has a specific composition or angle, use the vocabulary of `single-shot-video-prompt`: shot size (detail close-up, face close-up, mid-shot, full body, wide), field of view in degrees, camera height, character placement by part of the frame (right third...), foreground-midground-background, left and right measured FROM THE CAMERA. Include every composition detail the approver gave; omit nothing.
- Write camera angle as degrees of tilt up or down plus camera height relative to the character ("camera at shoulder height, tilted up 45 degrees"), with field of view taken from the reference table in `single-shot-video-prompt`; never "low" or "strongly". A grand scene uses 84 degrees, not 47.
- Describe objects with **size and proportion in the frame** ("a single door about 90 cm, filling one third of the frame width"); otherwise the model draws them too big. Image models do not honour numeric scale: (a) from the first attempt write size as a comparison with a visible object plus a number ("the hole is one third as wide as the character's body, head to tail"); do not wait to be reminded; (b) to make an object look big, shrink everything around it and move the camera back; to make it small, crop or composite locally; (c) two misses means change method (two-failure rule).
- Groups of 5 or more objects or people: state the number of clusters and the count per cluster; "each facing a different direction, different heights, no rows, no formation"; the size of each in numbers relative to the frame; the state of each (standing, hovering, bending to eat). AI likes to put things in rows or grids and inflate them: after 2 failures render each one separately and composite onto an empty background.
- For each main verb and adjective in the prompt ask: "what is the most ordinary meaning of this word, and what other object or movement might the model draw?" and replace it with a description of what is visible (a real table of examples is at the end of the "writing rules" section of `single-shot-video-prompt`). Image prompts describe the character's drift points in full (see `character-sheet`); do not describe anything that will not appear in frame.
- State the **position and extent of the frame** (face in the centre, cropped from chest up; an object "on the second roof from the left").
- A planted detail (a cameo) must be **big enough, in the mid-ground, with its position stated**; too far away and it counts as absent.
- For strong emotion, name the emotion and what to avoid ("fierce predator, terrified prey, no blood, no injury, comic-style threat").
- For an exaggerated body part, give the ratio to the frame ("the mouth is as tall as the whole frame").
- Avoid secondary child characters (often refused); use adults.
- Make sure the environment has no extra or wrong details (for example, a room's door must be closed).
- Identifying anchors in the prompt must match the approved card.

## 7. Managing credits and jobs
- Record each platform's balance and reset date at the start of every session.
- Quote the price of the whole batch before running, ask permission, then run; count only items that do not yet have files (see Stage 7a).
- After each approved shot write three numbers into `cost-log.md`: credits spent, the part used, the part discarded, plus each platform's balance. When the user asks for a total, answer with those three numbers. Convert to money using the user's actual plan price (note the date because numbers change).
- Tool errors or blocks: try a workaround per R9 before saying "can't".
- Image jobs with references can take very long (tens of minutes); check only when the user says so or after saying clearly that you are waiting.
- Log job IDs so no job is lost.
- Delete to a trash folder (recoverable); never delete permanently without asking.

## 8. Per-film log template
Each entry: **Date - Work done - Tool/model - Decision - Lesson - Credits used - Remaining work.**
Whatever is reusable for other films is later lifted into the shared skills.

## 9. Reference material on camera angles and composition
- Online glossaries of cinematography terms (shot sizes, angles, camera movement, lighting) with sample prompts, and libraries of camera movements with a movement / speed / framing / end template, are useful for the video step.
- Rule distilled: "write the grid, not the feeling": state which intersection or third the character occupies, left or right; writing "balanced" makes the model centre everything. For over-the-shoulder shots: say who is near (blurred shoulder in the foreground), who is far (sharp), where the gaze goes, and keep to one side of the 180-degree line.

## 10. Using a 3D model as a composition image (Stages 2 and 4)
- a) Capture the model from exactly the angle of an approved image, put the two images side by side, and have the user approve before using it as a reference. This is free and done before spending credits.
- b) An image exported from 3D must show clear volumes (object colour different from the background), have cast shadows, match the film's aspect ratio, and contain no mesh lines, camera icons or text boxes.
- c) Only one person edits the 3D project at a time. When the user is editing, you only look and capture; do not save (saving over loses the user's edits).
- d) The text must not contradict the image: the prompt describes only what is visible in the reference image. To change a volume, edit the model and recapture; text that contradicts the image makes the AI blend both and produce a wrong picture.
