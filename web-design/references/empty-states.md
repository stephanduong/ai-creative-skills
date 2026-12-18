# Empty-state layout rules

Applies anywhere there is "nothing yet": empty cart, no search results, empty list, empty inbox, a dashboard with no data. Used while building and while polishing.

*Idea learned from lucasmarkes/hairline (MIT); rewritten, no assets taken.*

## Layout (top to bottom, centred)

1. **Illustration, 160-240 px on its long side.** A static SVG is enough; motion is optional. Match the direction's colours and line style; no generic stock art. Do not generate it with paid AI tools. Decorative only: `aria-hidden="true"` or `alt=""`.
2. **Headline** that says exactly what is empty ("Your cart has no products yet"), no pointless jokes.
3. One short description line (optional): why it is empty and what to do next.
4. **Exactly one primary action button** ("Browse products"). If a secondary route is needed, use a text link, not a second button.

## Checks

- The illustration stays within 160-240 px at both 1440 and 390 widths; on 390 it must not push the button below the fold.
- Only one button; at least 44 px tall.
- Text is fully accented/legible and meets the same contrast as the rest of the page.
- "Loading" and "truly empty" are different states (no flash of the empty state before data arrives); a network error is not shown as an empty state; the action button is reachable by keyboard.

These are **technical rules** for the empty-state layout. If a direction sheet or the client's guidelines say otherwise (e.g. the client has its own empty-state art), follow the client and note why in `NOTES.md`.
