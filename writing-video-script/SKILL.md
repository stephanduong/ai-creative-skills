---
name: writing-video-script
description: "Write short-video scripts (TikTok, Reels, Shorts) for a real client's PRODUCT, SERVICE or PERSONAL BRAND: 3-layer hooks (visual, spoken, on-screen text), second-by-second scripts, two A/B versions with different angles, filming guide, caption, hashtags, a predicted score and a self-score. Mode A (product), Mode B (personal brand of an expert or business owner), Mode C (product UGC: unboxing, try-on, how-to, voice-over). Use when the user says: write a video script for a client, TikTok script, Reels script, unboxing / try-on / product review script, video hook, what should we film for this brand, personal-brand script. Do NOT use for ONE AI character or a faceless channel (idea plan plus voice-recorded script): use writing-creator-plan. Once the script exists and you want AI video prompts, go to video-shotlist. Drafting only."
---

# Writing Video Script

Write 15-60 second scripts for TikTok, Reels and Shorts about a client's **product, service or personal brand** (filmed or performed by real people). Boundaries:

- An AI character or faceless channel (ranked video ideas plus voice-recorded scripts): `writing-creator-plan`.
- Prompts to generate the video with AI after the script exists: `video-shotlist` (then `video-shot-prompt` / `video-multi-shot-prompt` / `video-ugc-prompt`).
- Paid-ad copy: `writing-ad-copy`.

## Hard rules (read before starting)

- Write all output in the user's language (or the client's, if they ask for another), with correct diacritics/spelling.
- **Drafting only.** Do not post, schedule, send, spend money (including "put ad budget behind it") or call paid APIs. Anything outward-facing needs the user's explicit go-ahead first.
- Never invent statistics, testimonials or before/after results. When real figures are missing, write `[REAL DATA NEEDED]`. Illustrative examples must be labeled as hypothetical.
- Check the local advertising and platform rules: collaboration/sponsored videos must disclose the ad; videos using an AI character that simulates a real person must carry an AI label. For any script that will become AI video, add a posting reminder to switch on the platform's "AI-generated content" label (details under Caption and hashtags). This is a prompt to review, not legal advice.
- **Banned testimonial patterns** (all modes; especially when the speaker is an AI character, or a real person who has not confirmed it themselves): no invented experience ("I've used it for 3 months", "bought 3 jars", "wore it 3 days straight", "almost returned it"), no results claimed on the speaker's own body ("my acne is gone"), no star counts, purchase counts, "sold out", customer names or "real customer" labels. First-person experience is written only when the real person agreed and supplied the exact wording. **Cosmetics never promise drug-like results** ("cures acne", "heals melasma", before/after photos, promised timelines); check the advertising law of the market and have the client review before posting.
- Keep it plain. When a term (hook, CTA, B-roll...) is unavoidable, add a one-line everyday explanation.

## Step 0: Profile and choose a mode

Look for the client profile (`writing-client-profile`) and brand voice (`writing-brand-voice`).

- A video that sells a **product / service**: **MODE A** (default).
- A video that builds the **personal brand** of an expert / business owner / influencer (goal is trust and authority, not a hard sell): **MODE B**. If that person's own profile is missing, ask 4 questions: niche, audience, their story, their voice.
- A video that looks like a person filming themselves presenting a product (unboxing, try-on, how-to, voice-over, review): **MODE C** (product UGC; see "Mode C" below).
- If unclear, ask ONE question: "Is this a video to sell a product, to build a personal brand, or a self-filmed-style product video (unboxing, try-on, how-to)?" Offer the three as options.
- No profile yet: suggest running `writing-client-profile` first; if the user wants to continue, ask the minimum.

## Gather information (max 4 questions, only what is missing)

1. **What product / service?** Short description, main USP, price (if any).
2. **Platform and length?** TikTok (15/30/45/60 s), Reels (15/30/60), YouTube Shorts (30/60). Default: TikTok, 30 seconds.
3. **Target customer?** Gender, age, main pain point, what they want to achieve.
4. **Content angle (funnel stage)?** Awareness (attract new people) / Consideration (persuade) / Closing. Default: awareness.

This skill writes the script directly; if the user already has a post brief (angle, key message, call to action, deadline), use it. Without a brief, the 4 answers act as the brief: write them as 3-4 lines at the top of the file for the user to confirm.

