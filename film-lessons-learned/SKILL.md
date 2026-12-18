---
name: film-lessons-learned
description: "Harvest lessons from finished AI film or video work: read the session logs of one film, find every time the user corrected, criticised, asked for a redo, chose one version over another, or paid credits to regenerate, turn each into a rule with a reason, route each rule to the video skill that will read it next time (prompting, pipeline, post-production, folders, film brief), present one table, and write only the lines the user approves. This is Stage 8 of ai-film-pipeline. Use when the user says: learn from this film, collect film lessons, retrospective, wrap-up, do not repeat old mistakes, record how I make films, the film is finished. Do NOT use for design-taste lessons about web UI, when you are mid-film and only need to fix one prompt (use single-shot-video-prompt), or when you need the whole film workflow (ai-film-pipeline)."
---

# Film Lessons Learned

Every time the user has to correct you, that is something you did not know about how they make films. If it is not recorded, the next film repeats the same mistake, and with video a repeated mistake costs real credits. This skill finds those corrections in the session logs, turns each into a rule with a reason, and writes it where the next session will read it.

The skill does one thing: **propose and record rules**. It does not edit the film, generate images or clips, or spend credits.

## Hard rules

1. **Only the user's taste.** Every rule must trace to something the user said, a correction they made, or a choice they confirmed. Do not add a rule because it "sounds sensible": that is your taste, the very thing the user had to correct.
2. **No invented reasons.** If the user gave no reason, write the reason you guess, mark it *(my guess)*, and ask before recording. A wrong reason is more dangerous than none, because a later session will extend it.
3. **Propose, then stop.** Present the whole table and write only the lines the user approves. One wrong rule repeats in every later film.
4. **Write for a session that was never here.** No "like yesterday" or "the bird scene from earlier". Name the kind of scene, kind of error, tool, model, numbers.
5. **Film-specific facts stay out of shared skills.** Anything true only for this film (character names, fur colour, narrator voice chosen) goes in the film brief, not in a skill.
6. **No credits, no edits to film files.** Read logs and write rules only.

## Steps

### Step 1. Find the film's sessions

- Ask the user for the film's name if unclear. The film folder tells you where the logs live: your assistant keeps a transcript per session (for Claude Code, one `.jsonl` file per session in the projects folder for that working directory).
- List the sessions (name, date, length) and tell the user which you will read. For long logs, delegate to sub-agents, a few sessions each, all using the same report template (Step 2), so you only receive the list of corrections.
- Also read in the film folder: `00_Brief/Notes`, `06_Post/Notes`, any production log, any retrospective that already exists.

### Step 2. Collect the corrections

Direct corrections are the minority. Look for all six kinds of sign:

| Sign | Example | What it tells you |
|---|---|---|
| Direct correction | "No, the camera must stay still" | A rule, usually with a reason |
| Several complaints before approval | "Still too fast" > "Slower" > "OK" | How far off your default was; record where the user stopped, not each step |
| Redo or discard | "Drop this version", "redo from the key image" | What not to do; the reason is often missing and must be asked |
| Chose one version over another | Picked version B of three | Taste; record only if a new session could plausibly choose differently |
| Credits spent regenerating | One shot ran 3 times before it was usable | The costliest mistake: find the cause (prompt, reference image, model, order of work) |
| The user had to repeat themselves | The same instruction appears in two sessions | A rule exists but did not bite: rewrite it more tightly or move it somewhere it is read |

For each correction record: the user's exact words (or a description of what they did), date and session, what you had done, what the user wanted, the reason they gave (if any), and the credits or reruns it cost (if known).

Ignore what is neither taste nor method: a one-off random tool failure, content specific to one scene ("make the bird fly left in this shot"), places where you simply misread the brief.

### Step 3. Filter

For each correction, ask in order:

1. Would a new session making a **different film** repeat this mistake? If not: it holds only for this film, so it goes into the film brief, or is skipped.
2. Does a rule already exist? Check the video skills (`ai-film-pipeline`, `single-shot-video-prompt`, `timed-multi-shot-prompt`, `ugc-video-prompt`, `character-sheet`, `video-shotlist`, `ai-film-post-production`, `film-folder-structure`) and any memory notes for the film.
   - Exists and says the same: the rule lost. Rewrite it more tightly (numbers, "always", "never", move it to the top of its section, add it to the self-check list); do not add a duplicate.
   - Exists and says the opposite: conflict. Show both to the user to choose.
   - Does not exist: continue.
3. Can the mistake be caught with a one-line self-check (for example "the prompt has an audio line", "the file name follows the pattern")? If yes, propose adding it to the "Self-check before delivering" section of the relevant skill, in addition to the rule.

### Step 4. Raise it to a rule, find the reason

Choose the narrowest level that still prevents the mistake in later films:

| Level | Example | Verdict |
|---|---|---|
| One scene | "In the take-off shot, film from below" | Too narrow, saves one shot |
| One kind | "For flying-character shots: lock flight direction and camera direction with in-frame landmarks, not with left/right words" | Record at this level |
| Everything | "Always film from below" | Too broad, breaks other scenes |

