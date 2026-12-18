# Self-check tool: `tools/check-logo.mjs`

One Node file that renders an SVG in Chrome and measures the render; path edges are read straight from the file. **It only measures; it does not replace your eyes.** Even when everything passes, open the images and review them with `hand-check-table.md`, and say "checked" only after you have seen the real images.

## 1. Requirements and behaviour

- Node 18+ and a Chrome, Chromium or Edge install (set `CHROME_PATH` if it is not found automatically).
- `puppeteer-core`: run `npm install puppeteer-core` in the `tools/` folder, or set `CHECK_LOGO_PUPPETEER` to the path of an existing puppeteer-core install. No other packages.
- **No network:** the SVG and image are loaded as in-memory data and every outside request is blocked; an SVG opened as an image does not run scripts.
- **Never edits your SVG.** It only writes result images next to the SVG, or into the folder given by `--out` (the folder must exist; the tool does not create folders).
- A temporary Chrome profile `check-logo-chrome-...` is created in the OS temp folder and **deleted** on exit, even after errors or Ctrl+C.
- Exit codes: `0` PASS, `1` REVIEW, `2` bad usage or could not run.

## 2. Three commands

```
node tools/check-logo.mjs --help
node tools/check-logo.mjs measure redraw.svg                    # measure
node tools/check-logo.mjs compare redraw.svg original.png       # compare with the original (PNG, JPG, WebP)
node tools/check-logo.mjs render  redraw.svg [--bg white|black] [--sizes 16,32,64,512]   # export PNGs at several sizes
```

| Command | Prints | Writes |
|---|---|---|
| `measure` | SVG frame, ink bounding box, shape and contour counts, blobs and holes, thinnest and common stroke, narrowest, common and wide gap, closest pair of blobs, specks, tiny holes, very short path edges (which shape, which command, from where to where), edges nearly on 0/45/90/135 degrees but off, live text, embedded images | `<name>-measure.png`: numbered circles at every spot to check (red: stroke; blue: gap; orange: near-touch, speck, hole; purple: short edge, angle) |
| `compare` | two-way outline deviation (original to redraw and back): median, 95%, max, in pixels and % of the long side; the large-deviation spots | `<name>-compare.png`: original faded, redraw in cyan with pink outline, red circles at large deviations |
| `render` | at each size: how many pixels the narrowest gap and thinnest stroke keep; the smallest computed size; contrast on white and black | `<name>-<size>px-<bg>.png` per image, and `<name>-sheet.png` combined sheet (small sizes also get a zoomed copy) |

Options: `--out <folder>` (default: next to the SVG); `--resolution <n>` for `measure` (default 2400 pixels on the long side, range 600-6000; raise to 4000 for logos with very fine gaps). For `render`, the size is the **long side of the SVG frame** in pixels; defaults are both backgrounds and sizes 16, 32, 64, 128, 512.

Units: **SVG coordinate units**. If you built the redraw in the original image's coordinates (`redraw-to-vector.md` section 5) these equal original pixels. "%" is percent of the long side of the logo itself (clear space excluded). `compare` reports in original-image pixels.

## 3. Thresholds (identical to the `T` block at the top of the script)

| Item | REVIEW when | Why |
|---|---|---|
| Uneven gap | the wide-gap value (p90) is more than 15% above the narrowest gap | one gap value everywhere |
| Thin stroke | a stroke is thinner than 0.75 x the common stroke | one stroke thickness |
| Stroke thinner than gap | thinnest stroke below the common gap | hand-check table item 2 |
| Near-touch | two separate blobs closer than 0.5% of the long side, or closer than 0.75 x the wide-gap value | item 4 |
| Specks, tiny holes | an ink blob or hole smaller than a square of 1% of the long side | remove specks; tiny holes often come from overlapping shapes under an even-odd fill |
| Very short edge | a path segment shorter than 1/3 of the common stroke (minimum 0.3% of the long side); zero-length segments | item 6 |
| Off-angle | a straight edge 0.15 to 2 degrees off 0, 45, 90 or 135 | item 7 |
| Deviation from original | median above 0.2% of the long side, or max above 0.6% | item 10 |
| Frame aspect mismatch | the SVG frame's aspect ratio differs from the original image by more than 1% (the redraw does not use image coordinates) | `compare` numbers are unreliable otherwise |
| Size too small | at that size the narrowest gap or thinnest stroke is under 1 pixel | minimum size |
| Contrast | more than half the ink has contrast under 3:1 against the background (white or black) | minimum for graphic objects; for dark backgrounds use the reversed version |

"Common" is the median per cell: the logo is divided into small cells (3% of the long side) with one vote each, so one very long gap or stroke does not outvote the short ones. A "gap" means only empty space with two parallel sides and narrower than 15% of the long side; anything wider is an opening (the bowl of a letter, the space between two groups) and is not counted. A segment shorter than the gap but above the limit is only mentioned in a "Note" line (leave intentional chamfers alone).

## 4. Reading the result

- The last line is always **PASS: ...** or **REVIEW: group (count)**. REVIEW does not mean wrong: each item must be **a decision you can name** (an intentional chamfer, a deliberately wide gap between two clusters, a deliberate low-contrast part). If you can name it, put it in the delivery report; if not, fix it.
- Every item has coordinates and a number on the marked image: open it, find the circle with that number, zoom in.
- An item is a sample of a **class** of defect (`redraw-to-vector.md` section 9): fix the class, rerun, at most 3 rounds on the same defect.
- Put numbers in the delivery report: "stroke 40.0, gap 30.2, median deviation 0.05%, max 0.23%" instead of "measured by eye".

## 5. Limits (state them when delivering)

- Measurement is on a render, so it is accurate to about +/-1 rendered pixel (`measure` prints the error in SVG units). Ink thinner or gaps narrower than about 3 rendered pixels cannot be measured; for very fine gaps raise `--resolution`.
- Two blobs that **fully touch** merge into one blob, so "touching" is not detected; a neck formed where two corners touch can also slip through. Check those spots by eye on the marked image.
- Very sharp tips (below about 25 degrees) can be reported as "thin stroke"; curved logos have few parallel gaps, so the gap section has fewer numbers.
- `compare` assumes the SVG frame covers the whole original image (the way Route B builds it). If the frame differs, the deviation numbers are not trustworthy (the tool warns when the aspect ratios differ). Busy backgrounds, drop shadows or many faint colors in the original can make the "logo vs background" boundary wrong.
- Path edges: it reads `path`, un-rounded `rect`, `polygon`, `polyline`, `line`, with transforms applied; it does **not** read shapes reused through `<use>` (still measured on the render) or CSS in `<style>` tags.
- Multi-color logos: every color unlike the background counts as one "ink"; a gap between two touching color layers is not measured.
- It does not replace test-opening in Illustrator or Figma, nor a real print test (minimum print size must be tested by printing).
