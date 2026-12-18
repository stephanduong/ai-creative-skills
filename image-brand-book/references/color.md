# Color (stage 5, and the color check of the fast route)

A palette is a few colors **that each have a job**. A weak palette has too many colors, no clear ground color, and an accent that cannot carry text. An approved palette (even two colors, pure black and white, or many colors) is kept exactly; one color may hold several roles, and you do not add colors to fill roles. Lighter or darker variants you derive are **suggestions** until approved.

## 1. Where color comes from (in order)

1. **Colors the user or client already has:** keep the exact codes and build the rest around them.
2. **The product and its world:** material, ingredients, place, light (faded denim and asphalt; oats and glass; court lines and floodlights). Color taken from the product never looks borrowed.
3. **The buyer and the industry** (stage 2): loud or quiet, how many colors the buyer is used to, which color competitors already own. If the whole industry owns one color, either step far away from it or use it better than they do; do not stand in the middle.
4. **The direction chosen** in stage 3.
5. **The starter palettes** (§6): a starting point when nothing exists, to be pushed toward 2 and 3. Never deliver one starter palette unchanged twice.

For a new identity propose **2-3 palettes** that differ in **strategic focus**, not just hue. Each palette: 3-6 colors with names and HEX, clear roles, one sentence tying it to the brief and buyer, the cliché it avoids, and (if a logo follows) 2-3 hints of logo ideas that suit it. You **do not choose for the user**; they choose and approve the color part separately.

Common clichés to avoid without reason: leaf = organic; sparkle = premium; shield = trust; any gradient = modern; gold + serif = luxury; purple-to-blue = "the AI color".

## 2. Roles

| Role | Job | Count |
|---|---|---|
| **Paper** (ground) | the main background of every layout; light, dark or colored, as long as it is deliberate | 1 |
| **Ink** | text and logo; high contrast against paper; pure black is allowed | 1 |
| **Primary** | the color people name the brand by; color pages, avatar backgrounds | 1 |
| **Accent** | used by direction, for what must be seen | 1 |
| **Secondary** | neutrals, tints, supporting or second ground colors | 0-2 |

Five colors are enough for a small brand; real books range from 2 to about 11, with large palettes usually belonging to food brands with a color per flavor. A product line that needs a color per item gets a separate **"product line colors"** row, apart from the brand palette.

**Proportions:** state how much of a layout each color takes, shown as a proportion bar on the "Color in use" page. Common: about 60% ground / 30% second color / 10% accent; with four colors 60/20/10/10. A sentence also works ("blue and brown 75% of the time"). Having a rule is what matters; 60/30/10 is an example, not a requirement.

## 3. Contrast check (mandatory before numbers enter the book)

**Formula** (WCAG contrast):
1. Divide each of R, G, B by 255 to get c. If c ≤ 0.04045 then c' = c / 12.92; otherwise c' = ((c + 0.055) / 1.055)^2.4.
2. Relative luminance L = 0.2126·R' + 0.7152·G' + 0.0722·B'.
3. Ratio = (L of the lighter + 0.05) / (L of the darker + 0.05). Result from 1:1 to 21:1.

**Thresholds:**
- Ink on paper (body text): **7:1** or better (comfortable, not merely legal); under 4.5:1 must be fixed.
- Normal text on any color: **4.5:1**. Large text (about 24 px regular or 19 px bold and up): **3:1**.
- A color that fails against both ink and paper: use only for shapes, fields and logo backgrounds, never text. State this on the page.
- A logo is not bound by text contrast rules, but still inspect it by eye on every permitted background.

**Extra checks:**
- Two colors too close on a phone: measure color distance (ΔE in Lab space); under about 6, merge or move one; 6-12, warn "may read as one color".
- More than 3 very saturated colors of mid lightness: state which pairs go with which and in what proportion; a deliberate multi-color palette is fine.
- More than 7 colors: ask again; fewer than 3: add an accent, or state in the book that it is a deliberate two-color brand.
- Proportions add to 100%.

**How to check:** compute with a tiny script on the spot (nothing to install) and build a table: each color → the text color to place on it (ink or paper) and ratio; every pair → ratio, "normal text / large text only / no text". The user can re-check with Chrome DevTools' contrast checker or a Figma plugin.

