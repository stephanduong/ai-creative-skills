# Banners and multi-image sets (types 8-10)

Multi-image sets always follow this order: **outline → user approves → lock the visual system → first
image as the anchor (one confirmation) → each next image (one confirmation each)**. If one image drifts
from the system, fix only that image, not the whole set. Merge the AVOID block from `avoid-and-text.md`.
The `[STYLE]` line states technical traits only, no person's name.

---

## 1. Banner

A wide image for a web header, landing page, email or campaign. One strong anchor; the brand mood reads in
under a second; it survives cropping to other ratios.

| Variant | Use for |
|---|---|
| Cinematic product | premium launches, home page |
| Wide scene | identity images, lookbook cover |
| Editorial portrait | personal brand, founder story |
| Brand atmosphere (no product) | colour-led banners: texture, gradient, light play |
| Wide studio product | category banner, promo header |
| Seasonal campaign | holidays (see axis 2 in `single-shots.md` section 6) |
| Panoramic nature | travel, outdoors |
| Split | comparison, two messages |

```
[FORMAT]
Wide <ratio> banner composition.

[FOCAL SUBJECT]
<product / scene> placed on the <left / right> vertical third, about <NN>% of the frame width.

[COMPOSITION]
Strong horizontal flow, leading lines toward the product, foreground / midground / background layers.
One soft out-of-focus foreground element for depth. Key subject inside the central safe zone for mobile crops.

[ATMOSPHERE]
<calm / fresh / premium / energetic>, <depth cue>.

[LIGHTING]
<by brand tier, see below>, <Kelvin>, <shadow behaviour>.

[LENS & CAMERA]
<24mm, 35mm or 50mm-equivalent>, <deep focus for setting / shallow for separation>.

[COLOR PALETTE]
<2-3 brand tones>, rich tonal range.

[TYPOGRAPHY or COMPOSITION FOR TEXT OVERLAY]   (only text case 1 or 2)

[AVOID]
<universal + stock feel> + flat lighting.

resolution: 2k
```

Light by brand tier: premium (hard rim light over deep shadow, one main source); approachable (soft
window light, warm, low contrast); energetic (strong direction, saturated colour, deep shadow); calm
(diffused overcast, light haze); fashion (golden hour, a little lens flare).

Ratios: web 16:9 (default); ultra-wide 21:9; email 3:1 or 2:1; LinkedIn personal cover 4:1; YouTube
channel 16:9; X 3:1. If the model cannot make a very long ratio, make 16:9 and let the user extend or crop
(ask before using an image-extension tool because it costs credits).

Banner with a headline: recommend text case 2 (the user places text). If the text is the main part →
`image-poster`.

---

## 2. Carousel

3-10 images forming one arc: open → body → close / call to action. They must share one visual system so
swiping feels continuous.

| Story frame | Image order |
|---|---|
| Product launch | curiosity opener → product reveal → point 1 → point 2 → (real proof the user supplied) → call to action |
| Tips and how-to | opener → tip 1 → tip 2 → … → summary |
| Process | before → step 1 → step 2 → step 3 → after (skincare: usage routine, never skin results) |
| Recommendation list | cover → item 1 → item 2 → … → call to action |
| Brand story | opener → context → realisation → close → call to action |
| Comparison | opener → option A → option B → comparison → recommendation |
| Deep dive on one product | overview → detail 1 → detail 2 → in use → call to action |
| How it is made | opener → step 1 → … → finished product |

**Step 1, the outline** (present to the user, approve / needs changes):

```
Image 1: opener — close-up of the product, sparks curiosity
Image 2: reveal — full product clearly visible
Image 3: point 1 — close detail of the pump head
Image 4: in use — a hand holding it in the bathroom
Image 5: close — product on a plinth, strong composition
```

**Step 2, lock the visual system** and copy this block verbatim into every image:

```
[VISUAL SYSTEM — identical on every slide]
Palette: <2-3 tones>
Surface / backdrop: <one surface>
Lighting: <one setup: direction, quality, Kelvin>
Camera height and angle: <one choice>
Composition rule: <one choice>
Style: <technical descriptors>
```

**Step 3, each image:**

```
[VISUAL SYSTEM]
<copied verbatim>

[SLIDE <N> OF <TOTAL>: <title from outline>]

[CONTENT]
<what this slide shows>.

[COMPOSITION VARIATION]
<how the framing differs while keeping the composition rule>.

[AVOID]
<universal + stock feel> + palette, light or surface that differs from the other slides.

resolution: 2k
```

Text: if you use text case 2, apply it the same way on every slide.

Check the whole set first, then each image: continuous palette, same light direction, same surface, arc
in the right order.

Ratios: Instagram 4:5 (default); older Instagram 1:1; LinkedIn 1:1; Facebook 1:1 or 4:5; TikTok 9:16.

---

## 3. Ad set

Several still images for paid ads, each with a different approach angle, all sharing one visual system.
Saturation and contrast slightly above ordinary posts so they stand out in a feed, but no neon and no HDR
halos.

| Approach angle | How to show it | House rule |
|---|---|---|
| Problem → solution | show an everyday irritating situation | skincare: the situation (dry skin in air-conditioning), never a disease, never a promised cure |
| Transformation | the desired state | skincare: a feeling, never a before/after skin result |
| Social proof | the product with trust signals | only figures and praise the user supplied and that are real |
| Curiosity gap | an image that raises a question | |
| Aspirational life | the life the product opens up | |
| Detail zoom | close-up of one difference | only real differences |
| Comparison | side by side | no names, never draw a competitor's product |
| Urgency, scarcity | time or limited-quantity cues | only when the promotion is real |
| Founder | a personal image led by the founder | needs a real photo of that person |
| Bold statement | strong, dramatic image | |
| Unboxing | excitement, reveal | |
| Behind the scenes | the making, honest | only when the user has a real process |

Ratios by platform: Instagram feed 4:5; Instagram story and Reels cover 9:16; Facebook feed 1:1; TikTok
9:16; Pinterest ads 2:3; Google Performance Max 1:1 and 16:9; LinkedIn 1:1. (Some ad-studio tools have no
4:5 and use 3:4 instead: verify when you run.)

**Suggested default set** (the user approves or edits before you start): 5 images: aspirational life 4:5;
detail zoom 4:5; transformation (a feeling) 9:16; social proof 1:1 (only with real proof; otherwise swap in
unboxing); curiosity gap 9:16.

```
[VISUAL SYSTEM — identical across the pack]
Palette: <2-3 brand tones + one high-saturation accent>
Surface / backdrop: <one>
Lighting baseline: <direction and quality; may shift slightly per angle>
Composition rule: <rule of thirds, strong hierarchy>
Style: <technical descriptors>

[VARIANT <N>: <angle> — <ratio>]

[HOOK VISUAL]
<the picture that delivers this angle>.

[COMPOSITION]
<framing>, eye lands on the product within half a second.

[LIGHTING]
<tuned to the angle: dramatic / warm / clean>.

[CONTRAST & SATURATION]
Vivid colour and strong contrast for a busy feed, deep shadows and bright highlights, no neon cast, no HDR halos.

[TYPOGRAPHY or COMPOSITION FOR TEXT OVERLAY]   (only text case 1 or 2)

[AVOID]
<universal + stock feel> + palette that differs from the pack, flat lighting.

resolution: 2k
```

Ad text that goes with the images is written in `writing-ad-copy`. Let the user place the text inside the ad
builder (text case 2).
