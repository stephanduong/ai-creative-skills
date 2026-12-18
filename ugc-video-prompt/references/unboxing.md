# Format E. Unboxing

A clearly visible person opens a package and reacts. Read together with `multi-panel-boards.md` (4-panel board, clean-up, checks), `product-handling.md` (holding, opening, real size) and `script-and-hooks.md` (opener, spoken lines).

## When this is the format

- The user wants a person opening a box with a reaction. If the product simply comes out of a box and no person is needed, this is NOT the format: use format H (voice-over) or `single-shot-video-prompt`.
- Do not invent a person and a reaction when the user does not need them.

## What you need before writing

| Item | Where from | If missing |
|---|---|---|
| Character sheet (3-panel, person 21+) | `character-sheet` | make the sheet first; never let the video model invent the person |
| Real product photos, ideally the 4-angle set | `product-photography` | stop and ask; never fake the product |
| Photo of the brand's real box (optional) | from the user | use ONE plain brown cardboard box with tape, no logo, no shipping label |
| Duration (10 / 15 / 30 / 45 s) | ask the user with options | never assume 15 s |

If the user says "yes, there is a box photo" but has not sent it, ask once more and wait. A "yes" is not a photo.

## The 4-panel flow of board 1 (order never changes)

| Panel | Role | In frame | Shot size | Camera |
|---|---|---|---|---|
| 1 | SEALED | sealed, taped box on the table; fingers already at the tape edge; product NOT yet visible | medium (waist up) | propped, still |
| 2 | REVEALED | product just out of the box, lifted from the opening to chest height; box at the frame edge or gone; tissue paper in a tone matching the product peeking out | medium close-up (chest up) | propped, still |
| 3 | ADMIRING THE PRODUCT | product is the subject, held close to the lens; only hands and part of the face; box GONE | tight close-up | propped, close |
| 4 | SATISFIED | person holds the product, relaxed; room and outfit visible; box GONE | three-quarter or full body | selfie or propped |

Flow rules:

- Every panel opens MID-ACTION (hand pulling, product lifting), never "about to begin" and never a posed picture after the action.
- 4 panels = 4 DIFFERENT actions and 4 DIFFERENT shot sizes; at least one close, one medium, one wide. The same hand holding the same object in all 4 panels = rewrite.
- Default reaction is human scale: a small gasp, an inhale, a smile breaking. Shouting only when the user explicitly asks for "hype".
- Speech: only panel 1 of board 1 opens the story; from board 2 on, continue mid-thought, no greeting, no re-introducing the product.

Board 2 onwards (video longer than 15 s): each board is a small 4-panel arc "enter, develop, land", picking up exactly where panel 4 of the previous board ended. Choose one type; do not repeat a type on two consecutive boards:

| Type | The 4 beats |
|---|---|
| FIRST USE | product into position → the proper opening/use action → a visible result (mist settling on a wrist, a streak of colour on skin) → person reacts, result still in frame |
| SURPRISE DETOUR | product in its usual place → carried somewhere plausible but unexpected → the surprise played big and clear → person looks to camera, calm or smiling |
| CLOSE INSPECTION | product held at hand height → close on one detail → a second detail from another distance → person reacts to what they just inspected |
| SMALL FLEX | lean toward the lens with the product half-lifted → present it like a secret → close on a detail → wide shot, product still in hand |

Each board has exactly ONE visible surprise. Cause before effect: a streak of cream exists only after a panel with the applying action. No looping back: the box never returns; an opened product is never closed again.

## Box rules (hard locks)

- Exactly ONE box in the whole video. It rests on a surface; nobody lifts it into the air, carries it or hugs it.
- Panel 1: sealed and taped. Panel 2: open, or gone. From panel 3 on and on every later board: NO box.
- A real brand box: panel 1 must be that exact box (shape, closure, printing); open it the way that box opens (lift-off lid, drawer, magnetic flap); no extra tape, no tissue if the box photo has none.
- No box photo: plain brown cardboard box, slightly larger than the product, no logo, no readable shipping label; crumpled tissue inside in a tone matching the product (pink product: powder-pink tissue; black product: cream tissue; unsure: cream).
- Where the box sits: small items (cosmetics, jewellery, phones) always on a TABLE, never on the floor. Floor only for large items (bike, furniture, machines larger than ~50 cm). Table clean, light-coloured, fitting the room (stone, pale wood, white paint); no workshop table, folding plastic table or clutter.
- Exactly ONE product: no second unit on the table while the person holds one; no look-alike bottle or jar nearby.

## Suggested English locks

```
BOX RULE: exactly one plain brown cardboard delivery box exists in this video. It rests on the
table; nobody lifts or carries it. Cut 1: sealed and taped. Cut 2: open at the frame edge or already
gone. From Cut 3 on, the box no longer exists and never returns.
ONE PRODUCT: exactly one unit of the product exists — never a second one on the table, never one in
the box while another is in hand.
```

With a real brand box, change the first sentence to: "exactly one package — the one shown in the package photo, same shape, closure and printing".

## Clip prompt skeleton (one clip, 4 hard cuts)

```
TOP PRIORITY: ...
REFERENCE ROLES: the cleaned storyboard sheet supplies the order and framing of the four beats only;
the character sheet supplies face, hair and outfit only, never its lighting; the product reference
sheet supplies the product's exact shape, colour and label wording only — ignore its white
background.
Style & Mood: authentic phone-filmed unboxing, ... (camera per cut: locked / selfie)
Cut 1 (0-Xs) — MEDIUM, locked phone propped on the table: ... Hard cut to.
Cut 2 (Xs-Ys) — MEDIUM CLOSE-UP: ... Hard cut to.
Cut 3 (Ys-Zs) — TIGHT CLOSE-UP on the product: ... Hard cut to.
Cut 4 (Zs-end) — THREE-QUARTER: ...
BOX RULE / ONE PRODUCT / HANDS (two hands, named roles) / PRODUCT SCALE
ON-SCREEN TEXT: none. (Added in post.)
AUDIO: ...
```

Write "Hard cut to." exactly at the end of the first three cuts; without it the model blurs the cuts into one continuous move.

Suggested timing for a 15 s clip: panel 1 about 3 s, panel 2 about 4.5 s (the reaction peak), panel 3 about 4 s, panel 4 about 3.5 s. Every cut at least 0.5 s.

## Suggested sounds

Tape being cut, cardboard lid rubbing, tissue rustling, the product set down softly on the table, an exhale of delight, room tone. No music (house sentence in SKILL.md).

## Format-specific failures

| Symptom | Fix |
|---|---|
| A second box appears, or the box returns in panels 3–4 | BOX RULE in TOP PRIORITY, state the box's condition per cut |
| Product is both in the box and in hand | ONE PRODUCT sentence; panel 1 hides the product completely |
| The person lifts the whole box | "nobody lifts or carries it"; panel 1 has both hands resting on the box, a finger at the tape edge |
| Product enlarged to make the label readable | size against the hand + cm; "the camera moves closer rather than scaling the product up" |
