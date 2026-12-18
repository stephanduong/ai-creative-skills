# Hand-check table for a vector redraw (Route B)

Run `tools/check-logo.mjs` first (`measure`, `compare`, `render`; see `self-check-toolkit.md`): it gives numbers for items 1-7 and 9-11. This table is the human part and the items the tool does not measure (8, 12-14). The purpose is to **prove the structure is right**, not to feel that it "looks fine". Record pass/fail per item in the report. If you cannot view the image, say "I could not view the image, so this is unchecked; please review it against this table".

## 1. Edge table (you build it from your own SVG)

List every edge of every letter: edge id, start point, end point, length, angle. Most items below can be checked from this table. Because edges are straight lines built from formulas, items 2-5 are mostly arithmetic rather than eyeballing.

## 2. Checks

| # | Check | How | Pass when |
|---|---|---|---|
| 1 | **Even gaps** | for each gap (inside a letter, between letters, between lines) compute the perpendicular distance between its two sides | every gap is the same number (within about half a coordinate unit); both sides parallel. A wider gap is acceptable only where two corners face each other across a joint, not along a channel |
| 2 | **Stroke not thinner than gap** | find the narrowest ink: walls around holes, joint "necks", edges between two gaps | nowhere is the ink thinner than the gap; walls around holes equal the stroke; joint necks are no thinner than the stroke |
| 3 | **Gap inside a letter equals the gap** | find the narrowest air inside a letter (between two arms) | exactly the gap value; thinner is a defect, wider means the letter is off-system |
| 4 | **No touching** | separate parts (two letters, a letter and an island) | distance between them is greater than 0 and not smaller than the gap; "touching or overlapping" is a defect |
| 5 | **No self-intersection** | walk each outline and test whether non-adjacent edges cross | no edge crosses another edge of the same outline; if one does, the path order is wrong or there is a redundant segment |
| 6 | **No very short edges** | filter the edge table for edges under a third of a stroke or under a gap | each short edge is something you meant and can name (e.g. an intentional chamfer); an edge a few pixels long is a missed staircase step, i.e. a speck you created |
| 7 | **Angles on the system** | compare each edge angle with the system's list of directions | every edge lies on one of the few chosen directions; no odd "almost 45"; the two sides of a gap are parallel |
| 8 | **Shared levels** | tops and bottoms of bars | identical letters share levels; total word height matches the formula (e.g. 3 bars + 2 gaps) |
| 9 | **Deviation from the original (straight logos)** | overlay the redraw on the original image, zoom letter by letter | each deviation is a decision you can name; none is "unclear why" |
| 10 | **Deviation (curved logos)** | overlay and measure two-way distance (image to redraw, redraw to image) | median under about 0.2% of the longest side, max under about 0.6%; if you could not measure, write "not measured", do not claim a pass |
| 11 | **Legible when small** | original and redraw at about 300, 180, 110, 70 px wide | the redraw reads at least as well as the original at 110 and 70 px |
| 12 | **Identity kept** | compare silhouette, proportions, named character details | all still present; any lost detail is on the decisions list |
| 13 | **One letter, one path** | inspect `<path id>` | one outer contour per letter; holes are sub-paths with an even-odd fill |
| 14 | **Color and background** | open the SVG on white, dark and transparent backgrounds | correct colors; no unintended background box |

## 3. Visual checks (after the numbers pass)

Each image has one purpose:

1. **Overlay:** redraw over the original (an SVG containing the faded original with the redraw outlined in pink); whole logo, then letter by letter and joint by joint. The redraw must sit on the image; any offset is a named decision.
2. **Alone:** redraw on a dark background, close-ups of adjacent letter pairs: is each gap an even band?
3. **Side by side and small:** original | redraw at one size, then both at 300, 180, 110, 70 px.
4. **Contested variants:** render both and choose by eye, not by theory.
5. If you can circle a spot and say "this is off", fix it before delivering.

## 4. Common hand-construction mistakes (self-review)

- Confusing horizontal offset with perpendicular offset for diagonal strokes (d times root 2 vs d).
- Two neighbouring lines are parallel so they have no intersection.
- Wrong order of lines in an outline, so it crosses itself.
- Holes built by offsetting in the wrong direction, so the wall around the hole is uneven.
- Lead-in arcs dropped on curved logos: rounded notches become square slots.
- Removing specks too aggressively and losing character details.
- Ligatures that break the letter skeleton (a Z turning into a 7).

## 5. Depth

Logo for a client or public release: **deep** review. Run this whole table, then have a fresh reviewer (for example a second agent) check it, **giving it only the result files and the original, not your conclusions.** Draft logo for the user to look at: normal review.