## Core principles

### 5 hook types (first 3 seconds)

| # | Type | Formula | Hypothetical example |
|---|---|---|---|
| 1 | Question | Ask something that hits a pain point and forces thought | "Do you know why your skin keeps breaking out?" |
| 2 | Number | Open with a surprising, specific figure (it must be real) | "97% of people get this morning step wrong" |
| 3 | Controversy | Say the opposite of a common belief | "Washing your face twice a day is why your skin looks worse" |
| 4 | Situation | POV, role-play, a very short story | "POV: your first time at a spa and you don't know what to pick" |
| 5 | Result first | Show the result first, then explain how (real result, with consent) | "My skin two weeks after using this - here's how" |

Choose by stage: awareness favors 1, 4, 3 - consideration favors 5, 2 - closing favors 2, 5.

### 3-layer hook running at the same time in seconds 0-3

The five types above are **angles**; these are the **three delivery channels**, and a strong video runs all three at once.

| Layer | What it is | Requirement | Common mistake |
|---|---|---|---|
| **Visual** | The first action/scene when the video starts | Movement or a cut within the first second | Opening on a logo, an intro card, or a still face |
| **Spoken (audio)** | The first sentence (or the first sound) | Must land when read aloud; no greeting, no brand name | "Hi everyone, today I'm going to..." |
| **On-screen text** | Text appearing at 0-3 s | 50 characters or fewer, bold font, readable with sound off | Tiny text, color that sinks into the background, text arriving after 1 second |

Each A/B version outputs all three options:

```
Hook A, Visual:  [Describe the first action / scene]
Hook B, Spoken:  [The first spoken line, verbatim]
Hook C, Text:    [On-screen text for 0-3 s]
-> Use: [A/B/C or a combination]. Reason: [...]
```

Many viewers scroll with sound off (estimate, unverified; ask for real numbers), so the **text layer is mandatory**. Test: mute the video and watch the first 3 seconds; if you cannot tell what the video is about, the hook is not good enough. The three layers must complement each other, not say the same thing.

### Structure by timestamp (30-45 second videos, split by proportion)

| Mark | Part | Content | Share |
|---|---|---|---|
| 0-3 s | Hook | Create curiosity, keep them watching; do not introduce yourself | 10% |
| 3-10 s | Problem / story | Express the pain or situation so the viewer sees themselves | 25% |
| 10-20 s | Solution / value | Introduce the product/service as the way to solve the problem | 30% |
| 20-28 s | Proof | Results, reviews, numbers, before/after (real) | 25% |
| 28-30 s | Call to action | A specific action: "Message us now", "Link in bio", "Comment to get it" | 10% |

| Length | Hook | Problem | Solution | Proof | CTA |
|---|---|---|---|---|---|
| 15 s | 0-2 | 2-5 | 5-10 | 10-13 | 13-15 |
| 30 s | 0-3 | 3-10 | 10-20 | 20-27 | 27-30 |
| 45 s | 0-3 | 3-12 | 12-28 | 28-40 | 40-45 |
| 60 s | 0-3 | 3-15 | 15-35 | 35-53 | 53-60 |

### Beats: one beat = one single point

Timestamps are the time frame; the **beat** is the unit of content. Write by beat first, then attach seconds.

| Beat | Its only job | If this beat fails |
|---|---|---|
| Hook (0-3 s) | Stop the scroller | Nobody watches the rest |
| Beat 1 | Name the problem OR set the context | The viewer does not see themselves in it and leaves |
| Beat 2 | Deliver the solution / main insight | The video has no value, it is only an ad |
| Beat 3 | Prove it (numbers, before-after, demonstration) | The viewer does not believe it |
| CTA (last 5 s) | One single action | They finish watching and drift away |

Beat rules: (1) each beat carries one point; (2) at most 3 body beats, a 15-second video has room for only 2; (3) every beat must change the scene or the camera angle; (4) read the whole script aloud before locking it; anywhere it sounds stiff, you wrote prose instead of speech.

### Six professional hook formulas (two lines: line 1 opens at 50 characters or fewer, line 2 twists at 50 characters or fewer)

