# Using a style cookbook (style.json collections) when writing poster prompts

A "style cookbook" is a collection of style recipes, each stored as a `style.json` file: for one poster
look it records layout, type treatment, palette, image treatment and what to avoid. This guide works with
any cookbook of that shape. It was written around the **AI Visual Prompt Cookbook** (about 359 styles).

**You must obtain the cookbook yourself; it is not bundled with this skill.** See Credits below for the
repository, author and licences. If no cookbook is available, skip this file and use
`poster-styles.md`.

In plain words: each file is a "recipe" for a kind of poster. Read the recipe, take its **look and
mood**, then rewrite it into this skill's prompt template. The **text** still follows this skill's rules,
not the recipe's.

## 1. Order of work

1. **Browse the index.** Use the cookbook's catalog (for example `docs/CATALOG.md` or `data/catalog.json`)
   to filter by industry and feel. Pick 2-4 candidates. If you keep your own notes on which styles keep
   accented text safe, use them: styles that rely on cropped, warped or heavily stacked letters are risky
   for long or accented text.
2. **Let the user look before choosing.** Give the user the style names and, if the cookbook has an online
   gallery, tell them where to look. Ask them to choose among 2-4 options, recommending one, each with one
   line on what it gains and loses. Preview images are for viewing only: **do not download them and do not
   use them as reference images** (their licence does not cover reuse).
3. **Open the chosen style.json.** Read in this order:
   - `style_summary` and `style_fidelity_anchors` (lines tagged `[CORE]` must be kept; lines tagged
     `[FLEX]` may change);
   - `composition` (portrait and landscape layouts), `color_palette` (colour codes), `image_treatment` or
     `photographic_direction` (grain, print, light);
   - `typography` (only to learn letter shapes, see section 3);
   - `design_rules`, `do`, `avoid`, `negative_prompt`;
   - `environment_variables` (the variables to fill in) and `examples` (example fills);
   - `source_content_to_avoid` (things from the original images that must not be copied).
4. **Fill the variables with the client's content.** Each variable in `environment_variables` (for
   example `SUBJECT`, `LOCATION`, `ACCENT`, `DIRECTION`) takes information from the user. Never copy the
   content of `examples` onto a client image: those are fictional events and products used for
   illustration.
5. **Merge into the house template** (section 2). Never paste the recipe's `prompt_template` or the raw
   JSON into the image model.
6. **Continue with the normal `text-heavy-poster` workflow:** text table, text path A/B/C, four-part
   presentation, confirmation, text check at 2K before any 4K upscale.

## 2. Merging a recipe into the template

| Template block | Take from style.json | Notes |
|---|---|---|
| `[FORMAT]` | the image type plus the ratio the user needs; the "compose natively, recompose rather than crop" idea in `composition` | ratio follows placement (`aspect-ratios.md`), not the recipe's original ratio |
| `[REFERENCE ROLES]` | nothing | reference images are only the client's product photos, logos and people. Never attach the cookbook's sample images |
| `[SCENE / VISUAL]` | `style_summary`, the `[CORE]` lines of `style_fidelity_anchors`, `image_treatment` / `photographic_direction`, filled variables (`SUBJECT`, `LOCATION`...) | rewrite into descriptive sentences, keep every `[CORE]` sign; adjust `[FLEX]` lines to the client |
| `[LAYOUT BY ZONE]` | `composition` (portrait / landscape) | convert to the zone language: top band, centre block, bottom band, 6% safe margin; state which T-code sits in which zone |
| `[TEXT TO RENDER]` | **nothing** | copy only from the user's text table (T1, T2...) verbatim |
| `[TYPOGRAPHY STYLE]` | `typography` (letter shape: serif or not, condensed, heavy, case) | describe shapes only; drop traits that damage diacritics (section 3) |
| `[COLOR PALETTE]` | `color_palette` | if the client has brand hex codes, the client wins; the recipe only suggests proportions and roles of colours |
| `[AVOID]` | `avoid`, `negative_prompt`, the ideas in `source_content_to_avoid` | merge with the AVOID block in `poster-types.md`, drop repeated ideas and every real name left in |