**Every number on the Color page is copied from the check table**, never typed by hand. Printed books often go wrong from hand-copied colors. If the user changes one color, recheck the whole table; do not patch numbers by hand.

## 4. Print values

- **CMYK:** the arithmetic conversion from RGB (K = 1 − max(R,G,B); C = (1 − R − K)/(1 − K), likewise M, Y) is only an **approximation**. Label the page "approximate CMYK" with the sentence "Confirm each color on a printed proof with the printer." Do not call it a print standard without the printer's color profile (ICC).
- **Pantone:** never calculate. If the user or printer supplies a number, print it; otherwise omit the Pantone line.

## 5. Present and approve

Build two real pages: **Color** (one strip per color: role, name, HEX, RGB, approximate CMYK, where used, text color and ratio) and **Color in use** (proportion bar; passing text pairs with their ratios; one "large text only" pair if any; the approximate-CMYK sentence). Send page images with two lines: where the colors came from, what the accent is for. Ask approve / needs changes. Only after approval create the logo (new-logo route) or move to the next stage.

## 6. Starter palettes (starting points; push them toward the product and buyer, then recheck)

These are starting suggestions, not a source's palettes. Ratios were computed with the formula in §3. "Primary as text" means the primary color used as text on paper. If a client already has brand colors, always use theirs instead.

| Palette | Paper | Ink | Primary | Accent | Secondary | Ink/paper | Text on Primary | Text on Accent | Primary as text on paper |
|---|---|---|---|---|---|---|---|---|---|
| Rose (young cosmetics) | #FFF4F1 | #2A1620 | #EC5A7D | #FFB547 | #6B3FA0 | 15.8:1 | ink 5.1:1 | ink 9.7:1 | 3.1:1 (large text only) |
| Clay (adult body care) | #F5EEE6 | #2B211B | #8E4E38 | #E6B79C | #6E7B66 | 13.7:1 | paper 5.5:1 | ink 8.7:1 | 5.5:1 |
| Clinic (skincare, dermocosmetics) | #F4F7F6 | #0F211E | #0D6655 | #CDE8DF | #8EA39D | 15.5:1 | paper 6.4:1 | ink 12.9:1 | 6.4:1 |
| Concrete (streetwear) | #ECEBE7 | #111112 | #C8F03A | #F2552C | #8B8E92 | 15.8:1 | ink 14.4:1 | ink 5.5:1 | 1.1:1 (no text) |
| Wine (elegant fashion, jewelry) | #F7F3ED | #1D1917 | #5E1B2A | #B69A70 | #D9D0C4 | 15.8:1 | paper 11.4:1 | ink 6.5:1 | 11.4:1 |
| Tomato (restaurants, fast food) | #FCF2DF | #22190F | #C62E22 | #F0B23A | #2F5B48 | 15.6:1 | paper 5.0:1 | ink 9.2:1 | 5.0:1 |
| Roast (coffee, bakery) | #F2EADD | #24180E | #733A1B | #D4893B | #4E5C46 | 14.5:1 | paper 7.5:1 | ink 6.1:1 | 7.5:1 |
| Linen (home, household) | #F3EEE5 | #2A2723 | #75644F | #D08668 | #AAB5A6 | 12.9:1 | paper 4.9:1 | ink 5.2:1 | 4.9:1 |
| Playground (children, family) | #FFF9EC | #1F2636 | #5A97F5 | #FF6A4A | #FFC94A | 14.4:1 | ink 5.2:1 | ink 5.3:1 | 2.8:1 (no text) |
| Practice (clinics, health services) | #F6F8F7 | #13252A | #1C6B74 | #E5714C | #C6D5D3 | 14.9:1 | paper 5.8:1 | ink 5.1:1 | 5.8:1 |
| Blueprint (tech, software) | #F2F4F7 | #0C1B31 | #0A47F0 | #FFD04A | #C9D2E1 | 15.7:1 | paper 6.0:1 | ink 11.8:1 | 6.0:1 |

The secondary color has not been checked as a text background; if you use it for text or as a text background, check it separately.