Number-led - contrarian - personal transformation (only with a real result) - borrowed authority (only with proof) - confession (a true story) - prediction / urgency (the urgency must be real). **Never open with "I"**; line 1 creates curiosity, line 2 raises the stakes or flips it. Choose the type by funnel stage.

### Learning from trending videos (reference, not copying)

When the user gives a reference video link: (1) analyze its structure (how many seconds to the hook, how many main points, what kind of call to action); (2) extract the techniques (camera angle, cut rhythm, text style, music); (3) transfer to the brand: keep the structure and technique, replace the content with the client's product; (4) **do not copy the lines**, learn the pattern and rewrite in the brand voice. Read only public content the user provides; do not download anything or use paid tools.

### Script-writing rules

1. One single main idea; never two things in one video.
2. Spoken language, written as conversation, not prose.
3. Short sentences: at most 15 words each.
4. Clear transitions: write the transition direction into the script.
5. On-screen text is mandatory: state exactly what text appears.
6. No copyrighted music: only trending sounds from the platform's library or royalty-free music.
7. At most 2 main points (3 is too many).
8. Do not draw the conclusion for the viewer: let the fact / number speak.

### Craft rules for scripts with scenes and dialogue

Read `references/craft-rules-and-review-template.md` when the script has acted scenes, person-to-person dialogue, or will become AI video. Five rules: (1) choose the hook by purpose, and opening with text or sound is equal to opening with speech; (2) each scene changes one thing; (3) three-layer dialogue: literal meaning, real intent, why not say it directly; (4) dialogue never repeats what the action just showed; (5) write it so AI can build it: fiddly hand actions become big full-body actions, expensive scenes become off-screen sound plus a reaction shot.

## Mode B: personal brand

Use when the video builds authority for a person (expert, business owner, influencer) and that person's own profile exists: niche, audience, story, voice.

| Element | Mode A (product) | Mode B (personal brand) |
|---|---|---|
| Video goal | Sell / convert | Build trust and authority |
| Hook angle | Product pain point | Personal experience / industry insight |
| Call to action | "Message / comment" to buy | Soft: "What do you think?", "Follow for more" |
| Story | A customer story | The person's own story |
| Trust signals | Reviews, USP | Personal achievements, contrarian view |
| Voice | Sales-oriented | Conversational, candid, authoritative |

**4 personal-brand hook types:** (1) personal confession: open with a **real** mistake or failure of that person; (2) contrarian view: rebut what most people believe; (3) behind the scenes: show the part few people see; (4) industry truth: industry knowledge nobody says, based on that person's **real** experience (never invent years of experience or achievements).

**30-second structure:** 0-3 s personal hook - 3-10 s context: who is speaking and in what situation (builds credibility) - 10-22 s main insight / turning point of the story - 22-28 s lesson / idea framework (answers the hook) - 28-30 s soft call to action that builds community instead of selling.

**Mode B self-score (10 criteria x 10 points):** authenticity (does it feel staged?) - willingness to show weakness (is a real failure shared?) - industry knowledge (does it give what viewers need?) - personal hook (one of the 4 types) - clear story arc (context -> turning point -> lesson) - consistent voice - soft CTA (NO hard sell) - disclosure if an AI avatar is used - niche fit - reusability (can be cut into short clips). Guide: 90+ excellent, 70-89 good, 50-69 needs fixing, under 50 redo.

Do not use Mode B when: you only have a product profile; the video is a paid ad (use `writing-ad-copy`); it is purely instructional (Mode A fits).

## Mode C: product UGC

