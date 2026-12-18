# Type and fonts (stage 7, and the Type page of the fast route)

Type decides much of whether a brand looks expensive or cheap, young or old, and is the first place an identity "made by a machine" shows. This stage chooses a font pair for the buyer, checks diacritics, downloads fonts (ask first), and builds the brand's own type pages.

## 1. Fonts the client already has

- The user supplies `.otf/.ttf/.woff/.woff2` files: inspect the family name, weights, variable axes and character coverage (does it cover the needed diacritics?); record it as the official font; use it in HTML/SVG; tell the user that recipients must install the font to open editable files correctly.
- **Do not redistribute** a font file the client bought (do not bundle it in the delivery) until the user confirms the license allows it.
- The client has only the name of a paid font and no file: record the name as the rule, propose a replacement or a free companion, and **never say** the replacement is the original.
- Identifying a font from a screenshot: write only "looks like" until a file or original information exists.

## 2. Choose by buyer, then by list

1. **Who reads, and where** (from `audience.md`): children learning to read and people over about 45 need larger type, open letterforms, easily told-apart characters, strong contrast; hairline serifs and condensed or thin faces fail at body size. Teens watching vertical video need heavy, large type readable in a second. Test at the brand's hardest size: a sign across the street, a handheld label, a 6 pt ingredient panel, a 40 px avatar.
2. **Language:** every font must cover every character the brand uses. For languages with stacked diacritics (Vietnamese), check the font's character coverage **and** look at a real sample line rendered in that font (e.g. "Đặng Thị Ngọc Hân", "Ưu đãi đặc biệt"). Some popular display fonts lack the Vietnamese character set.
3. **Character:** the three character words from the audience reading → which pairing feels like that; if two pairs fit, take the less expected one.
4. **Not the industry default:** if competitors (stage 2) all use the same type style, that style is the industry's wallpaper; choose it only if the brand does it clearly better.
5. If the brand already has a font, keep it.

What research says (unverified; check before quoting): people attribute personality to fonts fairly consistently, and a font that matches the message is seen as fitting; round strokes read friendly, angular read hard and serious; handwriting reads human, good for warm products and bad for functional ones; capitals read powerful and premium, lowercase friendly. Finer craft rules (bold is loud, condensed is urgent, high stroke contrast is elegant, italic is fast, mono is technical) are trade conventions: useful, shared, unproven, and drift with fashion. Most research uses Latin text and Western readers; for other markets look at what that market considers elegant, young, authoritative. For legibility, size, contrast and spacing matter far more than serif vs sans.

Order of decision: hard limits of the eye and the medium → what the buyer expects in the industry → distance from competitors → set the brand name in the font and look.

## 3. Starter pairs (verify before use)

Starter suggestions that are widely available on Google Fonts. **Before using any of them, verify the license (most are SIL Open Font License, which allows commercial use in print, web and logos) on the font's download page, and verify the needed character set** (for Vietnamese: the "vietnamese" subset exists and renders a sample line correctly). Record the license on the Fonts page. "Reader" is a starting judgment; test with real buyers.

| # | Name | Heading + body (+ mono) | Feeling (and why) | Fits | Reader | Use it right |
|---|---|---|---|---|---|---|
| 1 | Atelier | Playfair + Hanken Grotesk | quiet, expensive through high stroke contrast and large size | fashion, jewelry, perfume | 25+; headings only from 40 px | use the newer Playfair with optical size axis |
| 2 | Garden | Fraunces + Hanken Grotesk | soft, warm, slightly odd through round heavy strokes | skincare, food, ceramics, care | all ages; easy for older adults | set the softness/wonk axes once and use them identically everywhere; italic at most one line |
| 3 | Reader | Newsreader + Hanken Grotesk | calm, educated, trustworthy | beauty, care, clinics | 30+; very readable | Newsreader can carry body text too; then sans only for labels, prices, buttons |
| 4 | Press | League Gothic + Source Serif 4 | poster, loud | restaurants, coffee, events | 18-40 | all-caps, very large, tight headings; everything else quiet serif |
| 5 | Workshop | Big Shoulders + Hanken Grotesk | industrial, blunt | sport, tools, gyms | 16-40 | heavy caps in one or two sizes; flat color, hard corners |
| 6 | Gauge | Archivo (one family) | one family, many widths | streetwear, music | 14-30 | contrast comes from width: headings clearly narrow or wide, body at 100%; pick one width and keep it |
| 7 | Stretch | Anybody + Mona Sans | big, elastic, playful | young brands, music | 13-25 | very wide or very narrow, never in between |
| 8 | Office | Geist + Geist Mono | precise, plain | studios, tech | 22-45; holds at small sizes | one family two weights; drama from size and tight spacing; mono for specs |
| 9 | Crafted | Bricolage Grotesque (one family) | odd, handmade quality | food, lifestyle, small workshops | 18-40 | detail shows at large size; vary weight and width instead of a second family |
| 10 | Neighbour | Literata + Familjen Grotesk | bookish, friendly | local services, bakeries, schools | 30+; kind to aging eyes | |
| 11 | Salon | Cormorant Garamond + Mona Sans | delicate beside technical | fashion studios, flowers, interiors | 28+; headings from 48 px | Cormorant is drawn for large sizes: use it larger than you think |
| 12 | Broadcast | Unbounded + Onest + JetBrains Mono | wide, numeric, loud | launches, tech, events | 13-28 | Unbounded is very wide: short headings, 2-3 words per line |
| 13 | Beauty parlour | Playfair + Onest | classic, sharp | beauty, salons, hotels | 25+ | |
| 14 | Estate | Noto Serif Display + Be Vietnam Pro | thin strokes, large size, slightly narrow | jewelry, hotels | 30+; headings from 40 px | |
| 15 | News | Be Vietnam Pro + Newsreader | direct, much to say | media, local businesses | 25+ | Be Vietnam Pro is drawn for Vietnamese so accents sit well |

