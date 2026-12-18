# Safe zones by platform and ratio

All figures below are **conventions** (based on how platforms usually overlay their interface on images). They have not been verified in any particular app, and platforms change their interfaces over time. What to do: post a test image, take a phone screenshot, measure, then correct this table (and note the date).

## 1. Table by platform and ratio

Percentages are of the image's own edge. "Top" and "bottom" are the image's top and bottom edges.

| Platform, placement | Ratio | Top | Bottom | Left / right | Notes |
|---|---|---|---|---|---|
| Facebook feed | 4:5, 1:1 | 6% | 6% | 6% | some placements slightly crop 4:5; keep the subject central |
| Facebook, video cover (Watch) | 16:9 | 6% | 12% (playback bar) | 6% | a duration label sits at the lower right |
| Facebook Reels, Stories | 9:16 | 14% | 20% | 6% | name, buttons and reply box overlay |
| Instagram feed | 4:5 | 6% | 6% | 6% | the profile grid crops to the central 3:4: the subject must survive in the central 3:4 |
| Instagram Stories | 9:16 | 14% | 20% | 6% | |
| Instagram, Reels cover | 9:16 | 14% | 20% | 6% | the grid crops 3:4: keep the cover title inside the central 3:4 |
| TikTok (images, covers) | 9:16 | 12% | 25–30% | left 6%, right 15% | right-hand button column; caption and sound at the bottom |
| YouTube, video cover | 16:9 | 6% | 8% | 6% | the lower-right ≈12% × 8% is covered by the duration label; the image must read at very small size |
| YouTube Shorts, cover | 9:16 | 12% | 25% | left 6%, right 15% | |
| LinkedIn feed | 1:1, 4:5 | 8% | 8% | 8% | keep it tidy; small text compresses badly |
| Threads | 4:5, 1:1, 9:16 | 6% | 6% | 6% | 9:16 follows the Stories-like zones |

## 2. How to write it into the prompt

Translate it into sentences about the scene's own zones; do not write the bare phrase "safe zone" (the model does not know what it means):

```
Keep the subject's face and the main object inside the central 60% of the frame height; the top 14% and
the bottom 25% hold only soft background tone (sky, blurred wall, shadow), never a flat band. The right
15% of the frame carries no important detail.
```

For a 16:9 YouTube cover:

```
One large subject filling about 55% of the frame height, high contrast against a simple darker ground;
the bottom-right corner (12% x 8%) holds no detail or text.
```

## 3. Changing ratio between platforms

- Never stretch or crudely crop an image that has people or text into another ratio; recompose with the anchor image as a reference: `Keep the same lighting, palette and subject; recompose for 9:16, subject in the central 60% height.`
- A tool without 4:5: make 3:4, the poster crops to 4:5, keeping margins so the crop loses nothing.
- Ultra-wide formats (page covers, banners) are outside the scope of this skill.
