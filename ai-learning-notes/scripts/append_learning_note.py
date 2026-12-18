#!/usr/bin/env python3
"""
append_learning_note.py

Create a new Markdown note for an AI tool/topic, or append a dated section to an
existing one. One topic = one .md file; learning accumulates at the END of the
file (earlier content is never rewritten).

Usage:
    python append_learning_note.py entry.json output.md [--existing existing.md]

- With --existing (or when output.md already exists) the old frontmatter is read,
  `created` is preserved, `updated` is refreshed, and the new section is appended.
- Otherwise a new file is created.

Entry JSON schema: see ../references/schema.md
"""
import argparse
import json
import os
import re
import sys
from datetime import date


def slug_tag(category):
    """Turn a free-text category into a tag: 'Automation/Agent' -> 'automation-agent'."""
    tag = re.sub(r"[^a-z0-9]+", "-", category.lower()).strip("-")
    return tag or "other"


def parse_frontmatter(text):
    """Return (frontmatter dict, body) for a simple YAML frontmatter block."""
    m = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n(.*)$", text, re.DOTALL)
    if not m:
        return {}, text
    fm = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            key, value = line.split(":", 1)
            fm[key.strip()] = value.strip()
    return fm, m.group(2)


def build_frontmatter(topic, category, created, updated):
    return (
        "---\n"
        f"title: {topic}\n"
        f"tags: [ai-learning, {slug_tag(category)}]\n"
        f"created: {created}\n"
        f"updated: {updated}\n"
        "---\n"
    )


def build_entry(data, entry_date):
    source = str(data.get("source", "")).strip()
    bullets = data.get("summary_bullets", [])
    key_points = str(data.get("key_points", "")).strip()

    heading = f"## {entry_date}" + (f" - Source: {source}" if source else "")
    lines = [heading, ""]
    lines += [f"- {b}" for b in bullets]
    if key_points:
        lines += ["", key_points]
    lines += ["", "---", ""]
    return "\n".join(lines)


def main():
    ap = argparse.ArgumentParser(description="Append a dated learning section to a topic note.")
    ap.add_argument("entry_json", help="path to the entry JSON file")
    ap.add_argument("output_md", help="path of the note to write")
    ap.add_argument("--existing", default=None, help="path of the previous version of this note")
    args = ap.parse_args()

    with open(args.entry_json, "r", encoding="utf-8") as f:
        data = json.load(f)

    topic = data.get("topic", "AI note")
    category = data.get("category") or data.get("branch") or "Other"
    entry_date = data.get("date") or date.today().isoformat()
    entry_md = build_entry(data, entry_date)

    existing = args.existing
    if not existing and os.path.exists(args.output_md):
        existing = args.output_md

    old_text = None
    if existing:
        try:
            with open(existing, "r", encoding="utf-8") as f:
                old_text = f.read()
        except FileNotFoundError:
            print(f"Warning: existing file not found: {existing}; creating a new note.", file=sys.stderr)

    if old_text is not None:
        fm, body = parse_frontmatter(old_text)
        created = fm.get("created", entry_date)
        new_text = (
            build_frontmatter(topic, category, created, entry_date)
            + "\n"
            + body.strip("\n")
            + "\n\n"
            + entry_md
        )
    else:
        new_text = build_frontmatter(topic, category, entry_date, entry_date) + "\n" + entry_md

    with open(args.output_md, "w", encoding="utf-8", newline="\n") as f:
        f.write(new_text)

    print(f"OK: wrote {args.output_md}")


if __name__ == "__main__":
    main()
