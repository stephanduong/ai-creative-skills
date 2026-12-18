# Four-angle white-background reference sheet (type 11)

Purpose: one "standard image" of the product that later images and AI video can follow, so the product
does not change shape or label between scenes. Like a character sheet, but for an object.

## Before you start

- **You need real photos of each side that will show:** front, back, side. For a side with no photo, ask
  as options: "Yes, I'll send it" (Recommended) / "No, make a concept version for that side" (gain: all
  four angles exist; loss: text and detail on that side are invented, not for client use). For a concept
  version, leave the unseen side plain with no text and say "concept only" in your report.
- **Dimensions:** ask for the real size (height x width x depth) if available. Never infer size from
  volume (30 ml tells you nothing about the bottle's height). With no measurements, call it "assumed size"
  when you report.
- Best reference photos: straight-on, well lit, sharp, plain background, no glare on the label.

## Default format: one 16:9 image with four panels

Four equal panels, left to right: **front, a 90-degree side (the product's right), back, three-quarter (45
degrees from front-left)**. Same size, same baseline, a plain off-white background, even controlled light.

Why one image with several panels: the model draws the same product in every panel, so the angles match.
The finished image goes straight into video as a reference.

```
[REFERENCE ROLES]
<front photo: exact silhouette, cap, colour, front label wording>; <back photo: rear label layout and
wording only>; <side photo: profile depth and side details only>. Ignore all their backgrounds and light.

[FRAME]
Create a photorealistic 16:9 product reference sheet with exactly four equal-width panels on one
continuous neutral off-white seamless background. Left to right: the straight front view; the exact
90-degree right side view; the straight back view; a three-quarter view turned 45 degrees from the
front-left. The same single product appears in every panel at identical scale, standing upright on one
common baseline, with clear space around it. No props, captions, panel dividers or extra products.

[PRODUCT]
<exact product: shape, height-to-width relation, cap / closure, seams, material, finish, colour>.
Front label reads "<exact text>". Back label reads "<exact text>" (only if the back photo exists).
<If a side was never photographed: "The <side> is plain, with no text or markings.">

[LIGHTING]
Even diffused studio light from a large overhead softbox and two side panels, 5500K, soft contact
shadow directly under each product only, no shadow on the backdrop. Label fully readable, no glare
across the text.

[LENS & CAMERA]
Long-lens straight-on technical packshot look, about 100mm-equivalent, camera level with the product
centre, f/11, everything sharp.

[CONSISTENCY]
Match material, colour, label placement and proportions across all four panels.

[AVOID]
<universal + label text> + perspective distortion, tilted product, different product sizes between panels.

resolution: 2k
```

## Split format: four separate 1:1 images

Use when the user needs each image separately (marketplace listing, video needing one angle at a time).
How to keep the same product:

1. Make the **front** image first (one confirmation). Check the three criteria; the user approves.
2. For the other angles: attach the real product photo (preferred) or the approved front image as the
   reference, change only the camera angle and keep light, background and scale. One confirmation per
   angle.
3. Always anchor on the approved original, not on the image just made for another angle (chaining images
   drifts).

A different product gets a new sheet; never borrow another product's images.

## Extra checks for the four-angle sheet

- Exactly 4 panels in the right order; the side view is exactly 90 degrees, not a three-quarter.
- Same size and baseline; cap, seams, curvature and quantity match in every panel.
- Label text is right on sides that have photos; sides without photos are plain.
- One background colour, no shadow on the backdrop, no panel dividers.

The result is a "creative standard", not a technical drawing for manufacturing; if the label must be
exact for a client, place the real label by hand.

## Handing off to video

Give the four-angle sheet to a video-prompt skill as the product reference, and state its role in words:
"the product reference sheet supplies only the product's shape, colour and label — ignore its white
background and layout". Do not attach it at the same time as a first-frame image (see the first-frame
rule in the video-prompt skill you use).
