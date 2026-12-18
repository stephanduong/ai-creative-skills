# Motion rules

Sections 1-4 are **technical rules** (part of the checks). Numbers are a standard frame: a direction that needs its own tempo (e.g. "slow, calm") may differ, but write the reason in `NOTES.md`. Reduced-motion support is always mandatory (section 6).

*Ideas learned from LottieFiles/motion-design-skill (MIT); rewritten.*

## 1. Three layers: primary, secondary, detail

Each motion scene has three layers, run in this order:

| Layer | What | Example |
|---|---|---|
| **Primary** | What the eye must follow | hero heading, a work image, the dialog frame |
| **Secondary** | Accompanies and supports the primary | description line, button, icon beside it |
| **Detail** | Background, must not compete | shadow, light, rules, a gentle "breathing" |

- Primary runs first, secondary a beat behind, detail lightest (short distance, low opacity change).
- One primary per scene. Two "primaries" and the eye doesn't know where to look.
- Having no detail layer is fine; don't add effects just to fill three layers.

## 2. Duration by element size: bigger takes longer

| Element | Duration (appearing) |
|---|---|
| Tooltip, button state change | 80-180 ms |
| Card, tile, text revealed on scroll | 200-400 ms |
| Dialog, drawer, large block | 300-450 ms |
| Whole-page transition, big hero | 400-600 ms |

- The longer the travel, the longer the time. If an element travels more than a third of the screen, give it an intermediate keyframe.
- No more than a third of the elements on screen should move at once.
- Clicks and hovers must respond immediately (start within 100 ms); don't make users wait for an effect.

## 3. Entering is slower than leaving

- Exits are 30-50% shorter than entrances (300 ms in, 150-200 ms out).
- Entrances use a decelerating curve (ease-out); exits use accelerating (ease-in) or just fade.

## 4. Staggered reveals: total at most 500 ms

- From the start of the first item to the start of the last: no more than 500 ms.
- Gap per item = min(80 ms, 500 / (items - 1)). Example: 3 items: 80 ms; 10 items: about 55 ms.
- Very long grids (over 12 items): reveal the group together, or stagger the first row only.

## 5. Motion review (during polish)

Check each animation and write the result in `NOTES.md`:

1. Exactly one primary layer per scene; secondary after primary.
2. Duration matches element size (table above).
3. Exit shorter than entrance.
4. Stagger total <= 500 ms.
5. With reduced motion on, the page shows everything and hides nothing.

Fix mismatches. A deviation with a written reason stays.

## 6. Reduced motion (mandatory)

1. **The page must be fully readable without JavaScript.** Don't hide text with plain CSS. The "hidden before reveal" state applies only after JS adds a class (such as `has-motion`) to `<html>`.
2. If the user prefers reduced motion: run nothing: don't add the class, don't pin, don't slide, hide scroll-progress bars.
3. CSS always contains a `@media (prefers-reduced-motion: reduce)` block that disables transitions and animations.
4. If you use GSAP, put every effect inside `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)` so changing the setting mid-session tears them down.
5. If a library failed to load, leave the page static, hide nothing.
6. Anything animating longer than 5 seconds needs a pause control.

```js
var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduced && window.Motion) document.documentElement.classList.add('has-motion');
```
```css
.has-motion [data-reveal], .has-motion [data-stagger] > * { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important; }
}
```

## 7. Choosing a library

| Job | Use |
|---|---|
| Reveal on scroll, stagger, soft springs, scroll progress, one property tied to scroll | **Motion** (MIT, formerly Framer Motion's vanilla core: [motion.dev](https://motion.dev)) |
| Pin a section and run a multi-step timeline with scroll, horizontal scroll inside a vertical page, long multi-layer timelines, multi-step SVG | **GSAP + ScrollTrigger** ([gsap.com](https://gsap.com); check its current license terms before shipping to a client) |
| Only colour/shadow changes on hover or press | **Plain CSS transitions**; no library |

- Load only what the page uses. No pinning means no GSAP; hover-only means no library.
- Never let two libraries drive the same element.
- Animate only `transform` and `opacity`; never `width`, `height`, `top`, `margin` (janky on weak devices).
- Copy library files locally, pin the version, keep copyright headers; don't hotlink a CDN for client work.

## 8. 360 spin and scroll-driven frame sequences

Use only with a real image or clip sequence of the actual product (never AI-generated images for cosmetics). Provide a non-animated fallback (a still image), a reduced-motion version, and a control alternative to drag/swipe. One scroll-driven scene per page. Producing the sequence (photos or video frames) happens in a separate image/video workflow before the page build.
