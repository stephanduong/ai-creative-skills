---
name: writing-caption
description: "Write organic (unpaid) social captions for a brand on Facebook, Instagram, TikTok or Threads: two genuinely different A/B drafts (different hook direction and body structure), hashtags, and a note on when to use which, matched to the brand voice and funnel stage. Use when the user says: write a caption, Instagram caption, Facebook post, TikTok caption, post copy for this image, sales caption, status update, page post. Drafts only, never posts. Do NOT use for paid ad copy (use writing-ad-copy), video scripts (use writing-video-script), or a month-long posting schedule (use writing-content-calendar)."
---

# Writing Caption

Write captions for **organic** posts on Facebook, Instagram, TikTok and Threads. A good caption has a hook strong enough to stop a thumb, a body persuasive enough to keep reading, and a call to action clear enough that the reader knows what to do. Write for someone skimming on a phone. Paid ad copy (platform policies, character limits) belongs in `writing-ad-copy`.

## Hard rules

- **Draft only.** Do not publish, schedule, send, spend money or call paid APIs. Anything that reaches outside the conversation needs the user's explicit go-ahead first.
- Write in the language the client's audience reads (use full diacritics for languages that have them, e.g. Vietnamese) unless told otherwise.
- **Never invent** numbers, testimonials, reviews, customer names or results. Where a real figure is missing, leave `[REAL DATA NEEDED]` and say where to get it. Illustrative examples must be labelled as hypothetical.
- Sponsored or partnered posts (creators, KOCs, gifted products) need a visible disclosure; AI-generated content that imitates a real person needs a label. Check local advertising law (see `references/marketing-law-checklist.md`).
- Explain jargon (funnel stage, CTA, hook) in one plain sentence when the user is not a marketer.

## Gather context

Read the client profile (`writing-client-profile` skill) and the brand voice document (`writing-brand-voice` skill) if they exist. If the user already gave a brief (angle, hook direction, call to action), use it and do not ask again. Otherwise ask at most four questions:

1. **What is the product, service or topic, and do we have real figures, testimonials or case studies?**
2. **Which funnel stage?** Awareness / Trust / Conversion.
3. **Which channel?** Facebook Page / Facebook Group / Instagram / TikTok / Threads.
4. **Desired action and length?** (comment / click / message / buy; short under 100 words / medium 100–200 / long 200+).

## Principles

1. **The first line is the hook.** Never open with the brand name or "Hello everyone": readers scroll past in about a second.
2. **One caption = one message = one call to action.**
3. **Specific beats vague.** A real number beats an adjective, but only if it is real and sourced.
4. **Write for the phone.** Paragraphs of 1–3 sentences, white space between them, no walls of text.
5. **Conversion posts need a clear CTA and honest urgency** (a real deadline, a real number of spots).
6. **Read it aloud.** If it sounds like a report, it is not in voice yet.
7. **Check against the brand voice** (vocabulary, banned words). Default banned phrases: "Don't miss out", "Limited-time mega deal", "Join us on this journey", "Hottest ever".

## Process

**Step 1 – Read the brief and the voice.** Pull the angle, root insight, key message and CTA from the brief; tone and vocabulary from the voice document. If there is no brief, run the four questions above.

**Step 2 – Choose a hook by funnel stage.** The hook must stand alone with no context. Hook formulas: `references/hook-formulas.md`.

| Stage | Hook direction | Typical form |
|---|---|---|
| Awareness | Pain point / Curiosity / Contrarian | A question that touches a pain, a claim that flips a common belief |
| Trust | Social proof / Concrete result | A real number, a short real testimonial, a before/after with consent |
| Conversion | Offer / Urgency | A clear offer figure, a real deadline, real limited quantity |

**Step 3 – Write two A/B drafts that are really different** (not the same text with a few words swapped):
- **Draft A:** one hook direction (e.g. pain) + one body structure (e.g. short list).
- **Draft B:** a different hook direction (e.g. curiosity or social proof) + a different structure (e.g. story).
Each draft = Hook → Body (2–4 short paragraphs) → Call to action (one concrete action).

