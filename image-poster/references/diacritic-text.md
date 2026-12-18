# Accented and non-Latin text on images

AI image models often drop or swap diacritics. Vietnamese (stacked tone marks plus hooks and circumflexes)
is the hardest common case and is used for the examples below; the same reasoning applies to French,
Polish, Turkish, Czech, Arabic vowel marks and so on. Treat the confidence levels below as precautions,
not measurements. If you run a real test, append the result (date, model, what passed or failed) at the
bottom of your own copy of this file.

## 1. Common failures (check word by word)

| Failure | Wrong example | Right |
|---|---|---|
| dropped tone mark | "Uu dai" for "Ưu đãi" | "Ưu đãi" |
| swapped tone mark | "ngã" becomes "ngả" | as in the table |
| circumflex, hook or breve (â ê ô ă ơ ư) replaced by the bare letter | "Mới" becomes "Moi" | "Mới" |
| barred d (đ) becomes d | "Đặc biệt" becomes "Dặc biệt" | "Đặc biệt" |
| stacked marks on capitals (Ế, Ộ, Ữ, Ặ, Ầ) distorted or lost | "ƯỚC" becomes "UOC" | "ƯỚC" |
| mark drifts onto the neighbouring letter | mark on the wrong vowel | mark on the correct vowel |
| extra mark or invented letter | "ngày" becomes "ngầy" | as in the table |
| repeated or missing whole word | a word missing mid-sentence | complete |
| look-alike pseudo-characters | fake glyphs that are not letters | real letters |
| another script bleeds in (Thai, Korean) | | only the language in the table |

Short proper names and place names fail more often than ordinary sentences, because the model has no
context to repair them: proofread names of people, streets and brands extra carefully.

## 2. Three text paths by risk

| Difficulty of the text | Path |
|---|---|
| **Low**: short headline (about 1-4 words), few stacked marks, no numbers | **A**: AI prints directly (try it, check closely, switch to B/C on failure) |
| **Medium**: 5-12 words, or stacked marks, or several text blocks | **B**: two steps (scene with a calm zone, then fill in the text), or C |
| **High**: long sentences, paragraphs, price lists, phone numbers, addresses, promo conditions, legal text, Japanese/Korean/Chinese | **C**: the user composites in Photoshop, Canva or Figma |

Default advice: accented text of medium difficulty or more goes to C, or to B with a per-character check.
Explain it plainly: "AI draws letters like it draws pictures, so it drops marks; layout software sets
letters exactly."

**Path B (two steps):**
1. Build the scene with a calm zone that belongs to the scene (calm-zone wording, AVOID group 6) and add
   "no text, no letters, no pseudo-text anywhere".
2. The user approves the scene. Then step two: use the approved scene as the only reference image, fill in
   the text with a text-strong model (see the model table in SKILL.md) and say to keep everything else.
   One confirmation per step.
3. Check word by word as in `text-on-image.md` section 5. If wrong, fix once; if still wrong, the user
   composites by hand.

**Path C (composite by hand):** deliver the approved background; a copyable verbatim text table;
suggestions for font, relative sizes, colours and positions by zone (percentages of the frame); and
export advice. You do not run the user's software unless they have connected it and asked.

## 3. Fonts for hand compositing (and for describing type in prompts)

The font must cover the language fully.

- Google Fonts lets you filter families by language (for example "Vietnamese"); families such as Be
  Vietnam Pro, Noto Sans, Noto Serif, Roboto, Inter, Manrope, Lora, Source Serif and Playfair Display
  cover Vietnamese, but verify the exact weights you intend to use.
- For fonts outside a verified list (paid or client fonts), type a diacritic stress test before using it,
  for example "Đặng Thị Ngọc Hân", "Ưu đãi đặc biệt", "Ấm áp mùa Tết".
- If the client has its own font, ask for the file and run the stress test; if marks are missing, tell the
  user and propose the nearest family that covers them.

## 4. Prompt wording when the AI prints accented text (path A and step 2 of B)

```
Render these Vietnamese lines exactly, character for character, with every tone mark and every
diacritic (â, ê, ô, ă, ơ, ư, đ and the marks ́ ̀ ̉ ̃ ̣) kept and placed on the correct vowel:
T1: "<exact Vietnamese text>"
Do not drop, add, move or swap any mark. Do not translate. Do not add any other text.
```

Adapt the list of marks to the language. Add to AVOID: `no missing or swapped diacritics, no letters
replaced by look-alike characters, no invented words`.

Tip: keep a private checklist that spells out the accented words syllable by syllable ("Ưu - đãi - đặc -
biệt") so no mark is skipped while proofreading; keep it out of the prompt.

## 5. A standard test (optional)

To learn how well the current model prints accented text, propose ONE test image with a price: a simple
background and three lines such as "Đặng Thị Ngọc Hân" / "Ưu đãi đặc biệt" / "Ấm áp mùa Tết 2027" (test
text, not client text), ratio 4:5 or 3:4. Check every mark. Run it once per model to compare, each with its
own confirmation. Record the results so future decisions rest on measurements.
