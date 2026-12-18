# Four directions, the user chooses: detailed process

Current method:

1. House rules sit above everything.
2. You (the main agent) think up **four clearly different art directions**; an industry lookup may advise.
3. You **hand-build one static draft per direction** (no sub-agents, no automated checkers).
4. The user sees four images and picks one, optionally blending.
5. You build the chosen direction as **one** full HTML page (motion, mobile), the user reviews.
6. A polish/audit pass turns it into the final deliverable.

Why: choosing a direction from images is enough. Four full HTML pages plus four rounds of checks is wasted effort on three pages that get discarded. Keep telling the user honestly that the drafts are rough, desktop-only, unchecked.

## 1. Folder layout

```
<project>/
  brief/                  shared brief (steps 1-3)
    BRIEF.md              brief, fact table, "unique to this client" inventory, Needed from the client
    hints.md              industry-lookup hints (optional) and "examples seen"
    DIRECTIONS.md         the four direction sheets
    img/, logo/, ...      the client's real material (photos, logo, guidelines)
  drafts/                 four hand-built drafts
    direction-1-<name>.html   static page written by hand, only for screenshots
    direction-1-<name>.png    1440px screenshot: what the user looks at
    ... (2, 3, 4)
  final/                  the real page for the chosen direction, later polished
    index.html, NOTES.md, shots/1440.png, shots/390.png
```

`<name>` is a short ASCII name. Drafts use the client's images through relative paths to `../brief/img/` (don't copy). A new round goes in `drafts-round-2/`, etc. `final/` must stand alone: copy the images it uses into it.

If the project already uses a framework (Next.js, a CMS), drafts and the first real page are still static HTML; port into the framework after the final is approved.

## 2. The shared brief (BRIEF.md), in this order

