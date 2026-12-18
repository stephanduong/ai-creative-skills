---
name: ai-film-pipeline
description: "Nine-stage workflow for making an AI film or multi-episode series: film brief, locked script, characters and environments, shot table, locked key images, still-image animatic, silent video clips, voice/music/post-production, and a retrospective. Every stage ends at a user approval gate; cheap work (text, stills) happens before expensive work (video); voice and music are generated last. Maps each stage to the sibling skills to use. Use when the user says: make a new AI film, start a new episode, film pipeline, plan a short film, multi-episode series, wrap up the film. Do NOT use for: splitting one video into scenes (use video-shotlist), character cards (character-sheet), a prompt for one shot (single-shot-video-prompt), timed multi-scene ad prompts with dialogue (timed-multi-shot-prompt), selfie/UGC-style clips (ugc-video-prompt), or a vague idea that is not yet a film (idea-clarifier first)."
---

# AI Film Pipeline (nine stages)

A shared frame for every AI film: walk from Stage 0 to Stage 8, one approval gate per stage. Detail for each stage lives in `references/stage-details.md`; the brief template is `references/film-brief-template.md`. This skill holds nothing specific to one film: per-film facts live in that film's **film brief**.

Terms: "the user" is the person who approves; you are the AI doing the work.

## How to start

1. Ask: film or single clip? How long? One episode or several? Then pick stages from the size table below.
2. New film: create the folder tree with `film-folder-structure`, copy `references/film-brief-template.md` into the brief folder, and fill it in with the user (Stage 0). Existing film: read its brief and shot table first, then continue from the unfinished stage.
3. At each stage, open the matching section of `references/stage-details.md`, do the work, and present it at the gate. Do not start the next stage before the gate is passed.
4. When a stage needs prompts or character cards, open the matching sibling skill (map below).

## Six founding principles

1. **Cheap before expensive.** Text is nearly free, stills are cheap, video is by far the most expensive. Anything decidable in words is decided in words; anything visible in a still is checked as a still before it becomes a video. If a shot needs exact facial expression, character size or object scale, an approved first-frame or reference image comes before asking to run the clip. Never offer "just make the clip directly, it's faster". "Fix one detail" does not mean "go ahead with the next step". Exception: a first frame cut from the last frame of the previous clip (Stage 4).
2. **One approval gate per stage.** No spend on the next stage until the gate is passed. Fixes go back to the stage where the problem was born, not into the middle of video generation.
3. **One clip carries one job.** One main action, one camera move, at most one line of dialogue. The more you cram in, the more fails.
4. **Generate only on an explicit go-ahead.** Before every generation, state what you understood, what will come out, and what it costs (rule R1 in `references/stage-details.md`, section D). Never add ideas or change the model, duration or input images after the user said go.
5. **Two failures means change the method, not a third try.** Some things no prompt rewrite fixes. Label every round "failure N/2"; at 2, present 2-3 different approaches with prices (the lists are in Stages 4 and 6). The user may order a third try: record it in the film log; it does not mean you may try on your own.
6. **Paperwork travels with the work.** Everything approved is written immediately into one status table so the next session (or the next film) can resume cold.

**Audio rule:** voice and music are generated last, in Stage 7, when picture and video are finished. Every video clip in Stage 6 still carries sound effects and ambience, but no spoken voice and no music; lines of dialogue get voice and lip-sync afterwards. Stage 2 only *describes* voices in words.

**Four levels of a film:** Episode > sequence (a big run of events) > scene (one place, one time, one continuous action) > shot (one video clip, one camera take). The script (Stage 1) is written down to scene level only; it never contains shots, because shots keep changing while you make video. Shots first appear in the shot table (Stage 3). Folder layout and every file-naming rule (shot code, first frame `a`, last frame `b`, references, inserted shots, audio, exports) live in exactly one place: `film-folder-structure`. In this skill "scene" always means scene, and one clip is always a shot.

The nine working rules between user and AI (R1-R9: generate only on go, a question gets an answer not an action, no unrequested ideas, dropped means dropped, honest reporting, ask before anything hard to undo, the user decides numbering, re-read the brief at the start of every session and before every shot, try workarounds before saying "can't") are in `references/stage-details.md`, section D, and apply at every stage.

## Which stages for which film

| Film type | Stages to do | Stages to skip or shorten |
|---|---|---|
| Single clip, or a 15-30 second ad | 0 (half a page), 3, 4, 6, 7 | 1 (replace with 3-5 lines of idea), 2 (only if a character recurs), 5, 8 |
| Short film, 1-3 minutes | 0 to 7 in full | 8 shortened to 3 lessons |
| Multi-episode series | 0 to 8. Stages 0, 1, 2 once for the whole series; stages 3-8 repeat per episode | none |