**Step 4 – Choice note.** When to use A (which context or audience segment), when to use B, and how to mix them (hook of A + body of B, or the reverse).

**Step 5 – Hashtags and channel adjustments.** 5–10 hashtags (Facebook Page: 3–5), ordered brand → niche → broad. Counts are rules of thumb, not platform rules.

| Channel | Adjustment |
|---|---|
| Facebook Page | Longer captions are fine, many line breaks, 3–5 hashtags at the end |
| Facebook Group | Sound like a real person sharing, not a page post, minimal hashtags. Never pose as an unrelated user to promote: the poster must disclose their link to the brand |
| Instagram | Short caption, the visual carries it, hashtags can sit in their own block |
| TikTok | 1–2 lines with search keywords; the real hook lives inside the video |
| Threads | Conversational, short, one idea, little or no hashtag use |

## Output format

File name: `caption-[topic]-[YYYY-MM-DD].md`, saved next to the client's project; tell the user where.

```markdown
# Caption: [Post topic]

## Context
Funnel stage · Channel · Goal · Target length · Brief source

## Draft A: [hook direction]
**Hook:** [first line, stands alone]
**Body:** [2–4 short paragraphs, 1–3 sentences each, blank line between]
**CTA:** [one concrete action]

## Draft B: [different hook direction]
**Hook:** [different angle: if A uses pain, B uses curiosity or social proof]
**Body:** [different structure: if A is a list, B is a story]
**CTA:** [same as A or different]

## Choice note
- Use **A** when: ...
- Use **B** when: ...
- Mix A+B: ...

## Suggested hashtags
[5–10: brand → niche → broad]

## Voice check
Matches the voice document: yes/no · Banned words: none · Read aloud: sounds natural
```

## Handing off to other skills

- No brand voice yet: run `writing-brand-voice` first.
- The post will be boosted or run as an ad: rewrite it to ad standards with `writing-ad-copy`; do not reuse the organic caption as is.
- Posting schedule: `writing-content-calendar`. Image or carousel brief that goes with an approved caption: `image-social-post` (social images) or `image-poster` (text-led graphics).

## Checklist

- [ ] First line is a hook, not the brand name or a greeting
- [ ] One caption = one message = one CTA
- [ ] The two drafts differ in hook direction and structure
- [ ] Choice note says when to use A or B
- [ ] Specific figures instead of vague adjectives, all sourced (otherwise `[REAL DATA NEEDED]`)
- [ ] Short paragraphs, easy to read on a phone
- [ ] Conversion posts have a clear CTA and real urgency
- [ ] No banned words (checked against the voice document)
- [ ] Hashtags 5–10, ordered brand → niche → broad, adjusted to the channel
- [ ] Read aloud: sounds like a person
- [ ] State clearly that nothing was posted; the user approves before it goes to the client or the person posting

## Examples

**Good 1.** User: "Write a Facebook caption for our mineral sunscreen, start-of-week post, keep it gentle."
Right result: two truly different drafts. A opens on an everyday pain ("Ten minutes outside and your face is already shiny?") with a short list body. B opens on curiosity with a story body. One CTA each, 3–5 hashtags, a note on when to use which, and a statement that nothing was posted.

**Good 2.** User: "Conversion caption for the weekend sale, no official price yet."
Right result: the hook states the offer, but price and deadline stay as `[REAL DATA NEEDED]` instead of an invented "50% off". Ask the user for the real price and deadline before filling them in.

**Bad 1.** User: "Write the ad text for a Facebook ad for our serum." The assistant produces two organic captions that open with "Hello from [Brand]!" and promise "glowing skin in 7 days".
Why wrong: paid copy is `writing-ad-copy`'s job (character limits, platform policy, six variants); the opener is the brand name; and a skincare results promise has no basis.

## Credits

Adapted from the social-caption skill in **minhnv0807/ai-business-skills** (https://github.com/minhnv0807/ai-business-skills), MIT License, Copyright (c) 2025 Over Powers Agency. Rewritten and generalized; workflow and checklists reworked by the skill author.
