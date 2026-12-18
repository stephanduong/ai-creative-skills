# Vocabulary: light, Kelvin, focal length, surfaces

Generic words produce generic images. Every prompt must state: **light direction + light quality + Kelvin
+ how shadows fall + focal length + aperture + point of focus.** The numbers are creative suggestions,
not real camera settings.

Stills use "85mm-equivalent" style focal lengths (the language of product photography that image models
know). For video use the field-of-view-in-degrees table of your video-prompt skill. Quick conversion:
24mm ≈ 84°, 35mm ≈ 63°, 50mm ≈ 47°, 85mm ≈ 29°, 100-135mm ≈ 18°.

## Light direction (always state)

| Write in the prompt | Meaning |
|---|---|
| `key light 45° camera-left` / `45° camera-right` | classic three-quarter main light |
| `frontal flat fill` | flat frontal light: marketplace, beauty |
| `overhead beauty dish` | beauty dish from above |
| `three-quarter back rim light` | rim from behind, separates product from ground |
| `low raking side light` | low light from one side, brings out texture |
| `butterfly light from above the lens` | light above the lens, glamour-portrait style |
| `high 45° portrait key with a small triangle of light on the shadow cheek` | triangle portrait light |
| `soft fill from below the lens` | fill from below |

## Light quality (always state)

| Write in the prompt | Meaning |
|---|---|
| `large softbox diffusion` | wide soft source |
| `hard direct strobe` | hard light, crisp-edged shadow |
| `flagged spill shaped by a gobo` | blocked and shaped light patch |
| `gridded spot` | narrow controlled beam |
| `bounced fill from a white card` | fill bounced off a white card |
| `even skylight` | even diffused sky |
| `dappled leaf shadow` | dappled leaf shadows |
| `motivated practical light` | a visible source in the scene (lamp, candle) |
| `tall white panel reflection and a narrow dark flag` | shape edges on glass and metal without glare on the label |

## Colour temperature (always give a Kelvin number)

| Source | Kelvin | Feel |
|---|---|---|
| Candle | 2000-2800K | warm, private |
| Indoor incandescent | 3000-3400K | cosy |
| Warm mixed indoor | 3500-4000K | lived-in home |
| Fluorescent, mixed | 4000-4500K | neutral indoor |
| Neutral daylight | 5000-5500K | studio standard |
| Overcast | 6000-6500K | cool, soft |
| Blue hour, shade | 7000K and above | cool, dramatic |

Write "4500K mixed window and tungsten", not "warm light". Keep one white balance within an image.

## Focal length and aperture

| Equivalent focal length | Use for |
|---|---|
| 24mm | spaces, environments, slight distortion |
| 35mm | lifestyle, documentary, phone look |
| 50mm | like the eye, neutral |
| 85-105mm | portraits, packshots, flattering compression |
| 100mm macro | extreme close detail (droplets, fabric weave, label) |
| 135mm | strong subject separation |

| Aperture | Depth |
|---|---|
| f/1.4 | very shallow, dreamy background |
| f/2-2.8 | shallow, separates the subject |
| f/4-5.6 | medium, subject and setting both read |
| f/8-11 | deep, everything sharp (packshots, sculptural arrangements) |

Depth phrases: `shallow depth of field with soft background blur` / `medium depth of field separating the
product from the room` / `deep focus from foreground to background`. Always say where it is sharp: "sharp
focus on the label". For a flat label, keep the camera parallel to the label face.

Shot size and angle: detail close-up, close-up, medium, wide; eye level (neutral), low (heroic), high
(shows composition), straight overhead (flat lay). A still has no camera movement; describe the frame and
signs of motion. Avoid contradictory pairs: overhead and eye-level together; deep focus and extreme
background blur on one plane; harsh sun and overcast at once.

## Shadows (always state)

- `soft falloff with a gradual transition`
- `crisp-edged shadow from a hard source`
- `contact shadow only at the base, none on the backdrop`
- `broken dappled shadow from foliage`
- `deep shadow side with a little selective fill`
- `gentle wrap-around from a large diffused source`

A small source gives crisp shadows; a large source gives soft ones. Shadow direction follows the source.
Shadows are not always black.

## Surfaces and backdrops

seamless studio paper, linen, rough oak or walnut, polished marble, raw concrete, brushed metal, velvet,
aged leather, old paper, glazed ceramic, woven rattan, honed stone.

Texture details: `tack-sharp surface detail`, `condensation droplets on the glass`, `fine dust catching the
light`, `realistic fabric weave`, `individual hair strands`, `fine skin texture`.

## Palettes (always specific)

Examples: `warm earth — terracotta, ochre, dried sage`; `cool neutral — bone white, soft grey, deep navy`;
`deep green range from forest to moss`; `warm cream with an oxblood accent`; `pastel trio — dusty rose,
sage, butter cream`; `black with a single saturated red accent`. Tie colour to material and light: "a
matte cream tube catching soft 5000K window light", not a bare list.

A brand HEX code is only the target colour; it does not guarantee the pixels hit the code once light falls
on them. Exact colour needs correction in Photoshop.

## Atmosphere (only with a reason)

`a shaft of light through dust`, `steam rising from the cup`, `soft window light through a sheer curtain`,
`low golden backlight with a soft lens flare`, `morning haze`, `candle under-fill`, `cool overcast with even
soft tones`. Do not add haze, light rays or rim glow when the scene gives no reason.

## Style sentences instead of names

Instead of a photographer's or magazine's name, choose a technical group:

| Direction | Description |
|---|---|
| Clean, minimal product | `geometric colour blocking, clean minimal staging, playful but precise arrangement` |
| Luxurious, dramatic product | `museum-quality still life, sculptural single-source light, deep controlled shadows` |
| Warm lifestyle | `warm soft natural light, hand-crafted props, lived-in editorial feel` |
| Food and drink | `appetising editorial food styling, natural side light, honest textures` |
| Beauty | `glossy beauty editorial, sculpted soft light on skin, precise catchlights` |
| Fashion editorial | `high-fashion editorial, confident posing, dramatic controlled light` |
| Street | `candid street-style framing, available daylight, real city texture` |
| Outdoors | `sunlit natural lifestyle, atmospheric documentary feel` |
| Interiors | `refined interior editorial, calm daylight, considered object placement` |
| Surreal | `surreal high-concept still life, impossible staging rendered photoreal` |
| Nostalgic | `nineties film look, soft fade, fine grain` |

Choose sentences of one character; do not mix surreal with clean minimal, or gloomy with bright lifestyle.

## Quality phrases (at the end, pick 2-3)

`tack-sharp commercial photography`, `ultra-realistic materials`, `editorial commercial standard`,
`professional retouching standard`.

## Words not to use in prompts

| Do not write | Write instead |
|---|---|
| good lighting | direction + quality + Kelvin |
| nice background | surface + colour + tonal transition |
| beautiful product | angle, composition, focal-point role |
| professional photo | a specific commercial image type + focal length |
| high quality | tack-sharp, ultra-detailed |
| realistic | photoreal + a specific material |
| modern style | a specific palette, materials, composition |
| luxury, premium (alone) | restraint, controlled reflections, composition; do not sprinkle gold everywhere |

Also review each key verb and adjective: vague or emotive words cause defects; prefer physical, visible
descriptions.