The same mistake in two scenes of different kinds is evidence for the "one kind" level. If unsure between levels, ask.

Write tightly: numbers, model names, tool names, "always", "never". Write softly ("prefer") only when the user themselves said it as a preference.

**Dry-run before proposing:** read only the rule and its reason, then picture the old situation. Would a session that knows nothing else produce what the user wanted? If it still could go wrong, the rule is vague: add a number, a name, an exception.

### Step 5. Choose where to write it

A rule must live where a later session will **certainly read it** at the moment it is needed:

| Lesson about | Write into |
|---|---|
| How to prompt one shot, camera, light, sound inside a prompt | `single-shot-video-prompt` |
| Multi-scene prompts, dialogue, timestamps, changing aspect ratio | `timed-multi-shot-prompt` |
| Selfie / self-shot style clips, speaking characters | `ugc-video-prompt` |
| Character cards, keeping a face, costume | `character-sheet` |
| Splitting scenes, shot lists | `video-shotlist` |
| Order of work, approval gates, cheap before expensive, how to ask to run, quoting prices | `ai-film-pipeline` (SKILL.md or `references/stage-details.md`, the right stage) |
| Editing, trimming, sound, export | `ai-film-post-production` |
| Folders, file names | `film-folder-structure` |
| True only for this film | The film brief (`00_Brief`), or `00_Brief/Notes/retrospective-<date>.md` |
| How the user wants to be asked or informed (not specific to video) | Propose that the user put it in their general assistant instructions; do not edit those yourself |

In the target skill, put the rule in the section already about that topic; do not create a separate "lessons" section at the end of the file, because such sections get skipped. A mistake that cost credits also goes into that skill's "Self-check before delivering".

### Step 6. Present to the user, then stop

Open with the numbers ("Read 6 sessions, found 23 corrections: 11 proposed rules, 4 questions for you, 5 film-specific items, 3 skipped"). Then the tables:

**Proposed rules**

| # | The user said / did (date) | Rule | Why | Write into |
|---|---|---|---|---|

**Questions for the user:** each reason marked *(my guess)*, each doubt about how broad a rule should be. Ask with 2-4 options and your recommended answer first.

**Conflicts:** old rule, new correction, which side you lean to.

**Additions to self-checks:** the proposed check line and which skill.

**Film-specific:** to be written into the film brief (one line each).

**Skipped:** one line each with the reason, so the user can reverse it.

A long table (over about 15 rows): write it to a file `00_Brief/Notes/lesson-proposals-<date>.md` in the film folder, give the user the path and summarise in chat. End with a confirmation question: "Approve all", "Approve by line" (the user names the numbers), "Needs changes".

### Step 7. Write what the user approves

- Edit shared skills in a session dedicated to maintaining skills. If you are in another kind of session, present to the user there and hand the approved list to the maintenance session; do not edit on your own.
- Before editing, back up the target skill. After editing, note each change (date, the user's words) in whatever change log you keep for that skill.
- In each rule add a short annotation: date, film, the user's words. When a later correction contradicts it, you can tell which is newer.
- When done, tell the user which lines were written where, and which were not.

## How you are called

| The user says | You do |
|---|---|
| "Learn from this film", "collect lessons for film X" | Steps 1-6 for film X, stop at the table |
| "Collect lessons from this session" | Read only the open session |
| "Approve all" / "approve 1, 3, 5" | Step 7 for those lines |
| "Clean up the video rules" | Read the video skills, propose merging duplicates, fixing contradictions, tightening vague rules; also propose and stop |

## Do not use when

- You are mid-film and the user just corrected one thing: fix it now and, following your normal learning loop, propose a fix to the skill that caused it. This skill is for harvesting a whole film or a whole session.
- Web or interface design taste: use a design-taste skill such as `learn-taste` from emilkowalski/skills.

## Self-check before delivering

- Every rule has a source: the user's words or actions with a date. No source, no rule.
- Each reason is marked as the user's or *(my guess)*; guessed reasons are already in the questions.
- Each rule has a specific destination (which skill, which section); film-specific items did not leak into shared skills.
- You checked the video skills for duplicate and contradictory rules before proposing.
- Nothing was written to a skill before the user approved; no images, clips or credits were touched.

## Examples

**Good 1.** User: "The film is finished, collect the lessons."
List the film's sessions, read them (delegate if long), present a table: number of corrections, proposed rules with the user's words and dates, where each goes, questions with buttons. Then stop and wait for approval.

**Good 2.** User: "Approve 1, 2 and 5; line 3 is only for this film."
Back up, write lines 1, 2 and 5 into the right skills and the change log, move line 3 to the film brief, and report what was written where.

**Bad 1.** After reading the logs you write 12 rules into the video skills yourself, including "the main character is always a small yellow bird".
Wrong: nothing was approved, and the last rule belongs to one film. Writing it into shared skills drags unrelated details into later films.

## Credits

The idea of mining past corrections into written taste rules is adapted from the `learn-taste` skill in [emilkowalski/skills](https://github.com/emilkowalski/skills) (MIT). This skill is a new text written for film and video work; none of the original wording is copied.
