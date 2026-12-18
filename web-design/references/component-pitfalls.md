# Component pitfalls, confusable styles, everyday phrase -> standard name

A lookup, not a design set. Table 1 is used while reviewing and building (each component on the page: check its row). Table 2 is used when thinking up directions. Table 3 is used when the user or client describes something in everyday words. Most table-1 items are technical and therefore mandatory.

## Table 1. Common mistakes per web component

| Component | Check for these |
|---|---|
| Hamburger menu + navigation drawer | Drawer sits under the scrim or header; page behind still scrolls while open; `aria-expanded` doesn't follow state; keyboard focus doesn't return to the button on close; slides from the wrong edge; at desktop width the button hides but the links don't reappear |
| Modal, drawer, sheet | Opened non-modally (`show()` instead of `showModal()`), so no backdrop and the page is still clickable; background scrolls; focus not returned to the opener; Esc closes when it shouldn't (or the reverse); nested dialogs close the parent too |
| Scrim / backdrop | Scroll "leaks" to the page underneath; scrim sits below content because an ancestor with `transform` creates its own stacking context; still catches clicks while fading; `::backdrop` can't be styled because the dialog was opened wrongly |
| Lightbox | No overlay so the page still scrolls; arrow keys both change image and scroll the page; large image loads after the transition so it jumps from blurry to sharp; closing doesn't return to the clicked thumbnail |
| Popover, dropdown, tooltip | Wrong type: tooltips are read-only, no buttons inside; clipped by an ancestor with `overflow`; overflows the screen edge because it doesn't flip; closes before a click inside it lands |
| Hover card | Closes while the pointer travels from the text to the card; unusable on touch (needs tap or focus); delay so short it flickers; sits below another layer |
| Kebab / meatball / overflow menu | Icon-only button without an accessible label; menu stays open after choosing; outside click or Esc doesn't close; hit area too small |
| Combobox / autocomplete | List closes before a click on an option registers; filtering doesn't reset the highlighted row; `aria-activedescendant` points at a filtered-out row; mobile keyboard covers the list |
| Command palette (Ctrl/Cmd K) | Shortcut bound in the wrong place or swallowed by the browser; reopening keeps the previous filter; focus escapes the box; keys fire mid-IME composition (check `isComposing`); palette sits under another layer |
| Tabs | Every tab is in the tab order instead of one tab with arrow-key movement; panel not linked to its tab; the active indicator doesn't follow when the size changes; switching tabs loses typed content |
| Segmented control / toggle group | Single-select mixed up with multi-select; selected state differs only by a faint colour; deselecting the last item leaves none when one is required; arrow keys don't work |
| Accordion / FAQ | `height: auto` can't animate (use grid `0fr` -> `1fr`); opens two when it should open one; default marker shows beside a custom icon; keyboard reaches closed content because it was hidden with opacity only |
| Toast / snackbar | No `aria-live` region so screen readers say nothing; auto-dismisses without pausing on hover or focus; several overlap; vanishes abruptly; sits under a dialog |
| Skeleton / spinner | Skeleton flashes for very short loads (add a show delay); load fails but the skeleton shimmers forever; skeleton shape doesn't match the content so the page jumps; many shimmers at once make scrolling janky |
| Progress bar / ring | Indeterminate spinner when the percentage is known (or the reverse); the bar doesn't move because the wrong property is animated; "loading" flag stuck; `aria-valuenow` not updated |
| Form field | Placeholder doing the label's job and vanishing as you type; label not bound to the field; error text not linked with `aria-describedby`; browser autofill colour overrides the page's |
| Switch / checkbox / radio | Looks toggled but the value doesn't change; clicking the label doesn't toggle; radios aren't a group (different `name`); indeterminate state only settable by script |
| Badge / chip / pill / tag | Long counts break the box (cap at 99+); label wraps mid-word; the remove button on a chip is tiny; pale background fails on dark mode because colours aren't set as pairs |
| Breadcrumbs | Separators typed into the content so screen readers read each one (draw them in CSS); last item lacks `aria-current`; a long trail wraps instead of collapsing the middle; the current page links to itself |
| Sticky / fixed | `sticky` fails because an ancestor has `overflow`; missing `top`/`bottom` so it never sticks; `fixed` acts like `absolute` inside an ancestor with `transform` or `filter`; content jumps when the element becomes pinned because no space was reserved |
| Focus ring | A global `outline: none` kills keyboard navigation; ring appears on mouse click too (use `:focus-visible`); clipped by `overflow: hidden`; a box-shadow ring in the background colour is invisible |
| Empty state | Flashes before the data arrives because "loading" and "truly empty" share a flag; a network error shows an empty state; the action button isn't keyboard-reachable; the page jumps when real content lands. See `empty-states.md` |
| Truncation / line clamp | Missing one of the three conditions for ellipsis; in a flex row forgot `min-width: 0`; multi-line clamp needs `line-clamp`; middle-truncating filenames needs script; no way to see the full text. Translations are often longer than English: test with real strings |
| Divider | 1px lines look uneven when zoomed; decorative lines still read by screen readers (need `aria-hidden`); stretched by flex; spacing around `hr` collapses |
| Masonry | Cards split across columns (`break-inside: avoid`); reading order runs down columns when the design assumed rows; the grid reshuffles as images load because aspect ratios weren't reserved; card margins stack with column gaps |
| Bento grid | Holes because one cell spans more columns than remain; uneven gaps from per-cell margins instead of one `gap`; cells with different radii and transparency; big cells collapse on mobile because the span didn't shrink |
| Marquee / logo ticker | Jump at the loop point because content isn't duplicated exactly once and shifted -50%; animated with `left` instead of `transform`; doesn't pause on hover; keeps running when reduced motion is on |
| Drag and drop | Drop fails because `dragover` didn't prevent default; drop zone flickers over child elements; no drag ghost; no touch support (native browser drag has no touch events) |
| Easing and springs | No easing set so it moves like a machine; elements ENTERING use an accelerating curve (entrances should decelerate); durations long enough to feel laggy; springs too bouncy (low damping) or sluggish (low stiffness); overshoot clipped by `overflow: hidden`. General rules: `motion-rules.md` |
| Text scramble | Width jumps because the font isn't monospaced; reruns every page update; screen readers read the garbage (real text must be in the label); doesn't switch off under reduced motion |

