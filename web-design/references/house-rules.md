# House rules

These rules beat any third-party design set's preferences. If a set criticizes something a rule requires, ignore the criticism.

## 1. Fonts must cover the page language

- Set the correct `lang` on `<html>`.
- **English / plain Latin pages:** any Latin font works.
- **Languages with additional diacritics (French, German, Spanish, Vietnamese, ...):** look at accented glyphs in a screenshot before showing the user.
- **Heavily stacked diacritics (e.g. Vietnamese):** use only font families that really ship the Vietnamese subset (check the font's published language support; Google Fonts metadata lists it). Put one stress line on the draft, such as a name with stacked marks and an uppercase line with `Ắ Ể Ỗ Ự`, to see the real marks. Avoid copying font-subsetting snippets that cut the range to basic Latin (`unicode-range: U+0020-007F`). Do not use `text-box: trim-both cap alphabetic` on accented capitals without testing; test any tight heading line-height below 1.0 with a stacked-mark sample.
- **Non-Latin scripts (CJK, Arabic, Indic...):** check coverage explicitly and ask the user which fonts they accept.
- Decorative or display fonts (script, hand-lettered, stencil) are the usual failures: type the stress line before choosing one.
- Lists of "overused fonts" in design sets do not apply when glyph coverage or the client's guideline decides.

## 2. Brand guidelines and the brief win

If the client has colours, fonts and a logo, use exactly those. Directions then differ by layout, imagery, rhythm, motion. A set that calls a client's font or colour "overused" is ignored. Where the brief is explicit, do exactly that; choose freely only where it is silent.

## 3. Never invent facts

- Prices, benefits, ingredients, statistics, testimonials, client logos, awards, opening hours, addresses: only from what the user or client supplied.
- Missing: do not fill in "to look good". Outside a controlled session, leave it out and list it under **Needed from the client** in the report. (If a session's own rule requires placeholders, use a visible marker such as `[Evidence needed: ...]`.)
- This overrides design-set habits such as "assumed price/hours", "sample details", "plainly fictional praise", or "write your own demo content".
- Only exception: **app screens** may use sample data if it is clearly labelled as sample in the delivery and in the report. No "Acme", "John Doe" or lorem ipsum.
- Cosmetics / health-adjacent: never describe products as if they were medicine and never promise results.
- A real client's real address and phone number are fine; tell the checker to allow them and note that those checks were waived for this reason.

## 4. Non-English text and English-only linters

Copy linters that look for English clichés will not catch bad copy in other languages. Run them anyway, but also review copy yourself. Word-count limits from design sets are advice for other languages; the hard rule is that nothing overflows or breaks.

## 5. Do not edit third-party kit files

If you use an installed set, do not modify its shipped assets, scripts or references. Put overrides in your own files. English text that a kit generates itself (e.g. "Open now", "Sending") cannot be translated by editing the kit; change it via markup if possible, otherwise do not use that feature on non-English pages and say so.

## 6. Irreversible actions need a yes

Overwriting a live page, deleting, publishing, using credit-spending tools to generate images, removing features or content from an old page, adding outside libraries, changing device settings. List in `SKILL.md` section 8.

## 7. Network downloads

Allowed after one up-front question covering the whole job: photos, fonts, icons. Always download to disk (no hotlinking), and list sources and licenses in the report. Inside a restricted session whose own rules forbid network use, do not fetch anything: fonts must be local files.

## 8. Stand-in photos

Another person's photo standing in for the client's own is forbidden for cosmetics and product photography, in every tool. For other jobs it is allowed only when downloaded locally with source and license recorded. Do not create cosmetic product photos with AI.

## 9. Safe symbols

Do not use rising-sun rays or any militaristic or hateful iconography as decoration.

## 10. Claims and wording

Marketing claims are checked against local law (`claims-check.md`). Reference-site wording is never reused (same file).

## 11. Ask thoroughly before building

The user's preference to be asked first beats "decide yourself, don't ask" and "finish the job" instructions from third-party sets: ask the section-2 questions before building.

## 12. Mandatory vs advice

Technical items (usability, overflow, contrast, accessibility, truthful facts, correct glyphs) are mandatory. Taste items (grid habits, section heights, button styles) are advice. See `SKILL.md` section 6.

## 13. Conflict order

When rules disagree, the order from highest to lowest is:

1. The hard rules of any controlled session the user is in.
2. These house rules.
3. The client's brief and brand guidelines.
4. The user's working preferences (ask thoroughly, confirm irreversible actions, plain language).
5. Mandatory technical checks (beat any draft or taste).
6. In the four-draft route: the chosen draft and its sheet beat any set's taste (colour, type, hero, layout). During polish, keep the chosen direction's identity.
7. For one-version builds: ideas, direction, layout, hero, image placement, margins from a layout-oriented set; copy, colour, type, imagery, icons, motion, framework and checks from a build-framework set; review/polish of existing UI from a polish set; if the user names one set, that set. A lookup-table set (Pro Max) owns no area: its tables are advice, its technical rules follow section 6.

## 14. Cosmetics (provisional guidance)

No design set ships a cosmetics category. Tentatively: use the "physical product" page type; for style hints treat nearby industry rows (beauty/spa, luxury brand, e-commerce) as reference only; an editorial genre with photographic layout suits when real photography exists. Record the user's decision once they choose.