1. **Page language** (decides fonts and themes).
2. **Kind of job:** new public page, full redesign, or app screen.
3. **Page type** (software / product / service / place...).
4. **What is sold, who looks, ONE primary action.**
5. **End goal in one sentence.**
6. **Fact table:** every fact supplied (name, products, prices, benefits in the client's exact words, address, hours, genuine testimonials, certificates). Drafts and the real page may use only these.
7. **Unique inventory:** 8-12 things only this client has (name and its meaning, place, numbers in the brief, constraints, materials, habits, printed matter of their world). True ones only.
8. **Guidelines:** colours, fonts, logo.
9. **Material:** the images and logos in `brief/` and the rights to use them.
10. **Needed from the client:** what is missing. Drafts and the final page must not fill these in.
11. **Network permission:** what may be fetched.
12. **Any controlled session rules** (they win).
For app screens also: a shared sample dataset (`brief/data.json`) and the main question the screen answers.

## 3. Thinking up four directions

You do this yourself in the main session, so one mind makes all four *different on purpose*.

**Before:** re-read the brief (especially the unique inventory) and any hints; **open the client's real photos and look at them**; optionally browse 5-10 real sites in the same industry, in a curated gallery, for craft level only (record what you learned in your own words, link and takeaway; never copy text, logos, images or exact colours, never reproduce one design; the direction sheet names the style, not a reference site). Do not use random generators to choose.

**Rules:**

1. Four directions differ in **colour, type and layout**. Alike on two of the three means a redundant direction.
2. Each comes from the client: trade, product, audience, photos. One sentence "why it suits this client", or drop it.
3. The first screen shows the client's strongest real asset. Clever ideas (hanging tags, outfit swappers, stacked file cards) may only be used if they make the real thing stand out more, not replace it. Portraits, mascots, icons don't occupy the first screen if the client has stronger work.
4. Name the style honestly (see `style-directions.md`): a direction using a named style keeps its required signs, and two directions never use neighbouring styles.
5. Type: pick by feeling of the direction; for diacritic-heavy languages only fonts that cover them.
6. Brand guidelines win: differ by layout, image use, rhythm, colour blocking and motion.
7. Every direction must be drawable as a still. If a direction depends on motion or hover, design a frame showing it mid-state.
8. No blending of a direction with a third-party set in this route.

**Direction sheet** (`DIRECTIONS.md`, one section per direction; concise, a note to yourself, the user sees images not this):

```
## Direction {n}: "{short evocative name}" (image: drafts/direction-{n}-{name}.png)
One-line idea:
Why it suits the client:
Colour: background #.., text #.., secondary text #.., accent #.. (one accent, used sparingly), rules/bands #..
        (or describe the zone: light or dark, warm or cool, accent family)
Type: {heading font} (role, size, style) + {body font}; diacritics covered: yes / n.a.
First screen: what dominates, where text sits, which image
Layout by section: {section 1: ...; section 2: ...; contact: ...}
Feel and motion: {...}; always with a reduced-motion version
Differs from the others in: colour {..}, type {..}, layout {..}. Must not drift toward: {other direction}
Left open until the real page: {what this sheet deliberately leaves undecided}
```

## 4. Four drafts

A draft is a hand-written static HTML page screenshotted to an image; its only purpose is to let the user *see* and choose. Make them quickly and put effort into the **look**: first screen, layout, colour, type, image treatment, rhythm.

1. Write four files yourself, one by one, from each sheet. Plain HTML + inline CSS.
2. Each: home page (or main screen), desktop 1440, long enough to show the first screen and main sections. For long repeating content (lists, many chapters) a few items are enough; say so.
3. Not yet: motion, hover, mobile, scripts, states. If a direction lives on motion/hover, draw one section already open and tell the user.
4. House rules still apply: real facts and images only (gaps stay blank), correct glyphs, brand guidelines.
5. Fonts: use fonts already on the machine or that the user allowed to be downloaded; otherwise use the closest system font and write "the real font will be ...".
6. Screenshot each one by one (do not run four browsers at once); delete temporary browser profiles afterwards.
7. **Look at each image** before sending: fix broken drafts (overflow, missing image, overlapping text, wrong diacritics, leftover placeholder text); compare with the sheet; place the four side by side: if two are alike, redo one.

**Presenting to the user:** send the four images (clickable paths) with: one short table (name, idea, when it fits); real strengths and weaknesses of each (heavy images, long on mobile, needs a different solution without hover, easy or hard to build in their stack); a sentence saying these are **rough drafts you built yourself** (desktop only, no motion, unchecked); the question: pick one, blend ("D but with A's big tiles"), or another round. Don't rank unless asked.

## 5. Blending (only if the user asks)

1. Write the blend into `final/BLEND.md` (chosen direction, what is borrowed from which).
2. Blend while building the real page, in the chosen direction's system; borrowed parts are rewritten with its colour, type and spacing unless the user explicitly wants the other direction's.
3. If two parts clash, ask one question with your recommendation.
4. If the blend is big and hard to picture, build a quick fifth draft image first.

## 6. Building the real page

One version, in `final/`. Write the user's choice into `final/NOTES.md` first. Do not change direction.

- All sections and items, mobile (390) and in-between widths, an alternative to hover on touch, motion following `motion-rules.md` and always a reduced-motion version, keyboard support, 44px targets, states for buttons and links; check each component against `component-pitfalls.md`.
- Use the installed build framework (if any) or hand-write; the draft's code is a fine starting point.
- Run a quick pass of automated checks once; fix only what breaks the page (overflow, clipped or covered text, missing images/fonts, unusable buttons or menu, leftover placeholder text, invented facts); log the rest as "to fix in polish". Open screenshots at 1440 and 390 and compare to the chosen draft.
- Multi-page site: build only the home page first. Other pages after the home page has been polished.
- Tell the user what motion exists, how mobile works, that it only passed a quick check, and what you haven't tested by hand.

## 6b. Two-level checking

| Level | When | What | What to fix |
|---|---|---|---|
| 1. Quick | Real page just built, before the user looks | Fast automated pass at desktop and mobile, screenshots | Only what breaks the page. Max two runs. |
| 2. Final | After the user approves the real page | Full pass: all widths, performance, all component states, claims check | Every technical item |

Drafts get neither level (you only look at the images).

## 7. Polish (after approval)

Polish `final/` while **keeping identity**: do not change the direction, main layout, palette or fonts of the chosen direction; changing them is a redesign and needs the user's yes. Never remove content or features without asking.

0. List the components on the page and check each against its row in `component-pitfalls.md`.
1. Before screenshots; run detectors you have; optional second opinion from another set's linter (its findings are advice unless truly technical).
2. Critique by eye first, then read tool output.
3. Fix the "to fix in polish" list and every mandatory technical item (keyboard, labels, alt, meta, speed, tap size).
4. Polish in order: blockers, missing states, flow and responsive, imagery, code cleanup. Then harden (long text, longer translations, empty fields, network failure, double submission), typography, button/label wording, motion (`motion-rules.md`), empty states (`empty-states.md`).
5. Final review against the checklist; re-run the full check; after-screenshots next to before-screenshots. At most three rounds; if technical items remain, say which.
6. Multi-page: build remaining pages from the polished home's tokens (colours, type, spacing, nav, footer), each checked.
7. Add a "Polish" section to `NOTES.md`: what changed, why, what remains.

## 8. Clean-up and report

- If the final contains stamps/config folders of a third-party set, ask before removing them.
- Delete temporary browser profiles. **Do not delete** drafts or the brief without asking; ask: keep for comparison or move to the trash.
- Report per `SKILL.md` section 9, adding: which direction and what was blended; what polish changed (before/after); final check results and other pages; time per phase if asked.

## 9. Optional: one version per installed set

Only when the user explicitly says "run all four sets" or "each set builds a version". Warn that it is slower and costs more. Pair each direction with the set best suited (editorial/grid/strong hero -> a layout-oriented set; tidy system with motion -> a build-framework set; atmosphere or a named theme -> Hallmark; detail and states -> Impeccable). Each build uses the sheet instead of its own direction picker; each is quick-checked; compare side by side; then the chosen one is polished. Never switch to this on your own.