## Table 2. Confusable styles

Use when thinking up directions: a direction that names a style keeps its required signs; two directions in one round must not be neighbours in this table unless you deliberately push them apart in the "slides into" column.

| Style | Required signs | Slides into another style when |
|---|---|---|
| Glassmorphism | Translucent content panels; vivid background visible through; thin bright border; layered floating panels | **Liquid glass** if glass is only the control layer (bars, buttons, navigation) over solid content |
| Liquid glass | Glass is the control layer not the content; bends the image behind it rather than only blurring; adapts colour to what's under it; pill shapes, concentric radii | **Glassmorphism** if glass spreads to content cards over a decorative background |
| Holographic | Oil-slick colour gradients; silvery metallic base; pink-and-pale-blue sparkle | **Glassmorphism** if the metallic sheen is dropped and only a translucent panel remains |
| Neumorphism | Background and button same colour, one continuous surface; two soft shadows (light and dark); pressed state is inset; no borders, very low contrast (can fail contrast: be careful) | **Skeuomorphism** if the surface starts imitating real materials (leather, metal, glossy plastic); **Claymorphism** if blocks get their own colours and puff up from the background |
| Claymorphism | Two inner shadows plus one outer; very large radii; each block its own colour, raised on its own | **Neumorphism** if every block returns to the background's colour |
| Skeuomorphism | Nameable real materials; light source, bevels, inner shadows; real objects as metaphors; handcrafted detail | **Flat** if all fake depth is removed; **Neumorphism** if the material goes and only a soft surface remains |
| Flat | Solid 2D colour fields; no fake depth; simple icons; colour carries hierarchy | **Material** if tiers of elevation with stepped shadows are added; **Minimalism** if elements are cut until empty space is the main material |
| Material Design | Stepped elevation; digital paper layers; floating round action buttons; ink ripple on touch | **Flat** if all shadows and tiers are removed |
| Minimalism | Space as material; very few elements; narrow or monochrome palette; type as the hero | **Swiss** if everything sits on a visible mathematical grid, one neutral sans, left-aligned |
| Swiss grid | Mathematical grid; one neutral grotesque; left-aligned, ragged right; black, white and one accent; objective photography | **Minimalism** if the grid fades and only whitespace remains; **Bauhaus** if circles, triangles, squares and primaries become the stars |
| Bauhaus | Only circle, triangle, square; three primaries plus black and white; geometric lowercase type; flat colour fields | **De Stijl** if only rectangles on a black orthogonal grid remain; **Swiss** if geometry steps back for a type grid |
| Web brutalism (raw) | Browser-default materials (system fonts, blue links); document structure exposed; no decoration; dense, utilitarian | **Neobrutalism** if the rawness is "designed": thick black borders, hard offset shadows, bright flat blocks |
| Neobrutalism | Even thick black borders; hard offset shadows with no blur; bright flat colour blocks; large chunky headings | **Raw brutalism** if all colour and borders are stripped to browser defaults; **Memphis** if zigzag/dot/wave patterns take over |
| Memphis | Confetti-like scattered patterns; squiggles and zigzags; deliberately clashing colours; toy-like shapes with black outlines; layered without shadows | **Neobrutalism** if patterns recede and thick-bordered hard-shadow blocks remain. Not the same as "corporate Memphis" (flat illustrations of small-headed, long-armed people), which is an illustration style, not a layout |
| Risograph | A few inks overprinted; deliberate misregistration; ink grain; rough edges; two or three strongly contrasting colours | **Memphis** if grain and misregistration vanish and pattern becomes the theme; **Zine/collage** if torn paper, tape and handwriting appear |
| Zine / collage | Torn paper edges; visible tape; photocopy grain; handwriting mixed with typewriter; cut-and-paste layers with paper shadows | **Anti-design** if the paper quality goes and only digital chaos remains: clashing colours, broken grid, deliberately hard to use |
| Y2K chrome | Chrome and liquid metal; glossy plastic and gel; silver-blue iridescence; wide techno type | **Frutiger Aero** if nature (sky, grass, water) and clean humanist type are added; **Acid graphics** if black backgrounds, toxic neon, warped chrome |
| Frutiger Aero | Nature meets tech; glossy glass and water; sky blue, grass green; humanist sans | **Y2K** if nature is dropped and only chrome and silver-blue stay |
| Vaporwave | Pink-to-teal skies; Greek marble statues; Windows 95 frames; Japanese text; VHS noise | **Cyberpunk** if the ground is near-black, neon becomes glowing outlines, with HUD-like dashboards |
| Cyberpunk | Neon on near-black; thin glowing outlines; HUD readouts; monospace type | **Terminal** if only one phosphor colour on black remains, with scan lines and a blinking cursor |
| Art Deco | Mirror symmetry; sunbursts and fans; stepped forms; gold on black, gemstone colours; gilded capitals | **Art Nouveau** if rigid geometry gives way to whiplash curves and organic plants |
| Art Nouveau | Whiplash curves; organic ornament; earth and jewel tones; ornate serifs | **Art Deco** if the curves are straightened into symmetrical geometry |
| Line art | One stroke weight; no solid fills; one ink colour; precise like a technical drawing | **Hand-drawn / doodle** if the line wobbles and has pen character with hand-coloured fills; **Minimalism** if the drawing is pared away to space and type |
| Isometric 3D | 30-degree axes; no vanishing point; box forms; soft cast shadows; flat-filled faces | **Claymorphism** if forms round off, puff up and gain inner shadows |
| Holographic foil (metallic iridescent) | Reflective silver base; multi-point conic colour shifts that vary with angle; flat, no extruded depth | **Glassmorphism** if the metallic effect goes; **Y2K** if black chrome and wide techno type are added |
| Art Nouveau botanical | Whiplash lines; organic plants in one stroke; asymmetrical bending frames | **Art Deco** if straightened to symmetric geometry; **Vintage botanical illustration** if it turns into a labelled scientific plate |
| Mid-century modern | Balanced asymmetry; boomerangs and starbursts; mustard, burnt orange, teal on cream wood | **70s retro** if type is round and fat, rainbow waves, saturated colour; **Bauhaus** if only three basic shapes and primaries remain |
| Kawaii | Round-faced characters with blushing cheeks; stickers; milky pastels; sparse hearts and stars | **Claymorphism** if blocks inflate with inner shadows; **Geometric pastel** if characters and stickers are dropped |
| Papercraft | Sharp or serrated paper edges; each sheet has its own soft cast shadow; no tape | **Zine** if tape, photocopy grain, handwriting appear; **Material** if shadows follow stepped elevation and round floating buttons |
| Duotone | Only two ink colours across the page; photos turned two-tone | **Risograph** if misregistration, grain and a third overprint colour appear; **Minimalism** if photos return to natural colour |
| Solarpunk | Leaf and hexagon solar-panel motifs; cream, bucket-green, sun-yellow, terracotta | **Mediterranean** if hexagons and leaves go and arches and glazed tile arrive; **Art Nouveau** if vines become the lead line |
| Ukiyo-e woodblock | Black outlines around flat fields; indigo and vermilion; vertical title cartouches; red seal | **Line art** if colour fields go, leaving only line; **Engraving** if it turns into European hatched engraving |

