# Route B: redraw a raster logo as clean vector

Core idea: the image is only for **measuring**; you then **construct** the logo from scratch with geometry, never tracing its outline. Tracing reproduces every pixel wobble: angles off by a few degrees, strokes thick here and thin there, gaps of 21 in one place and 31 in another. A logo is really a few dozen straight lines; built geometrically, angles and thicknesses are right by construction.

Build by hand; check with `tools/check-logo.mjs` (see `self-check-toolkit.md`). It costs no credits and no image leaves the machine. Checklist: `hand-check-table.md`.

## 0. Scope and what to ask first

- Can do: block lettering, geometric symbols, straight lines, chamfers, rounded corners (a corner radius is an arc of radius r), curved logos built from lines and full circles (section 7), slanted lettering (section 8).
- Cannot do: hand-lettering, calligraphy, photographs, detailed illustration, a logo with no image. Say so immediately and offer to geometrize fully (changing the strokes) or let the user run Image Trace in Illustrator while you review.
- **Ask first:** does the client have an official vector file? If yes, stop and use it. Redraw only when none exists.
- Heavily broken, tiny or over-compressed image: ask for a better file first; measurements from a bad image give a wrong logo.
- JPG and WebP are fine; no conversion needed.
- White lettering on a transparent background looks like an empty file; it is not. View it on a dark background.
- **The redraw is a separate file**, clearly named (e.g. `name-redraw.svg`) and labelled "redraw, pending approval". The original is never touched.

## 1. Depth by request

| User wants | You do |
|---|---|
| AI draft, "clean up", "vectorize", "fix the wobbles" | Full redraw on one system (sections 4-6). Default level: merely straightening is not enough, the user will keep complaining "uneven strokes, uneven gaps". |
| Logo in current use, "keep it exactly" | Faithful copy: place lines from per-letter measurements, using shared directions only. Same shape, same proportions, but straight and true. Improvements you would like go in a suggestions list, **not** in the file. |
| Screenshot with circled spots | Section 9: a circled spot is a sample of a class of defect; find all spots of that class and fix the whole class. |
| Curved symbol with few straight edges | Section 7. |
| Lettering must slant to match a symbol | Section 8. |
| Symbol and wordmark already built, "assemble them" | Route C. |

## 2. Look closely (before measuring)

1. Name what is there: which letters, how many lines, slanted or not, which letters touch, where the openings are, transparent or colored background.
2. Zoom into each region (each letter, each joint) and note what you see. Walk through every letter and joint before deciding how to construct, because structure only shows up close.
3. Compare blob count with what you see: an extra small blob is usually a speck; fewer blobs than letters means letters are fused.

## 3. Measure (by eye on a zoomed image) and write numbers

You have no pixel ruler in hand mode, so eyeballed values are approximate (off by a few percent). **Say this in the report.** Numbers for your finished redraw are measured exactly with `check-logo.mjs measure`, and deviation from the original with `check-logo.mjs compare`.

