# Brand profile template (fill in once per channel)

The skill works for any brand or channel. Instead of a built-in channel, supply a short **brand profile**; the skill turns it into the `[SERIES LOCK]` block (SKILL.md section 5). If you have no profile, the skill makes one from assumptions and flags them; replace the guesses with real values as soon as you have them.

## Questions to answer (a paragraph is enough)

1. Brand/channel name and what it does, in one line.
2. Colours: 2–4, with hex codes if you have them, and the role of each (dominant, highlight, accent).
3. Mood and style in plain words (slow, warm, technical, rustic…).
4. Language(s) used on images, and whether images normally carry text.
5. Type feel if text is printed: serif or sans, weight, spacing (no font names needed).
6. Logo: yes or no, and which corner it lives in (the logo is always added from the original file).
7. Banned: words, colours, effects or imagery the brand never uses (e.g. no neon, no stock-photo smiles).
8. Recurring AI characters, if any, and whether each has a character sheet.

## Example of a filled lock block (fictional: a small coffee roaster, slow, warm, earthy tone)

```
[SERIES LOCK - identical on every image of this channel]
Palette: deep espresso brown #2B1D16 as the dominant shadow tone, warm copper #C77D3A as the single accent
         light (lamps, window), soft oat #EDE3D1 for highlights and any text
Light: one motivated source (window, lamp or screen glow), soft, 3200K warm against cooler shadows, long gentle falloff
Camera look: 40-50mm equivalent, shallow depth of field, fine film grain, soft gentle contrast,
         locked-off static framing, no wide-angle distortion
Framing habit: subject on one third line with a calm tonal area opposite; a lot of breathing room; unhurried
Texture and finish: matte surfaces, slight haze 15% in the air, no glossy plastic, no neon
Text zone rule: default one short line of text in the brand's language(s), bottom-left band, never over the subject; a secondary-language line smaller beneath it
Logo corner: bottom-right kept calm; no logo drawn
```

Type feel when text is printed (example): headline `refined high-contrast serif, generous letter-spacing, mixed case`; secondary line `clean neutral sans, regular weight`, about half the size. A secondary line of more than about four words (or in a script with many stacked diacritics): add it in editing software with a font that fully supports the script, not in the image model.

## Things the user should settle

The real colour palette; whether there is a logo and in which corner; what is forbidden; which AI characters already have a character sheet. Update the lock block when any of these change, and use the updated block from then on in every prompt.
