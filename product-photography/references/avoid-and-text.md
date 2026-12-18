# The AVOID block and the text rules for images

## Why images get an AVOID block

The prompt body is written as affirmative sentences. On image models such as Nano Banana Pro and
Seedream, a short `[AVOID]` block at the end still helps stop the usual defects (warped text, extra hands,
flat colour bands). Name only the defects this kind of image genuinely suffers; do not list everything.

## How to merge

Exactly one `[AVOID]` block at the end, merging the groups you need and dropping duplicates:

1. General group: always.
2. People group: when there are hands, a face or a person.
3. Label-text group: when a label or brand is visible on the product.
4. Stock-photo group: lifestyle, banner, ad set, Pinterest, carousel.
5. Restyle group: type 6.
6. Calm-zone group: when using text case 2.
7. Lines specific to the image type (given in each section of `single-shots.md`, `set-formats.md`).

## The groups (rewritten compactly; pick only the lines that fit)

**1. General**

```
no AI artefacts, no smeared or invented lettering, no plastic or waxy surfaces, no cartoon rendering,
no extra fingers or limbs, no melted or doubled objects, no HDR halos or oversharpening, no flat
fluorescent light, no harsh on-camera flash, no stock-photo poses, no unrelated logos, no watermarks or
signatures, no artificial sheen on skin or hair, no flat solid colour bands or empty rectangles that
break the scene
```

**2. People**

```
no distorted or uncanny faces, no uneven eyes, no extra teeth, no warped hands or fingers, no plastic
or over-smoothed skin, no orange tan, no doll eyes, no rubbery skin, no bent jewellery or glasses, no
stiff unnatural posture
```

**3. Label text**

```
no warped label text, no garbled letters, no invented brand names, no melted type, no duplicated
labels, no made-up logos
```

**4. Stock-photo feel**

```
no generic stock-photo look, no over-staged scene, no unrealistically spotless rooms, no forced perfect
symmetry, no clip-art or flat illustration mixed into the photo, no pasted-on background
```

**5. Restyle**

```
no mixing of looks — commit fully to the chosen style, no half-applied transformation, no leftover look
from the source image
```

**6. Calm zone (only text case 2)**

```
the calm area is part of the real scene (sky, blurred background, surface texture, atmospheric
gradient), never a hard-edged solid rectangle, never an artificial flat band, never an empty zone cut
off from the rest of the image
```

## Text on the image: three cases

The model's default is free composition. Forcing an "empty area" makes it paint a flat colour band or
opaque gradient, which always looks bad. So there are exactly three cases:

**Case 1. The user gives specific text to print.** Write it into the prompt as part of the composition:

```
[TYPOGRAPHY]
Integrated typography in the scene reads "<exact text>", set in <bold sans-serif / refined serif /
hand-lettered / clean modern>, placed <where it sits naturally in the composition>, in a colour that
contrasts with what is behind it.
```

- Verbatim in quotation marks, exact case and marks.
- Check spelling on the 2K image before upscaling: upscaling cannot fix wrong text.
- Accented languages, long text, several lines: AI often drops marks. Recommend case 2 and compositing the
  text by hand, or work in two steps (build the scene first, then fill the text with GPT Image). If the
  text is the main part of the image, switch to `text-heavy-poster`.

**Case 2. The user will add text themselves** (Photoshop, Figma, Canva, an ad builder). Only when the user
says so clearly:

```
[COMPOSITION FOR TEXT OVERLAY]
Keep one part of the frame calm and even in tone — a soft natural gradient, atmospheric blur or smooth
surface — so text can be added later. This area belongs to the scene (sky, blurred background, surface),
not a hard-edged empty rectangle.
```

Never write `clean negative space`, `reserved white space` or `empty space`: those phrases make the model
draw a flat band. Add AVOID group 6.

**Case 3. The user says nothing about text (default).** Do not mention text or a text zone. Let the model
compose freely for the best picture.

## Text on the product label (different from advertising text)

- Copy every word readable on the real product photo verbatim, in quotation marks, and say where it sits
  ("front label reads \"...\" in the upper half").
- Small text you cannot read on the source photo: do not guess. Ask the user, or leave that part out of
  the prompt and let the model keep what the photo shows.
- Sides with no photo: leave them plain; do not invent text or legal information (ingredients,
  certifications, expiry dates).
- Logos and labels that must be exact: place by hand in Photoshop after the image exists.
