# Entry schema (`entry.json`)

One entry = one dated section appended to a topic's note.

```json
{
  "topic": "Midjourney",
  "category": "Design AI",
  "date": "2026-08-24",
  "source": "YouTube video: 'Style reference tutorial' (add the link if available)",
  "summary_bullets": [
    "A style reference image transfers colour and texture to new prompts without copying composition",
    "Works best with a single clear reference; mixing three or more tends to muddy the result"
  ],
  "key_points": "Optional longer text, e.g. numbered steps or technical caveats."
}
```

## Field notes

- **topic** (required in practice): name of the tool/subject. Used as the file title and the `title` in frontmatter. Keep natural capitalization ("n8n", "Midjourney").
- **category**: short label for the learning track. Suggested: `Design AI` (image/video generation tools), `Automation/Agent` (automation, AI agents, coding agents), `Other`. It becomes a tag (lowercased, spaces and slashes turned into hyphens). Defaults to `Other`.
- **date**: ISO date of the learning session (`YYYY-MM-DD`). Defaults to today.
- **source**: where it came from: "YouTube video: ...", "Screenshot", "Own notes", "Article: ... (link)". For a screenshot, write "Screenshot" and summarize the text inside it into the bullets.
- **summary_bullets**: 2-6 bullets, ONE short sentence each. This is the most important part; someone re-reading a month later should understand the lesson from these alone.
- **key_points**: only when a longer explanation is needed (a multi-step procedure). Optional.

## Resulting file

```markdown
---
title: Midjourney
tags: [ai-learning, design-ai]
created: 2026-08-24
updated: 2026-09-02
---

## 2026-08-24 - Source: YouTube video: 'Style reference tutorial'

- A style reference image transfers colour and texture ...
- Works best with a single clear reference ...

---

## 2026-09-02 - Source: Screenshot

- ...

---
```

New sections are always appended at the end; earlier sections are never edited.

## Example tools per category (illustrative)

- `Design AI`: image and video generators, upscalers, image editors with AI features.
- `Automation/Agent`: workflow automation platforms, container tooling, coding agents, agent frameworks.
- `Other`: anything that fits neither.