Opening sentence for the scene block (adapt):

```
[SCENE / VISUAL] Visual system: <one-line paraphrase of style_summary>. Keep these essentials: <CORE anchors, rewritten>.
Adapt freely: <FLEX anchors applied to this client's subject>. Treatment: <image_treatment, rewritten>.
```

## 3. Text rules: this skill beats the recipe

Many recipes say "render the main text verbatim", "huge cropped headline", "letters hidden behind the
subject", "warped / stacked / interlocking letters". They were written for short Latin text. Therefore:

1. **Text comes only from the user's text table**, verbatim, in quotation marks. Do not add the recipe's
   extra text (secondary lines, repeated words, decorative codes, fake dates) unless the user supplied it.
2. **Choose the text path by this skill's rules**, not the recipe's. If you keep a per-style note of how
   safe a style is for your script:
   - **Good**: path A is allowed for short text (1-4 words) with few stacked marks; still check every
     mark.
   - **Cautious**: default to path B (AI draws a background with a text zone, text added in step 2) or C.
   - **Poor**: path C (the user composites in Photoshop, Canva or Figma). Keep the style in the picture;
     in the prompt write "no text, no letters, no pseudo-text anywhere" and leave the text zone as part
     of the scene.
3. **Drop devices that destroy marks** when the AI prints accented text: letters cropped by the frame
   edge, covered by a person, overlapping, bent on a circle, strongly perspective-warped, ultra-condensed
   with tight line spacing (marks collide with the line above), graffiti, blackletter, hand lettering. To
   keep a "giant type" feel, keep the letters large but whole, horizontal and with space between lines.
4. **Recipes with a title in Chinese characters or kana**: swap in the text from the user's table and use
   path C.
5. **Fonts for hand compositing:** pick families that fully cover the language (see
   `diacritic-text.md` section 3) and are closest to the recipe's `typography` shape (for example a bold
   condensed sans, a high-contrast serif).

## 4. No real people, no real brands

- Do not name artists, celebrities, athletes, copyrighted characters, magazines, brands, teams or
  leagues in prompts. Describe by technical traits.
- Some cookbooks scrub real names from their JSON fields; if any remain, replace them with generic
  wording when merging into `[AVOID]` ("no real brand logos, no real team crests, no recognizable
  celebrity likeness").
- If a recipe was built on a real campaign (shoes, soft drinks, fast food): take only the visual
  structure; do not copy slogans, identity colours or the brand's logo.

## 5. Credit the source

The `style.json` content of the AI Visual Prompt Cookbook is licensed CC BY 4.0: you may use and adapt it,
including commercially, but **must give credit and say you changed it**.

- Credit once in your project notes: "AI Visual Prompt Cookbook, @VigoCreativeAI (VigoZhao), CC BY 4.0,
  adapted (rewritten into our template)".
- You do not have to print the credit on delivered images (the image is the model's output, not a copy of
  the recipe text). If you republish the recipes themselves (share, sell, put in a course), include the
  credit line.
- The cookbook's preview images are not under that licence: do not download or republish them.

## 6. Self-check when using a recipe

- The user saw the style names and chose among options; no preview images were downloaded.
- The prompt follows the house template; no raw JSON pasted; all `[CORE]` lines kept.
- Text only from the text table; text path chosen by this skill; mark-destroying devices removed.
- No real people, brands, magazines, teams or leagues in the prompt (including inside `[AVOID]`).
- Client colours beat recipe colours; ratio follows the placement.
- You tell the user which style folder you used ("used the `<style-folder>` recipe from the cookbook").

## Credits

- **AI Visual Prompt Cookbook** by VigoZhao / @VigoCreativeAI, https://github.com/VigoZhao/AI-Visual-Prompt-Cookbook
  . Code, scripts and documentation: MIT License. `style.json` prompt content: CC BY 4.0
  (https://creativecommons.org/licenses/by/4.0/). Preview images are visual references only. The cookbook
  is not included in this skill; obtain it from the repository above and follow its licence.
- This guide is original writing for using such a cookbook; it contains none of the cookbook's content.