Use when the video looks like a real person filming themselves with a phone to present a product: unboxing, try-on, step-by-step how-to, voice-over, or a talking review. The person on screen can be a real person of the client (who agreed to appear) or an AI character; the script differs in the testimonial part (see the banned patterns in the Hard rules). This skill writes only the WORDS and the arc of the script; the clip prompt, multi-panel boards, how the product is held, product labels and credit pricing belong to `video-ugc-prompt` (read that skill's dialogue-structure reference so the script fits the clip). Real product photos: `image-product-photo`.

**Choose the right form before writing** (the eight forms of `video-ugc-prompt`; scripts differ only for these 4 product forms; the other four are talking to camera, interview, B-roll with text overlay, and continuation):

| Form | The script needs | Special notes |
|---|---|---|
| Unboxing | Arc: sealed box -> product revealed -> reaction -> hold it up for a closer look | The reaction speaks about what can be seen (box, material, scent only if the user says so); never invent "I've waited so long for this" |
| Try-on | Arc: show the item -> put it on / wear it -> move to show fit and fabric -> details | Common everyday items only; wearer aged 21+; do not describe the body |
| Step-by-step how-to | One sentence and one visible action per step; steps come from the packaging instructions or the client's words | No source for how to use it: ask the user; never invent a benefit |
| Voice-over | Voice-over is written and locked BEFORE filming, split to match the scene count; the person on screen stays silent | The product is the star; the person is just hands or a point of view |

**Mode C rules**

1. **The product enters at about 40-60% of the runtime** (15-second video: around seconds 6-9), as a supporting character; the story must still stand if the product is removed. Exactly ONE "but then" turn in the middle. For the voice-over form the product is the star and appears from the first scene, so the 40-60% constraint does not apply. Do not apply Mode A's 3-10-20 second arc to Mode C: use UGC rhythm (15 seconds: 0-2 hook, 2-9 product in use, 9-13 state after use, 13-15 invitation).
2. **2-second hook:** the picture is already mid-action (tape half-slit, a hand catching the product), not a person standing and waiting to speak; the first line is no more than 10 words, specific, sounding like a message to a friend; the first word is content, not a warm-up ("OK", "So", "Wait", "Hi everyone", "Today I'll"). The 3-layer visual / spoken / text hook still applies, with the window shrunk to 2 seconds.
3. **Praise comes with a visible detail** (the cream melts quickly on the fingertip, the click of the lid); never "the best ever", "holy grail", "life-changing", "must buy now". The invitation is gentle ("link below"), not "BUY NOW".
4. **Only state benefits from an approved list**, verbatim; with no list, describe only what can be seen. No numbers, no comparisons, no results.
5. **Audio in Mode C scripts:** the Audio column lists only sound effects and room tone (tape ripping, a lid snapping). No music; music, if needed, is added by the editor in post. Voice-over and dialogue are made last in the audio stage; for talking-to-camera and interview forms, the speech is inside the clip itself (as in `video-ugc-prompt`).
6. **The two A/B versions are still written as usual** (different hook, different structure), but when generating video each run produces ONE version; any credit-spending step must state the price and get the user's confirmation first (handled in `video-ugc-prompt`).
7. **End the script with a posting line:** this video is AI-generated, not a real customer review; switch on the platform's "AI-generated content" label when posting.

Mode C's self-score uses the 10 QA criteria below, plus 3 extra checks: product enters at about 40-60%; the 2-second hook follows the rules; not a single invented testimonial line.

## Output structure

File name: `video-script-[name]-[yyyy-mm-dd].md`, saved next to the project / client folder; say where it was saved.

```markdown
# Video script: [Product / campaign name]
Date created - Platform - Length - Funnel stage - Target customer - Content angle - Mode A/B/C
```

**Version A: [angle name / main hook]**

| Mark | Spoken line | Visual / action | On-screen text | Audio |
|---|---|---|---|---|
| 0-3 s | "[hook, verbatim]" | [shot: camera angle, subject, action] | [text shown] | [music / sound] |
| 3-10 s | "[problem]" | [transition: type + new scene] | [text] | |
| 10-20 s | "[solution]" | [demo, B-roll, close-up] | [text] | |
| 20-27 s | "[proof]" | [before/after, review, number on screen] | [result text] | |
| 27-30 s | "[call to action]" | [pointing, showing the link, back to the product] | "[large, clear CTA text]" | |

**Version B:** same structure, different angle or different hook.

**Compare the two versions:** hook type - main emotion - call to action - filming difficulty (easy / medium / hard) - best to test on (cold audience / warm audience).

## Filming guide

Equipment: a phone that films 4K - a tripod with phone clamp (substitute: a bookshelf) - ring light or softbox (substitute: window or natural light) - lavalier mic (substitute: phone mic in a quiet room) - editing software such as CapCut. (Types of equipment, not purchase recommendations.)

Check before filming: silence phone notifications - wipe the lens - check light, no backlight - test 5 seconds of audio and listen back - 9:16 frame - camera at eye level or slightly above - read the script twice before filming.

Filming styles: talking straight to camera (close-up: good for questions, education, reviews) - viewer POV (situations, experiences) - B-roll plus voice-over (demos, behind the scenes) - before/after (split screen or transition: proof, results) - green screen (analysis, commentary, comparisons).

**Handoff block for filming and editing** (put at the end of every script; without it the editor decides alone and drifts off-brand): background music (mood + tempo range + source) - lighting (type + direction) - camera angle - transitions (fast cut / slow-mo / zoom / none) - on-screen text (position + font + color) - subtitles (language + style) - wardrobe / props.

## Caption and hashtags

Caption: line 1 restates the video (125 characters or fewer) - line 2 adds value - line 3 call to action ("Save this to follow along", "Tag a friend who needs this") - hashtag block. 5-8 hashtags: trending 1-2 - industry/niche 2-3 - brand 1 - long-tail 1-2. Do not stuff 20-30 hashtags. For AI-generated video or an AI character: add a posting reminder to "switch on the platform's AI-generated content label", never write "customer bought", customer names or star counts; platforms change policy often, so the user should recheck the platform's policy page before posting for a client.

## Predicted score (Viral Score, a heuristic ranking, not a promise)

Score 5 factors, 1-5 points each: hook strength - saveability (tips, tutorials, recipes) - reason to share - pull to watch to the end (suspense / payoff) - comment bait. Total 20-25: high potential, suggest the user/client consider testing; 15-19: decent, A/B test then watch the first 24 hours; 10-14: fix the hook or CTA; under 10: rewrite. (Never suggest pouring ad money in; spending decisions belong to the user/client.)

## Self-score before delivery (QA, 10 criteria x 10 points, deliver only at 85/100 or higher)

1 Hook within 3 seconds (no self-introduction) - 2 Hook line 1 at 50 characters or fewer - 3 One single main idea - 4 At most 2 main points - 5 Spoken language - 6 Sentences of 15 words or fewer - 7 Specific CTA ("Message us now", "Comment [KEYWORD]", not "Learn more") - 8 Correct length - 9 Does not open with "I" - 10 Has a filming guide (angle, action, text). 95-100 deliver now - 85-94 deliverable, note improvements - 70-84 rework - under 70 rewrite.

**No empty praise:** attach evidence (a quoted line, a timestamp) to every high score; a table of all-high scores signals a reviewer who is too kind and must be redone with at least one real weakness named.

## Reviewing and polishing a script

When reviewing, editing or polishing an existing script, follow Part 2 of `references/craft-rules-and-review-template.md`: (1) check the books FIRST (total seconds match; every spoken line, text and ad claim carried into the prompt verbatim); if they fail, do not discuss quality yet; (2) each defect gets severity, evidence, smallest fix, and what must not be broken; (3) a taste-only defect never blocks, it is only recorded for the user to decide; (4) after every polish pass include a "Good lines that got deleted" section.

## Approval: three gates

| Gate | Who | When | What is checked |
|---|---|---|---|
| 1. Self-score | You (the writer) | Before submitting | QA 10 criteria at 85 or higher; read the whole script aloud |
| 2. Content approval | **The user** (and the client if needed) | Before shoot day | The 5 questions below |
| 3. Before filming | The person filming | Shoot day | Pre-shoot check + compare against the handoff block |

The user's five approval questions: (1) Does the hook have all 3 layers? With sound off, is the first 3 seconds still understandable? (2) Is there exactly one main idea (can it be retold in one sentence)? (3) Does the message match the funnel stage (awareness does not sell; closing needs a real offer)? (4) Is the call to action one concrete action? (5) Are the figures / claims real and sourced; does anything break platform policy or advertising law? Common rejection reasons: hook is a greeting or brand name - stuffing in 3 ideas - vague CTA - numbers without a source - writing prose instead of speech - missing visual direction.

## Reuse: one script, many outputs

Once a video performs, cut it up: a 60-90 minute livestream -> 5-10 clips of 30-60 seconds + quote cards + a blog post + an email - a long video / blog post -> a chain of ideas + an infographic + an explainer video + a newsletter - a case study (real, with consent) -> a long Facebook post + a carousel + a testimonial video. Do not post identically on several channels: change the hook and the length per channel, keep the main message. Posting schedule: `writing-content-calendar`; captions: `writing-caption`.

## Hand-offs

- Making video with AI from the script: `video-shotlist`, then the `video-shot-prompt` / `video-multi-shot-prompt` skills. Mode C product UGC scripts go to `video-ugc-prompt`; real product photos to use as references: `image-product-photo`.
- Brand voice: `writing-brand-voice`. Understanding the customer to write hooks that land: `writing-customer-persona`.
- Do not produce a separate editing brief; the handoff block at the end of the script is enough for the editor.

## Checklist

- [ ] Two A/B versions with different hooks
- [ ] Hook within the first 3 seconds, no self-introduction
- [ ] Every sentence 15 words or fewer, spoken language
- [ ] Visual / action direction for every time mark
- [ ] On-screen text for every part
- [ ] Specific, doable call to action (not "learn more")
- [ ] Length matches the platform
- [ ] Filming guide, caption, hashtags and predicted score included
- [ ] No copyrighted music in the script
- [ ] Content angle fits the funnel stage
- [ ] Each version has all 3 hook options (visual, spoken, text) with the reason for the choice
- [ ] With sound off, the first 3 seconds still make sense
- [ ] Clear beats, one point each, at most 3 body beats, each changing scene or angle
- [ ] Filming and editing handoff block included
- [ ] Passed gate 1 (self-score 85/100 or higher); gate 2 is the user's approval
- [ ] All figures / testimonials are real (or `[REAL DATA NEEDED]`); disclosure line present if sponsored or AI
- [ ] Mode C: product enters at about 40-60%, 2-second hook follows the rules, no invented testimonial patterns, "AI-generated content" posting line present
- [ ] State clearly: nothing has been posted; the user approves before it goes to the client or the crew

When done, say that this skill was used.

## Self-check before delivering

- Two A/B versions with different angles; each has a 3-layer hook (visual, spoken, text); with sound off the first 3 seconds still make sense.
- Every sentence is short (at most 15 words) with visual direction and on-screen text per time mark.
- Specific, doable CTA; length matches the platform; no copyrighted music.
- Figures and testimonials are real or `[REAL DATA NEEDED]`; cosmetics are not written like drugs and promise no results; no "used it for X weeks" or "bought N" lines for an AI character.
- Mode C (product UGC): product at about 40-60%, 2-second hook, Audio column holds no music, "AI-generated content" posting line present.
- Self-score of 85/100 or higher before delivering; say nothing has been posted and the user approves first.
- Scripts with scenes and dialogue: each scene changes one thing, dialogue does not repeat what the picture showed; the scoring table has evidence and at least one real weakness; a polished version has a "Good lines that got deleted" section.

## Examples

### Good 1
**User says:** "Write a 30-second TikTok script for the client's serum, filmed in the shop."
**Right result:** two A/B versions with different hook angles, each with a time-marked script, on-screen text, filming guide, caption, hashtags and a self-score. The voice describes how it feels to use; it never promises to treat skin conditions.

### Good 2
**User says:** "The spa owner wants a personal video, expert mode."
**Right result:** Mode B: a career story, an expert point of view, testimonials only when real, plus a disclosure line if it is a collaboration.

### Good 3
**User says:** "Write a 15-second unboxing script for the client's lipstick, an AI character opens the box."
**Right result:** Mode C, unboxing form: the hook is mid-action (tape half-slit), the lipstick appears around seconds 6-9, the reaction speaks about what is visible (the casing, the shade on the lips), audio lists only sound effects, and the end has the "AI-generated content" line. No "I've waited so long for this lipstick".

### Bad 1
**User says:** "Write a video script for my AI character Character A."
**Wrong:** using this skill for a faceless / AI character.
**Why it is wrong:** an AI character needs a voice-recorded script in that character's own voice; the right skill is `writing-creator-plan`.

## Credits

- Adapted from `script-video` in minhnv0807/ai-business-skills (MIT license): the hook types, time structure, beat approach, modes A/B, QA scoring and approval gates.
- `references/craft-rules-and-review-template.md` takes ideas from zenstory-ai/drama-skills and A-cat-with-carrots/OnlyShot (both MIT); the text is rewritten, not copied. Mode C and the testimonial rules are original additions.
