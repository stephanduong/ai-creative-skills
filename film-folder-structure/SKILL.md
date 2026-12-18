---
name: film-folder-structure
description: "Create the standard folder tree for a new AI film and keep every film file-naming rule in one place: folders 00_Brief to 99_Drafts (single episode or multi-episode), where each file goes, how to name images, clips, first/last frames, reference images, inserted shots, characters, environments, props, narration, sound effects, music and exports, and how to keep paths stable so editing software never reports missing media. The single source for folders and file names; ai-film-pipeline points here. Use when the user says: create the film folders, start a new film project, organise film files, where does this file go, how do I name this image/clip, insert a shot, first frame last frame naming, name the export. Do NOT use for the full nine-stage workflow (ai-film-pipeline), splitting scenes (video-shotlist), or writing prompts (single-shot-video-prompt and siblings)."
---

# Folder Structure and File Naming for AI Films

One source for the folders and file names of every NEW AI film. Existing films keep their old layout; never reorganise them on your own. If the user wants an old film reorganised, build an "old name > new name" table and get it approved first.

The four film levels (defined in `ai-film-pipeline`): episode > sequence > scene > shot (one clip). Below, `<project root>` means whichever folder the user chooses to hold the film.

## 1. When opening a new film

1. Ask (if the film brief does not already say): the film's title (used as the parent folder name), **single episode** or **multi-episode**, whether it is split into sequences, and where to put the folder.
2. Create the full tree in section 2, including empty folders.
3. Record the folder path and the naming level in `00_Brief/film-brief.md`.
4. If a cloud drive is used, create the same tree with the same names there.
5. Tell the user: where it was created, the tree, the naming level.

## 2. Folder template (English names; parent folder = film title)

**Single-episode film** (no episode level in folders or file names):
```
<Film Title>/
├─ 00_Brief/          film brief, script, narration, continuity table, shot table, cost log, retrospective
│   ├─ Prompts/       image prompts, shot video prompts
│   ├─ Notes/         reviews, working notes (date in the name)
│   └─ Old/           old versions of documents (date in the name); NEVER leave a document in 99_Drafts
├─ 01_Characters/     character cards, face-anchor images
├─ 02_Environments/   environments + props
├─ 03_Images/         approved key images (first frame, last frame, references)
├─ 04_Videos/         approved source clips
├─ 05_Audio/
│   ├─ Narration/     narration
│   ├─ Dialogue/      dialogue
│   ├─ Clean/         clips' original audio with music removed
│   ├─ SFX/           added sound effects
│   └─ Music/         music
├─ 06_Post/
│   ├─ Color/         LUTs, colour reference images
│   ├─ Notes/         edit notes (cut at which second, which sound added)
│   └─ Rough-cuts/    trial assemblies
├─ 07_Export/         final cut, cover image, subtitles
└─ 99_Drafts/         unapproved images and clips
```

**Multi-episode film:** `00_Brief`, `01_Characters`, `02_Environments` are shared by the whole film. From `03_Images` to `99_Drafts`, each folder gains an episode level `EP01/`, `EP02/`...; subfolders (Narration, Clean, SFX, Color, Notes...) sit INSIDE each episode, for example `05_Audio/EP01/Clean/`, `06_Post/EP02/Notes/`. Per-episode documents (shot table, retrospective) stay in `00_Brief` with the episode number in the name (`shot-table-ep-1.md`).