If a pair's main family lacks a script the brand needs, replace it; do not ship a pair whose fallback silently swaps accented letters into another font.

**Downloading fonts** (ask the user first; say from where): from Google Fonts, fetch the **vietnamese** subset as well when the brand uses it (Google splits fonts into subsets; taking only latin and latin-ext makes letters like ạ, ế, ữ fall back to another font). Keep the license file beside each downloaded family; if no license is found, do not redistribute the font file.

## 4. Do not reach for habit

Inter, Roboto, Open Sans, Lato, Poppins, Montserrat, Space Grotesk, Bebas Neue, Oswald, Playfair Display, an italic serif word inside a sans heading: all good fonts, but on a new brand they often read as "nobody chose this". Not forbidden: if chosen, choose deliberately (width, optical size, weight, case) and record why. For books with accented languages, diacritics support and the client's guidelines decide, not this list.

**Paid fonts** common in praised identities (GT America, Söhne, Neue Haas Grotesk, Canela, Editorial New, Graphik, Apercu, Suisse, ABC Diatype and similar): do not use unless the user has the license and supplies the file.

## 5. Pairing rules

- Contrast or kinship, not "almost the same": serif with sans, condensed with normal, or one family in two clearly different builds. Two similar sans side by side look like a mistake.
- The heading font has personality and appears little; the body font is quiet and everywhere.
- Two families, three if a mono is used. Mono only for data: labels, sizes, prices, dates.
- At most three or four weights.

## 6. Building the type (rules printed on the "Type in use" page)

- **Size contrast is design:** the main heading is at least 3x the body size, often 6-10x.
- **Body:** screens 16-20 px; print 9-11 pt; line height about 1.5 (1.4 for large sans, 1.6 for small serif); 45-75 characters per line. For people over about 45 or under about 9: one or two steps larger, no thin strokes at small size. Languages with stacked diacritics: test headings with line height under 1.0 using a sentence full of accents.
- **Headings:** line height shrinks as size grows (about 1.2 at 24-32 px; 1.05 at 40-64 px; 0.85-1.0 above, but test accented text first); letter-spacing tightens as size grows (0 to about −0.03em).
- **Small caps / all caps:** tracking 0.05-0.12em; large condensed caps tight. Do not track lowercase.
- **Italic and script:** for one heading, one emphasized phrase or a signature. Elegance comes from space, contrast and restraint more than from italics.
- **Numbers:** prices and tables use tabular, right-aligned numerals. Punctuation: curly quotes, en dash for ranges, a real ellipsis.

## 7. What the book prints

- **Fonts page:** each family with its name and role; weights used; alphabet and numerals (plus a line of accented text); license in one line; fallback fonts (same-width style: Georgia for serif, Arial or a system font for sans). The big specimen is **a word of the brand**, not "Aa".
- **Type in use page:** one real layout in the brand's own type, and one line per level (heading, lead, body, label): family, weight, case, tracking, leading. A specimen without numbers cannot be followed.
- Two pairing mistakes written as "never" lines (thin serifs: "never below 40 px"; condensed caps: "never for paragraphs").
- Sample numbers: pattern numerals (0123456789, one size, one date). Prices only if the user supplies them.

## 8. Present and approve

Build the Fonts and Type-in-use pages with real text (the brand name, a real heading for this buyer, a real product name), and show them together with the Shapes page (the two are judged together). Two lines: why this pair for this reader. Approve / needs changes. If the user wants "something else", offer 2 pairs of a **different kind**, each set with the brand name, never a list of font names.

Editing-file caveats: PPTX does not reliably embed custom fonts; SVG with live text needs the font installed, while outlined text can no longer be edited; HTML/CSS can self-contain open-license fonts; importing PPTX/SVG into Canva or Figma can shift layout. State these when delivering.