Measure and note (in the original's pixel units, so overlays line up):

- **Letter height** (cap line, baseline) and every **shared horizontal level** (tops and bottoms of bars).
- **Stroke thickness** of horizontals, verticals, diagonals (a 45-degree diagonal measured perpendicular is shorter than measured horizontally by a factor of root 2).
- **Gaps:** inside letters, between letters, between lines.
- **Angles:** 0 horizontal, 90 vertical, 45 and 135 the two diagonals. Angles of short cuts (15-30 px) are unreliable; decide from the long strokes. Sharp tips in an image are always blunted; do not chase individual pixels at a tip.
- **Inconsistencies:** two identical letters drawn differently, strokes that end floating, loose fragments.

Write the numbers as a comment at the top of the SVG or in the report. They are also the "before" half of the report ("gaps were 21 and 31, now an even 22").

## 4. Fix a system like a type designer

The job is not "adjust each letter" but finding a few numbers from which everything is built. Use round numbers near the most common measurement.

1. **One height, shared levels.** Two lines measured 143 and 153 are a machine artifact: bring them to one height. Keep different sizes only when clearly intended (a subline at half size). If letters contain horizontal gaps, derive the height from them (three bars and two gaps = full cap height) so E, R, S, B line up across the word.
2. **One stroke weight.** If contrast is consistent (verticals always thicker than horizontals) keep two numbers: horizontal and vertical/diagonal. A detail repeated in every instance of a letter (the crossbar of A is thinner) is a decision, not noise: make it a parameter and mention it. A stroke does not change thickness along its length.
3. **One gap.** Gaps inside letters, between letters, usually between lines too: one value; every gap is an even band with parallel sides.
4. **Few directions.** Horizontal, one for verticals, usually two diagonals. Long strokes decide the directions; short cuts and chamfers follow them (the eye does not see an edge rotated 10-15 degrees, but does see feet cut at different angles). Keep a third direction only if a long stroke sits on it and rotating it would break the letter, and then every opposite edge across a gap is parallel to it too. A wedge between two letters with sides at 45 and 59 degrees is a defect even if each letter looks fine alone.
5. **Repeated letters are one drawing.** If neighbours force them to differ, keep the shared levels and the shape of the free edges.
6. **Remove specks without asking:** nicks, hooks at joints, wedge-shaped slits that do not separate two strokes, staircases a few pixels wide, bulges on diagonals, rounded corners in a sharp-edged logo, loose fragments, floating stroke ends. Sign: a detail smaller than a third of a stroke or narrower than a gap, whose removal leaves the same letter. A detail repeated in two identical letters is not necessarily intentional: generators repeat habits.
7. **Keep and name character.** Character is what you see at 100 px and can name in one word (ligature, spikes, "wings", interlocking teeth, cut stroke ends). Keep it, build it into the system, and list it in the report so the user can drop it. If you want to remove a prominent detail, deliver with it and ask one question; do not stall.
8. **Legible beats faithful.** Look at the whole word at 100 px before refining geometry. A ligature that breaks the letter skeleton (a shared bar turning Z into 7) goes; loose parts of a letter get connected; a short diagonal squeezed between two bars that looks like a lump should run from cap line to baseline; joints no thinner than a stroke.
9. **Draw the empty space too.** Once gaps are even, "pockets" may remain between letters: close them by extending a stroke **end** to the gap line (a bar reaching the neighbour, a foot cut along the neighbour's edge), never by thickening strokes. A pocket that can only be closed by thickening is an intentional opening (the bowl of an R, the triangle under the crossbar of an A): give it edges on the system's directions.
10. **Alignment:** find 2-3 near-coincident vertical lines in the image (tip under tip, a vertical flush with a neighbouring line's edge) and make them truly coincide.
11. **Stroke ends:** pick one rule for pointed and cut ends (e.g. free ends cut at one gap, ends inside a channel left pointed) and use it everywhere.

When rules conflict, the higher one wins:

1. the text stays legible and is still that text;
2. gaps are even bands of one width;
3. strokes have one thickness along their length;
4. shared levels;
5. few directions;
6. the exact position of a single detail relative to the image.

Above all, the logo must stay recognizable (silhouette, proportions, named character details). Do not ask permission for each decision: decide, then list the 2-3 decisions that change the shape most, with the parameter to revert each.

## 5. Build the SVG from geometry

- **Coordinates in the original image's pixels.** Draw directly in image coordinates so file numbers, measurements and the overlay share one system.
- **Each edge is an infinite line** (ax + by = c) and each corner the intersection of two adjacent lines. Do not type corner coordinates by hand: a line has one direction and one number, so "almost 45 degrees" cannot happen.
- **Take only a few lines from the image, derive the rest:** put a reference line through the middle of a measured edge; the far edge of a stroke is that line offset by one stroke thickness (offset perpendicular: a 45-degree stroke offsets d times root 2 horizontally; confusing the two is the most common error); a horizontal level is one number; the next letter's edge is the previous letter's edge offset by one gap. Fewer independent numbers means less drift.
- **Build left to right from one origin;** tie the second line to the first (shared stroke, alignment) instead of giving it its own coordinates.
- **A hole in a letter = the outer contour inset by one stroke,** a separate sub-path of the same letter; use an even-odd fill (`fill-rule="evenodd"`) to cut it. The wall around the hole is then even all round.
- **One letter, one outer contour.** The parts of a letter subtract (even-odd), they do not add: two overlapping pieces leave a hole where they overlap. Only holes and islands are separate parts.
- **Rounded corners:** round after a line with an arc of radius r (SVG `A` command); two roundings can consume an entire edge, so a square with r equal to half its side is a true circle.
- **Everything worth discussing is a parameter** at the top of the file (comment): stroke, gap, height, diagonal angle, intentional quirks. Trying a variant means changing one number.
- **One letter, one `<path id="...">`,** so it can be colored and animated separately. Letters sharing a stroke share a contour; say so in the report.
- Integer `viewBox`; the file has a `<title>`.
- Compute intersections and lengths yourself, and run small throwaway calculations if needed. Keep an edge table (id, start, end, length, angle) for checking (see `hand-check-table.md`).

## 6. Check and view

Run `check-logo.mjs measure redraw.svg` and `check-logo.mjs compare redraw.svg original.png` (the overlay is written for you), then the table in `hand-check-table.md`. Visual review: overlay on the original (an SVG containing the original at 55% opacity), close-ups of each letter and each adjacent pair, both versions side by side and at small sizes (about 110 and 70 px wide): the text must read at least as well as the original. For a contested variant, build both and choose by eye. If you can circle a spot and call it "off", keep fixing; do not deliver yet.

## 7. Curved logos: lines and full circles

Swooshes, flames, leaves and arc-built monograms have almost no straight edges, so lettering measurements help little. The principle is the same: the image is only for measuring; the shape is **constructed** from straight lines and **full circles**. Each stretch of outline follows a line or a circle and ends where the next one begins. A tangent meeting is a smooth joint; an intersection is a sharp point.

**Measure:** split the outline at sharp corners and cover each stretch with the fewest lines and arcs that still hug the image outline.

- **Sharp corners (tips):** add the coordinates of opposite tip pairs; if all pairs sum to the same point the shape has half-turn symmetry about the centre of those pairs; an error of a pixel or two is still intent. Build half, rotate it by a half turn for the other half.
- **Radii in clusters** (e.g. 13-18, 350-600, 800-1000): each cluster is one radius of the system. Radii of short or shallow arcs are unreliable; decide from long arcs.
- **Straight stretches and their angles.**
- **Lead-in arcs into sharp turns.** A notch, hook or the inside of a swoosh is rarely a single small circle: each side runs into the end of the notch via a lead-in arc several times larger (e.g. end radius 15, lead-in 60-100). The lead-in is character, not a speck. **Joining a long edge straight to the small end circle is the most common error:** the numbers barely change (a few pixels on a 1200 px logo) but every round notch turns into a square slot, and that is the first spot the user circles.

**Fix the system:**

1. One **module U** (the smallest repeated feature, rounded so the whole logo is a whole number of modules: a 1205 x 480 swoosh with 13-18 notch ends becomes 60 x 24 modules of 20).
2. **Few radii in simple ratios:** R : 2R : 4R, or whole modules. Two overlapping clusters (802-1004 and 795-942) are one radius.
3. **Anchors on a half-module grid** around the logo centre; deviate by a quarter module only when the overlay demands it.
4. **Define circles by conditions, not by traced centres:** "this radius passes through these two points", "tangent to that line and that circle", "passes through the tip and hugs the notch end". Tangency is then exact, and the free numbers are only the module, radii and anchors.
5. **Snap straight stretches to round angles** (15, 30, 45 degrees) when the measurement is within about one degree; a long edge that bulges more than about 0.5% of its length is an arc, not a line.
6. **A notch = end circle + two lead-in arcs,** each lead-in embracing and touching the end circle, and that side's long edge embracing the lead-in.
7. Everything worth discussing is a parameter: radii, notch positions, an angle.

**Checks specific to curved logos:**

- **Deviation from the original:** median under about 0.2% of the longest side, max under about 0.6% (1200 px logo: 1.8 and 6 px). More must be a named decision (dropping a tail, nudging a belly). Measure with `check-logo.mjs compare`; if you could not run it, write "not measured".
- **Joints:** only sharp tips are corners; a "corner" of one or two degrees is a failed tangent: redefine by a tangency condition.
- **Tips:** knife-sharp tips vanish at small sizes and in print. If the brief allows, round every outer tip with a small circle tangent to both edges; note that rounding a 15-degree tip with radius r shortens it by about 6.7r, and say how size changes.
- Zoom into every tip and notch end: wrong radii or wrong lead-ins show up there. Judge a notch by its own shape beside the original, not by the logo-wide deviation.
- **Construction sheet:** an image showing every circle, every extension line (grey), the outline on top, dots at joints, and labels on each stretch (R, 2R, U, angle). Deliver it with the report. A stray circle among the others, or a label like "2.37R", is an unresolved decision.

## 8. Slanted lettering: build upright, then slant the block

Slanted lettering is most reliably done in two steps: build it **upright** (verticals are vertical, bars horizontal, every rule and check in sections 4-6 applies), then slant the **whole built block** once. Slanting each letter, or building slanted verticals from the start, is only worthwhile when the image has truly slanted lettering (different forms, not the same forms leaned over).

Slant about the baseline (SVG: a group with a skew transform, origin at the baseline; a positive angle leans right). What stays and what changes:

- **Height, baseline and all vertical measurements stay.** A vertical stroke 92 wide stays 92 wide horizontally, a gap of 8 stays 8. The true thickness of a vertical drops by the cosine of the angle (92 becomes 85 at 23 degrees), so a heavy upright looks slightly lighter when slanted: check the weight on the slanted version, and if it loses too much, thicken the verticals of the upright version.
- **Everything vertical becomes parallel:** notch edges, hole sides, bar ends, everything that stood upright now follows the slant, no extra work. That is why you cut notches with a vertical side.
- **The two diagonals stop being a pair:** slanting right makes `\` steeper and `/` shallower, and their horizontal thickness changes. Re-check Z, N, A, V, K after slanting; if a diagonal looks thin or flat, change its thickness in the upright version (a parameter) and slant again.
- **Circles become ellipses.** That is how slanted letters should look; do not "fix" them back to circles. If you deliver a clean SVG to a client, remind them to expand the transform in Illustrator (Expand) if they need straight paths.
- **The word gets wider** by cap height times tan(angle).
- **Choose the angle** by what it must sit beside (the symbol's main stroke direction, a plate's edge) or by the image if the text is already slanted. Show 2-3 angles side by side on the real lockup (e.g. 15 and 23 degrees) instead of arguing about a number.

Report the angle, say the text was built upright and slanted as a block, and list what changed as a result.

## 9. Revising after feedback

A spot the user circles is a sample of a **class** of defect: find every spot in the class and fix the class, otherwise the next image will circle the neighbouring letter. Before a large revision, save the current version (folder `v<N>_<description>`) so you can go back.

| User says | Means | Do |
|---|---|---|
| "ugly", "wrong", "spots like this" | specks left at joints | remove the whole class of small specks (rule 6), not just the circled one |
| "uneven strokes", "uneven size", "uneven slant" | straightening was not enough | a real system is needed (rules 1-4) |
| "too many gaps", "diagonals all different" | gaps are not even parallel bands | rules 3, 4, 9 |
| "can't read it", one letter in the image | defect in the letter skeleton: ligature, short diagonal, loose fragment | check at 100 px first (rule 8) |
| "keep it" | the detail is intentional | keep it, put it on the grid, stop asking |
| "not rounded", arrows at notches of a curved logo | lead-in arcs dropped; notches became slots | restore at every notch, not only the pointed-at ones |
| "I don't like this letter", "doesn't match the others" | system fine, one letter off | leave all other letters alone, make that letter's form a parameter, show 4-7 variants in the word with close-ups; the user answers with a number |
| a note that can be read two ways ("don't cut above and below the G") | ambiguous | do not pick one and redraw (a wrong guess costs a round); show 2-3 readings side by side or ask the user to mark the image |
| "rounder", "softer", "more geometric" on an approved shape | a small refinement, not a new system | change one thing slightly (round tips with a small circle), show A / B / C beside the current version; rebuilding the whole system (new module, new radii) usually gets answered "keep the previous one, just soften it" |
| "smaller gap", "symbol slightly larger" on a lockup | a rule change, not a coordinate change | change the multiple of X or the guide line, and state the rule now in force (Route C) |

More than 3 rounds on the same defect: stop, report what you tried, propose a different approach.

## 10. Delivery report (short, plain, no internal names)

```
<One sentence: what you did and on which system: height, stroke, gap, angles.>
<What was checked and what was not (e.g. not opened in Illustrator, pixel numbers not measured).>

Old deviations fixed:
- Gaps: were 21 and 31 in different places, now an even 22, sides parallel.
- <Letter or feature>: <before to after, with a number or observation>

Kept as in the original: <the main character details>.

Decisions that change the shape most: <2-3 items>. Each can be reverted with one parameter.

Files: <list>
```

"Before" numbers come from section 3. Say what was not done or not checked.

## 11. Traps

- White on transparent looks like an empty file (section 0).
- Do not edit the raster or patch letters inside the PNG: everything is decided in the construction.
- The image gives only measurements and proportions. If the redraw no longer looks like the original, it has become another logo: go back to the overlay.
- Multi-color logos: build each color layer as its own group of paths and fill each layer.
- Take logo size and proportions from the real outline, not from curve control points (control points sit outside the shape, so the measured box comes out too big).
- If you rename an exported file, remove the old-name file from the output folder (they do not disappear by themselves), but only delete with the user's consent.
