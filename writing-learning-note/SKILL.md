---
name: writing-learning-note
description: "Turn something you just learned about an AI tool or technique (pasted text, an article/video link, or a screenshot with text) into one tidy Markdown note with frontmatter (title, tags, created/updated dates), ready for Obsidian or any notes system. One note per tool/topic; later learning is appended as a new dated section at the end of the same file instead of creating duplicates. Use when the user says 'I just learned this', 'save this as a note', 'summarize what I learned', 'add this to my notes on X', or pastes/attaches learning material about an AI tool, even without saying 'note' or 'markdown'. Not for looking up notes already saved (use your own notes search) or for studying a whole code repository (use thinking-repo-review)."
---

# Writing Learning Note

Condense newly learned AI knowledge into one Markdown file per tool or topic. The file grows over time: each new lesson is a dated section appended at the end, never a second file.

## When to use

- The user pastes text they just read or watched about an AI tool or technique and wants to keep it.
- The user attaches a screenshot containing text (comparison table, tutorial step list, settings panel).
- The user sends an article or video link and wants it summarized into a note.
- The user wants to "add more" to a topic that already has a note.

## Storage model: read this first

You have no memory between conversations and you do not save files anywhere on your own. The note belongs to the user, who stores it in their notes app, drive or vault. Therefore:

- **Brand-new topic (no file yet):** create a new file. No further questions needed.
- **More learning on an existing topic:** the user MUST attach the existing `.md` file (or give you its path if you can read their disk). If they say "add to my X note" and nothing is attached or findable, ask: "Do you have your existing note for X? Please attach it so I can append to it instead of creating a duplicate." Never create a new file with the same name if you suspect an older one exists.

## Workflow

### 1. Read the material

- **Pasted text:** read it directly.
- **Article or video link:** fetch the page or transcript first (web fetch / search if needed). Respect copyright: summarize in your own words, never paste long passages.
- **Screenshot with text:** read the text from the image directly; no separate OCR step.

### 2. Decide topic and category

- `topic`: the tool or subject name, with its natural capitalization (e.g. "Midjourney", "n8n").
- `category`: a short label for the learning track. Suggested values: `Design AI` (image/video generation tools), `Automation/Agent` (workflow automation, AI agents, coding agents), or `Other`. Any short label works if the user has their own tracks. See `references/schema.md`.

### 3. Summarize into key points

Write 2-6 short bullets (`summary_bullets`). This is the part the reader will re-read months later, so it must make sense on its own. Add `key_points` (a longer paragraph or numbered steps) only when a multi-step procedure needs explaining.

### 4. Write the file

```bash
python scripts/append_learning_note.py entry.json output.md [--existing existing.md]
```

- Existing note available: pass `--existing <path-to-old-file>` and name `output.md` the same as that file. The script keeps `created`, updates `updated`, and appends the new section after the old content without touching it. If `output.md` already exists and `--existing` is omitted, the script appends to `output.md` itself.
- New topic: omit `--existing`. Name the file as an ASCII lowercase slug with hyphens (e.g. `midjourney.md`, `n8n.md`).
- Entry JSON format: `references/schema.md`.

If Python is unavailable, produce the same result by hand: frontmatter at the top (see schema), then the dated section appended at the end.

### 5. Hand over the file

Present the `.md` file and add a short reminder: "Save this over your previous copy (vault/drive). Next time you learn more about this topic, attach this same file again."

## Self-check before delivering

- One file per tool/topic; new learning appended at the END of the old file, no duplicate files.
- If this was "more on an existing topic" and no old file was attached, you asked for it instead of creating a new one.
- 2-6 bullets that are understandable without the source; summary in your own words, no long copied passages.
- `created` preserved, `updated` refreshed; source recorded.
- Reminder given to save over the old copy and re-attach next time.

## Examples

**Good 1.** The user pastes a paragraph about keeping a character consistent across images in an image tool: "just learned this, save a note."
New topic, no file yet: create `<tool>.md`, category `Design AI`, 3-4 bullets, frontmatter with created/updated. Hand over the file and the save-it reminder.

**Good 2.** The user: "More on Midjourney - here's another tip" and attaches nothing.
Ask for the existing Midjourney note. Once attached, append a new dated section at the end and keep the original `created` date.

**Bad 1.** The user says "add to my n8n note" and you see no file, so you silently create a new `n8n.md`.
Why it is wrong: the old file probably lives on the user's machine. A new one duplicates the topic, loses the original creation date, and splits the learning history in two. Ask for the old file first.