### Where each file goes
| File | Folder |
|---|---|
| Just-generated, unapproved, trial images and clips (images and clips only; documents never go here because `99_Drafts` is cleaned when the film ends) | `99_Drafts` |
| Standard film documents (rule 11) | `00_Brief` |
| Character card prompt | `01_Characters`, beside the character image: `CH01 hero prompt.md` |
| Image prompts, shot video prompts | `00_Brief/Prompts/`: `prompts-image.md`, `prompts-video.md` |
| Reviews, working notes | `00_Brief/Notes/`, date in the name: `cost-review 2030-01-05.md` |
| An old version of a document | `00_Brief/Old/`, date in the name: `script 2030-01-05.md` |
| Edit notes (timecodes, where to cut) | `06_Post/Notes/` |
| Tool guides and research reusable across films | Your general notes library; the film brief only records a link to it |
| Approved key images | `03_Images` |
| Approved clips | `04_Videos` (never overwritten, never renamed after being placed into editing software) |
| Character cards, face anchors | `01_Characters` |
| Environment images, props, multi-angle images, 3D-model captures | `02_Environments` |
| Voices, sounds, music | the matching subfolder of `05_Audio` |
| LUTs, edit notes, rough cuts | subfolders of `06_Post` |
| Exports, cover images, subtitles | `07_Export` |

Never leave film files in Downloads or on the Desktop: move each download into its proper folder immediately.

## 3. Naming rules

1. **Shot code by film level in use** (fixed in the film brief, Stage 0):
   - Single episode, no sequences: `SC03-SH04 description`.
   - Single episode with sequences: `SQ02-SC03-SH04 description`.
   - Multi-episode: `E01-SQ02-SC03-SH04 description` (without sequences: `E01-SC03-SH04 description`).
2. Numbers are always 2 digits (`SC03`, not `SC3`) so A-Z sorting gives film order. Always write the full scene and shot; no abbreviations.
3. A shot with only a first-frame image: the image carries the exact shot code with no suffix: `SC03-SH04`. A shot with first and last frames: first frame gets `a`, last frame `b`: `SC03-SH04a`, `SC03-SH04b`; when a shot later gains a last frame, rename its first-frame image to `a` immediately (locally and on the drive). The clip always keeps the plain shot code: `SC03-SH04`. Before saving any file, look this rule up; temporary names live only in `99_Drafts` and are marked "temp".
4. Reference images for a shot: `SC03-SH04-ref1`, `SC03-SH04-ref2`.
5. Inserting a shot between two others: a decimal after the preceding shot, `SH04.1` (frames: `SH04.1a`, `SH04.1b`); never renumber the whole scene.
6. One space between the code and the description, no stray hyphens: `SC03-SH04a snowy lake`. Keep the description short. **No `_v2` or `final` suffixes:** only approved files get official names; trial versions live in `99_Drafts` under any name.
7. Characters `CH01 hero`; environments `EN01 snowy forest`; props `PR01 red scarf`. Each type has its own numbering; do not share a sequence. Several images of one thing add a description: `EN01 snowy forest left bank`.
8. Narration: running number + shot code, `01 SC01-SH01`. Dialogue: shot code + character name, `SC02-SH03 hero`.
9. Original audio with music removed: `SC02-SH04 clean`. Sound effects: `SFX01 wind`. Music: `MU01 opening theme`.
10. Exports DO carry a version number: `<Film Title> v01`; multi-episode `<Film Title> E01 v01`. Cover image and subtitles use the same name with a different extension (`... v01.srt`).
11. Standard documents in `00_Brief` have fixed names, no leading number, no `-v2`: `film-brief.md`, `script.md`, `narration.md` (approved narration), `narration-translation.md`, `continuity-table.md`, `shot-table.md` (multi-episode: `shot-table-ep-N.md`), `cost-log.md`, `retrospective.md`. When a new version appears, the approved one keeps the official name and the old one moves to `00_Brief/Old/` with a date in the name (`script 2030-01-05.md`). Prompts, notes and reviews follow the "Where each file goes" table. `narration.md` is the newest source of narration text: when a voice is re-recorded, update `narration.md`, `narration-translation.md` and the subtitles in the same pass; take lines from `narration.md`, never from an older translation table.
12. After approval, do four steps in the same pass: (1) rename locally; (2) upload to the cloud drive under that exact name (clips too), in the same folder structure as the local one; (3) move the old-named copy and drafts to the trash (if the tool has no rename command, upload the same file with the new name and trash the old one); (4) list the local folder and the drive folder again and confirm names and file counts match before saying "done". Only write "deleted" or "saved" after re-reading the folder. When asking keep-or-discard: one line per file with "used in an approved clip: yes or no".
    Uploading to a cloud drive (behaviour observed on one specific tool; recheck when tools change): images can be uploaded by path; VIDEO may need drag-and-drop through the upload dialog (uploading it by path can label it "image" so the user cannot play it); if the drive refuses a locally cropped image, upload it to your generation tool first and then send it to the drive; never upload a shrunken copy of an important file.