**Working mode (the user picks at Stage 0; record it in the brief):** (a) lock the shot table first (Stages 3-5 as normal); (b) decide each shot after seeing the real picture of the previous one. Films of 3 minutes or more default to (a); short films default to (b). The reason: users often change their mind when they see real images, and a fully locked table then has to be rewritten.

## Map: which stage uses which skill

| Stage | Job | Skill to use alongside |
|---|---|---|
| 0. Film brief | Fix goal, format, tone, tools, image and video models (with reasons), budget | `references/film-brief-template.md`; create folders with `film-folder-structure`; vague idea: `idea-clarifier` |
| 1. Lock the script | Full beginning-middle-end script plus 3 tables | `idea-clarifier` (to sharpen the idea); real-person-style spokesperson video: `short-video-script` |
| 2. Characters, environments, props | Character cards, environment images, continuity table, voice descriptions in words only | `character-sheet` |
| 3. Shot table | One row per clip, clip count, estimated cost; hard shots get a fallback | `video-shotlist` (for a film, follow Stage 3 rules: one action per clip, 4-10 seconds; not the "15 seconds, 3 shots per prompt" rule) |
| 4. Key images | Approved images used as first frame or reference | Write still-image prompts per Appendix section 6 of `references/stage-details.md`; borrow shot-size, angle and in-frame-position vocabulary from `single-shot-video-prompt`, not its video prompt format |
| 5. Still-image animatic | Check pacing while it is cheap | none; build a viewing page or slideshow |
| 6. Video, clip by clip | The expensive stage, one go-ahead per clip; clips have sound effects, no voice, no music | `single-shot-video-prompt`; timed multi-scene ads with dialogue: `timed-multi-shot-prompt`; selfie/UGC style: `ugc-video-prompt` |
| 7. Audio and post | Voices, lip-sync, music, missing sound effects; then edit list, three sound layers, final cut | `ai-film-post-production` |
| 8. Retrospective | Total spend, lessons from the sessions, update the video skills | `film-lessons-learned` (user approves each rule before it is written) |

## Do not use when

- Only splitting one video into scenes: `video-shotlist`.
- Only a character card: `character-sheet`.
- Only a prompt for one shot, a timed multi-scene prompt with dialogue, or a UGC clip: `single-shot-video-prompt`, `timed-multi-shot-prompt`, `ugc-video-prompt`.
- Only editing, joining clips, adding sound: `ai-film-post-production`.
- Only creating folders or naming files: `film-folder-structure`.
- The idea is still vague: `idea-clarifier` first, then come back.

## Self-check before delivering

- You stated which stage you are in, which stages are skipped (per the size table), and waited for approval before moving on.
- Image and video models are fixed in the brief (Stage 0) and approved; follow script scene order; do not change model mid-film without telling the user.
- Before every image or video generation: you presented the "here is what I understood" message with the price and waited for an explicit go; nothing exceeds the brief's budget.
- That message has four parts: "I understand...", the full prompt in a code block (repeat it even if unchanged), model + price + an "input images" line, and a go / not-yet question.
- Does this shot have an approved first-frame image (unless it is cut from the previous clip)? Is the failure count N/2 recorded?
- When only still images were reviewed, the report says "motion and audio not checked". Every detail in a prompt traces back to the approved plan.
- Every time you wrote or edited a prompt (even a small edit) you reopened the relevant prompt skill and said at the end which skill you used.
- Image prompts (Stages 2, 4) contain no camera motion, timecodes or audio blocks. Each input image has one role. Sizes are given as comparisons plus numbers. Camera angle is given as degrees up/down plus camera height.
- Stage 6 clips have sound effects but no voice or music; voice and music are only made in Stage 7, after the clip list is final.
- Whatever the user just approved is already written into the status table.
- Nothing film-specific has leaked into this skill; general lessons are proposed as skill edits and applied only if the user agrees.
- Suggested rigor level: deep, because the work costs money and is hard to undo.

## Examples

**Good 1.** User: "I want to make a 2-minute short with a recurring character."
Correct: say "1-3 minute films go through Stages 0-7", open the brief template, ask for the missing items (goal, format, tone, budget, who edits), and generate no image until the user approves the brief.

**Good 2.** User: "Open episode 2 of the series we're making."
Correct: read the brief and status table first, report what is unfinished in episode 1, remind that Stages 0-2 were done once for the whole series so episode 2 starts at Stage 3, then present the shot table with a total cost for approval.

**Bad 1.** User: "Make a 15-second ad for this product."
Wrong: forcing nine stages, a retrospective and a continuity table. A single clip or 15-30 second ad needs a shortened Stage 0 plus 3, 4, 6, 7. If only the prompt is needed, go straight to `timed-multi-shot-prompt`.
