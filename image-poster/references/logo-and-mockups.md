# Logos, product ads vs brand ads, mockups with text

## 1. Product ad vs brand ad

Ask (as options) before building the text table when unclear:

| | Product ad | Brand ad |
|---|---|---|
| Hero | one specific product (real photo) | the name, symbol and spirit of the brand |
| Logo | small, in a corner, placed from the original file | larger, a second focal point, placed from the original file |
| Text | product name, real features, price, button | tagline, values, greeting; no benefit promises for a specific product |
| Reference images | real product photo | mood images, colours, logo |

**Never mismatch logos.** A product goes only with the logo of the brand that owns it. If the user works
with a distributor or several brands, state in "My understanding" which logo and which brand goes with
which image. If unsure, ask; do not guess. Never place brand A's logo or colours on brand B's product, and
never draw a competitor's product or logo.

A client with several products: one image per product, one text table each.

## 2. Logos: use the original file, never let the AI redraw

- The logo belongs to the client. The AI must not redraw it, recolour it or change its proportions.
  Recolouring (single colour, white, black) is done in the user's software from the vector file, never by
  AI.
- Three ways to place a logo, in order of preference:
  1. **Leave a corner clear and have the user place it by hand** (Photoshop, Canva, Figma) from the
     original file. Default for posters, banners and flat cards; the only stroke-exact way. Printed
     posters and flat cards always use this.
  2. **Attach the logo file (PNG/JPG, not SVG) as a reference** in step 2 (a text-strong model), with a
     placement-lock block (section 3), then inspect closely. Use it when the logo must wrap an object
     (curved label, fabric, packaging).
  3. **Deterministic compositing with an image-editing tool** (exact size and position) when the user
     agrees and the tool exists. Do not write placement code on the user's machine without asking.
- Choose the logo version that suits the background: full colour on light or plain backgrounds; black or
  white on opposite backgrounds. Check each part of the logo against what is directly behind it: a blue
  logo on a blue band can vanish even when drawn correctly. If contrast fails, move the logo to a
  contrasting surface; do not recolour it without asking.
- A logo with a wordmark: the wordmark is part of the file, never reprinted by AI.
- A logo the AI redrew wrongly (warped letters, different symbol) is a serious defect, not "close enough".
  Tell the user and switch to way 1.
- Uploading a logo to an external service: tell the user the first time ("this logo will be sent to
  [service]'s servers").
- Redrawing a logo as a vector or making a new logo: `image-logo`.

## 3. Mockups with text: two steps

A mockup in this skill is an image where an object or screen carries text: a poster on a wall, a sign, a
promo board, a screen showing a banner. Identity mockups (packaging, apparel, bags, vehicles) and brand
books: `image-brand-book`.

When the AI draws scene and text together, the text tends to fail. Work in two steps, one confirmation
each:

1. **Step 1: build the scene with a blank surface.** Use a scene model (see the SKILL.md model table).
   Describe the object, light, camera and materials; keep the target surface blank: "no letters, no logo,
   no pseudo-text".
2. **The user approves the scene** (approve / needs changes). No step 2 before approval.
3. **Step 2: fill in text.** Attach the approved scene as the reference (call it "the approved blank
   scene"), add the logo or text with a text-strong model, and keep everything else unchanged.

```
[REFERENCE ROLES]
The approved blank scene supplies everything: camera, crop, objects, light, shadows, materials,
perspective, background — keep all of it exactly. The logo file supplies only the mark, exact
spelling, shape, proportions and colour — do not redraw it.

[PLACEMENT LOCK]
Target surface: <exact panel / face / sign area>.
Position: <alignment and location, e.g. horizontally centred in the upper third>.
Scale: the text/logo block occupies <about NN%> of the surface width with <clear-space margin> around it.
Orientation: follow the surface perspective without changing the proportions of the logo.
Colour: use the <full-colour / black / white> version exactly because <contrast reason>.

[TEXT TO RENDER — verbatim, nothing else]
T1: "<exact text>"
Render exactly this text and no other text anywhere.

[PHYSICAL BEHAVIOUR]
<printed, painted, backlit, embossed… follow folds, grain, reflections, occlusion of the surface>

PRESERVE EXACTLY: every other part of the scene, unchanged.
```

- Flat, front-facing surfaces (a poster taped to a wall, a straight screen, a card): placing by hand or
  with an editing tool (section 2, ways 1 or 3) is more exact than letting the AI redraw.
- Curved surfaces, wrinkled fabric, metallic finishes, engraving: let the AI draw it (way 2) and inspect
  folds and reflections; if the logo is wrong, retry once with a tighter lock; if still wrong, place it by
  hand.
- Do not let the model invent small text on packaging, labels or screens ("fake microcopy"): write "no
  other text".
- Several mockups from one scene: use one master scene for the whole family and change only the applied
  part or the colour; do not generate a new scene every time.
- A mockup is a flat image without editable layers; if the user wants an editable version, build the text
  layout in Canva/Figma.