Rare styles (steampunk, dieselpunk, biopunk, pixel art, LCARS, fantasy RPG, pop art, constructivism, surrealism, afrofuturism, Windows Aero, vernacular web) are not in the table; look them up when needed.

## Table 3. Everyday phrase -> standard name

When the user or client describes something in ordinary words, name it correctly and, if two readings are possible, confirm in one sentence ("you mean ..., right?").

| Described as | Standard name |
|---|---|
| "three lines that open a menu", "menu that slides in from the edge" | Hamburger menu + navigation drawer |
| "three dots", "more options button" | Overflow menu (kebab = vertical dots, meatball = horizontal) |
| "a box in the middle of the screen, background goes dark" | Modal dialog; the dark layer is the scrim/backdrop |
| "panel slides from the side" / "tray slides up from the bottom" | Drawer / bottom sheet |
| "click a photo and it enlarges on black" | Lightbox |
| "small text on hover" / "small box stuck to a button, with buttons inside" | Tooltip / popover |
| "hover a name and an info card appears" | Hover card |
| "suggestions as you type", "dropdown with search" | Combobox (autocomplete) |
| "press Ctrl+K to search commands" | Command palette |
| "row of labels that switch the content below" | Tabs |
| "joined buttons, pick one" | Segmented control (toggle group) |
| "click a question and the answer unfolds" | Accordion |
| "small message in a corner that disappears" | Toast (snackbar) |
| "grey blocks shimmering while loading" / "spinning circle" | Skeleton / spinner |
| "circle that fills", "percentage bar" | Progress ring / progress bar |
| "faint text in the field", "red asterisk", "small line under the field" | Placeholder, required marker, helper/error text (all part of the form field) |
| "on/off slider" / "tick box" / "round dot, choose one" | Switch / checkbox / radio |
| "red dot with a number on an icon" / "rounded tag with an x" | Badge / chip (tag, pill) |
| "Home > Products > ..." | Breadcrumbs |
| "top bar stays put on scroll" / "sticks once you scroll to it" | Fixed header / sticky |
| "blue outline around a button when I press Tab" | Focus ring |
| "the screen before there's anything in it" | Empty state |
| "long text cut off with three dots" | Truncation (ellipsis, line clamp) |
| "Pinterest-style grid, uneven image heights" | Masonry |
| "grid of big and small rounded tiles, Apple-style" | Bento grid |
| "logo strip that scrolls by itself" | Marquee (logo ticker) |
| "bouncy, overshoots slightly then settles" / "moves stiffly like a machine" | Spring animation / missing easing |
| "letters shuffle then resolve into the real text" | Text scramble (decode effect) |
| "frosted-glass cards you can see colour through" | Glassmorphism |
| "water-drop buttons like new iOS" | Liquid glass |
| "buttons that rise out of the background with two soft shadows" | Neumorphism (soft UI) |
| "puffy, clay or toy-like blocks" | Claymorphism |
| "looks like real objects: leather, paper, glossy buttons" | Skeuomorphism |
| "thick black borders, hard shadows, bright colours" | Neobrutalism |
| "page that looks like no CSS was written" | Raw web brutalism |
| "white, airy, few things" / "tidy grid, sans-serif, one accent" | Minimalism / Swiss |
| "glossy chrome from the year 2000" / "blue sky, green grass, aqua glass, Vista era" | Y2K / Frutiger Aero |
| "pink and purple, Greek statue, Windows 95" / "neon on black, sci-fi movie" | Vaporwave / Cyberpunk |
| "gold on black, sunbursts, 1920s luxury" | Art Deco |
| "misprinted colours, grainy, indie poster" / "torn paper, tape, cut-and-paste" | Risograph / Zine collage |
| "people with tiny heads and long arms, flat colours, on corporate sites" | Corporate Memphis (illustration style) |

*Approach learned from `joeseesun/qiaomu-ui-learn` (MIT); every row here was written fresh and none of that repo's data is copied.*
