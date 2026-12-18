# Fixing images: one thing at a time

## When to fix

- An error you **saw on the real image** (you viewed the pixels), or exactly one spot the user named.
- You cannot see the image and the user named no specific error: do not fix or guess; ask "which part to
  fix?" as options (offer the 3 usual answers: label text / lighting / composition; the user may type
  another).
- Do not fix when: the image already passes the three criteria; the "not quite right" is only taste
  (deliver and ask the user); or the fix would change the subject or composition (that is a new image,
  present from the start).

## How to fix

1. Pick **one** error, the most serious (or exactly the one the user named).
2. Write the CHANGE / PRESERVE EXACTLY block, using the **latest version of that same image** as the only
   reference image, same ratio.
3. Present all four parts and wait for the go.
4. Re-check the three criteria. If you cannot see the result, say "fix submitted, result not checked".

```
Edit the attached image (the latest version of this shot). This is the only reference.
CHANGE: <one thing, described as the visible result wanted>.
PRESERVE EXACTLY: <product shape, cap, colours, every word on the label>; <camera angle, framing,
composition>; <background and props>; <light direction and colour temperature>; <anything else that
already passed>.
Update only the shadow and reflection directly touched by the change.

resolution: 2k
```

When fixing a small area of an approved image, attach no other scene (the model copies that scene). If a
masking tool exists, use it and widen the area enough that related shadows and reflections can change
too.

## Limits

- At most **3 submissions per image** (1 first + at most 2 fixes), counting failed technical attempts and
  refusals. Rewording the prompt does not reset the count.
- **Two failures on the same error: stop**, no third submission. Present 2-3 other routes with prices as
  options, for example:
  - composite text, logo or label by hand in Photoshop (0 credits, the user does it);
  - switch model (text → GPT Image; scene → another model), showing comparative prices;
  - ask for a clearer product photo (label face-on, sharp, plain background) and redo from the new photo;
  - simplify the layout (fewer objects, fewer effects) and regenerate.
- Out of attempts: deliver the best version so far and state the remaining defects. If an image has no
  completed version, report it as failed or pending; never say the whole set is done.
- Failures from safety filters, rights or exhausted credits: stop, do not retry, report the message to the
  user verbatim.
- A long-running job: do not submit a replacement; wait, or tell the user which job is pending.

## Ready-made CHANGE sentences by defect

| Defect | CHANGE sentence |
|---|---|
| Flat light | Add a directional key light from 45° camera-left at 4500K with a stronger rim on the opposite edge; deepen the contact shadow at the base; widen the range between highlight and shadow. |
| Plastic-looking surface | Give the surface its real micro-texture — <weave / grain / brush marks / paper fibre> — and remove the rendered sheen. |
| Warped label text | Make the label text fully legible at print quality, reading exactly "<text>"; every letter crisp, separate and unwarped. |
| Wrong anatomy | Correct the <fingers / hand / eye placement> to natural human proportions; keep the person's look. |
| Off-balance composition | Move the product toward the <left / right> third and strengthen it as the single focal point. |
| Colour drift | Shift the palette toward <brand colours>; reduce <drifting colour>; bring <accent> forward. |
| Stock-photo look | Replace the generic staging with lived-in detail, slight natural asymmetry and one specific story cue: <cue>. |
| AI sheen on skin | Remove the rendered smoothness; natural skin with fine texture and small irregularities, a light photographic grain. |
| Half-hearted restyle | Push the look fully to <style: palette, surface, light, mood>; nothing of the old look remains. |
| Flat colour band | Replace the flat <top / bottom / left / right> area with a natural continuation of the scene — <sky / blurred room / surface texture> — so the frame reads as one scene. |
| Product too large in the hand | Reduce the product to its real size: about as tall as <visible anchor>; fingers wrap naturally around it; update only its local shadow. |
| Product floating above the surface | Seat the base firmly on the surface with a soft contact shadow; compress the surface slightly where it rests. |
| Looks pasted onto the background | Match the scene's light direction, bounce, exposure and sharpness on the product; add contact shadow and local reflection. |
| Too blurry | Put the focus plane on the label; the product is sharp from cap to base. |
| Colour does not match the brand code | Correct only the <area> colour toward <HEX>, leave the overall grade unchanged. (For exact colour, correct it in Photoshop.) |
| Composition wrong at the root | Do not patch: redo from the source photo with simpler spatial instructions. |

Multi-image sets: check the whole set first (colour, light and surface should read as one); fix only the
image that drifted, using the visual-system block as the "preserve" line.

## Reporting

One sentence: which error you saw, what you fixed, whether you checked it. Example: "The first version
dropped the 'a' in 'Hydrating' on the label; the fixed version, viewed: the text is right and the light
and composition are unchanged."