13. Numbering for something new that these rules do not cover (a new file type or numbering scheme), and scene and shot numbers: the user decides, you only propose and ask. If the user renumbers, rename both locally and on the drive.

## 4. Post-production notes (CapCut, DaVinci and similar)

- Editing software remembers only file paths. Once a clip is in a project, never rename or move the source file, or the software reports "media offline". So finish folders and names before editing begins.
- Source clips are never overwritten; everything derived (trimmed, music-stripped, colour-graded) is a new file named per section 3.
- Keep the editing project in the software's default location, one project per film; trial edits get their own names.

## 5. Safety rules

- Deleting files: move to the trash, never permanently delete, and ask first. Standing exception the user may grant: once a shot has an approved version, all drafts of that exact shot go to the trash automatically (locally, in the drive trash, and removed from the generation tool's project; some tools only remove from the project while the original stays in their history). Everything else (approved files, `99_Drafts` when the film ends) still needs permission.
- Every listing or search command on the drive and the generation tool runs only inside the current film's folder (or project); folder IDs are recorded in the film brief. Never list the drive root or touch another film's folder.
- Renaming or moving many files at once: build an "old name > new name, old place > new place" table and get approval first.
- Clean `99_Drafts` when the film ends: list its contents for the user and move to the trash only after agreement. That is why no document may ever sit in `99_Drafts`.

## Do not use when
- You need the whole film workflow (what to do at each stage, approval gates): `ai-film-pipeline`. It points here for folders and names.
- Splitting scenes or building a shot list: `video-shotlist`. Writing prompts: `single-shot-video-prompt` and its siblings.

## Examples

**Good 1.** User: "Start a new film called 'Snow Fox', single episode, 4 sequences."
Ask where to put the folder, create `Snow Fox/00_Brief` ... `99_Drafts` with every subfolder, write into the film brief "Naming level: single episode with sequences: `SQ01-SC01-SH01 description`", and show the user the tree.

**Good 2.** User: "I need one more shot between SH04 and SH05 of scene 3, with a first and last frame."
Name the new shot `SC03-SH04.1`, images `SC03-SH04.1a ...` and `SC03-SH04.1b ...` in `03_Images`, the clip `SC03-SH04.1 ...` in `04_Videos`, add a row to the shot table. Do not renumber SH05 onwards.

**Bad 1.** A clip is already in the editing software and you rename `SC02-SH03 - fox runs.mp4` to `SC02-SH03 fox runs.mp4` to satisfy rule 6.
Wrong: the software loses the path and reports media offline. For an already-edited film keep the old name; if a rename is wanted, build a table for approval and warn that files must be relinked.

## Self-check before delivering
- Every folder in section 2 exists (including the subfolders of 05 and 06; `EP01`... for multi-episode)?
- Codes follow the level fixed in the film brief, 2-digit numbers, a space before the description, no `_v2`?
- First frame `a`, last frame `b`, references `-ref1`, inserted shots with decimals?
- No file renamed or moved after entering the editing software; bulk operations have an approved table?
- Documents in the right place (00_Brief, Prompts, Notes, Old, 01_Characters, 06_Post/Notes), none in 99_Drafts, no leading numbers, no `-v2`?
- Drive names match local names?
- After saving: re-listed the local and drive folders and names and counts match? Drafts of the just-approved shot trashed (local, drive, generation tool)? Listing confined to the film's own folder?
