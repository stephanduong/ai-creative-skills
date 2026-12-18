# Materials, scale and realism

Read when the product has glass, metal, clear plastic, paper, leather, fabric, wood, stone or liquid; and
when hands hold it or the scale must be right. Describe in words; image models are not 3D renderers, so
do not write software-style material parameters.

## Material table

| Material | Describe in the prompt | Defects to rule out |
|---|---|---|
| Clear glass | thickness at base and rim, background refracted through the glass, mirror-like highlights, the curved liquid surface inside | becomes a solid plastic block, absurd interior, doubled highlights |
| Frosted glass | diffused light passing through, soft highlights, thicker edges | becomes opaque chalk or clear glossy glass |
| Matte plastic | mould seam if any, satin surface, diffuse translucency, light walls and cap | becomes heavy crystal or metal |
| Clear plastic | thin walls, soft edge reflections, seams, slight tint | becomes thick luxury glass |
| Polished metal | strong environment reflection, shaped highlights, coloured metal reflects its tint | becomes flat grey paint or blown-out white |
| Brushed metal | fine grain in one direction, reflections stretched along the grain, moderate edge highlights | random deep scratches, or a chrome mirror |
| Painted metal | colour of the coating, highlight of the paint layer, bare metal only at genuinely worn edges | paint that looks like metal everywhere |
| Matte paper, card | paper fibres at the right scale, soft bounce, crisp ink, folded edges | plastic-like gloss, excessive grain |
| Glossy or foil label | follows the curve, controlled reflection; foil only where there is foil | a flat logo floating, all text turned foil |
| Cotton, linen | weave at thread scale, natural folds from seams and gravity, diffused highlights | rubbery look, painted-on folds |
| Silk, satin | flowing folds, directional sheen, soft highlight transitions | liquid chrome |
| Leather | fine grain, thickness, stitching, sheen varying with wear | uniform plastic, giant pores |
| Human skin | slight colour variation, softness, natural highlights, moderate pores at close range | waxy face, pasted-on pores, perfect symmetry |
| Hair | directional strands, flyaways only where natural, scalp and parting | helmet hair, artificially sharp strands |
| Wood | grain of the right species along the structure, pores, end grain, sensible joints | grain running through joints illogically |
| Stone, concrete | aggregate at the right scale, pores, chips; matte or honed as asked | uniformly polished stone, exaggerated dirt |
| Liquid | viscosity, surface tension, droplets, contact points, refraction | droplets hanging with no action, impossible fill levels |
| Glazed ceramic (extra) | glossy glaze with depth, thinner glaze at edges, unglazed bare base | plastic-like gloss |
| Device screen glass (extra) | blurred environment reflection, rounded edges, bezel | an over-bright glowing screen when not asked |

Keep the distinctions clear: base colour is not the light on it; matte is not glossy; rough is not
textured; metallic is not non-metallic; translucent is not transparent. **Do not turn plastic into glass
or brushed metal into chrome** unless the user asked.

Glass and metal: shape reflections with a large white panel, a dark flag and a narrow strip light; a
highlight must never cover label text. White on white: keep the outline with edge contrast and a real
shadow. Black products: controlled highlights; do not let black turn grey.

## Scale and size

- Use real measurements if you have them (height x width x depth). Never infer from volume, from a cropped
  image or from the product category.
- With none: say "assumed size" when you report; sample figures in any document are only assumptions.
- Image models do not follow numbers: describe size by comparison to a visible object plus a number ("the
  bottle is about as tall as the hand is long, roughly 11 cm"). Place the comparison object at the same
  depth as the product.
- Held products: the product sits between thumb and fingers; fingers wrap round the form; the label shows
  as it would when held. Do not enlarge the product to fill the frame: move the camera closer, crop, or
  use a studio image. A macro close-up can look large in the frame while small in life.
- A deliberately giant product (surreal ad): say it is surreal and give several comparison objects.
- Furniture: use doors, tables, chairs and stairs of familiar size as anchors; keep vanishing points and
  floor plane consistent.
- Scale-dependent details (wood grain, pores, stitching, droplets) must not be enlarged arbitrarily.

## Making it sit in the scene

- **Gravity and support:** the base touches the surface, cushions dent, feet rest on the ground, a hand or
  stand holds the object. Liquid in a standing bottle has a level surface under gravity, not tilted with
  the bottle.
- **Occlusion:** foreground overlaps in the correct order; fingers do not pass through packaging; straps
  do not float.
- **Light:** the same source and ambient colour for product, person and scene; sensible relative
  brightness; shadow direction and softness match the source.
- **Optics:** perspective, depth, sharpness, grain and contrast agree; a still object on a table is sharp.
- **Detail:** wear matches condition (a new premium box has no scratches); no repeated texture like a
  stamp; no halo from over-sharpening.

## Checking against the real product

Compare shape and label to the front, back and side photos first. Dimensions are checked separately; do
not trust the generated image for size. If text or shape must be exact, place the real label by hand or
photograph the real product. A generated image is a creative image, not a production print.
