# Three-role review (stage 11, and before delivering the fast route)

The maker is the worst judge: they see what they meant to do. So when the book is done, three people who did not make it read it, each with one job, each ignoring the others' jobs.

| Role | Asks | Returns to stage |
|---|---|---|
| **Legal** | may this book be printed, published and used like this: rights, images of people, promises, licenses, are numbers real | the stage that caused the problem |
| **Design** | is it good design, right for this industry and buyer, does it read like a professional made it | stage 2, 3 or 7 and everything after |
| **Editorial** | can a stranger use the book, does the process miss a step | stage 10 |

## 1. How to run it

- **With a sub-agent tool:** start three reviewers at once, each given: its role sheet (§3-5), the PDF path, page images, the overview sheet, the HTML, `brief.md`, `direction.md` and the color check table. **Do not** tell them what you think of the book or hint at conclusions. For a new direction the design reviewer looks at reference images itself; for a small fix it need not search again from scratch.
- **Without sub-agents:** do three passes yourself, in order legal → design → editorial. For each pass reread the sheet, set your own reasons aside, look at the page images as if a stranger sent them, and write the result to a file before the next pass. When delivering say: "the review was done by me alone, weaker than independent reviewers."
- Client deliverables use the deep review level: prefer independent reviewers.

## 2. Reply format (all roles)

```
VERDICT: pass | pass with suggestions | fix | return to stage N
MUST FIX   (each line: page, what is wrong, what it should be)
SHOULD FIX
CHECKED, FINE  (3-6 lines: what was actually viewed or searched)
COULD NOT VERIFY  (what could not be checked, and why)
```
Open with numbers ("2 must-fix, 3 should-fix"). If nothing: say plainly "Nothing to fix".

## 3. Legal sheet

The only question: does using it like this harm the client or anyone else. Do not judge taste.
1. **Other people's property:** does the logo resemble a known mark or a stock mark in the same industry (search name + "logo" + industry; image search if possible); does the name clearly collide with a brand in the same industry. Always state: this is **looking, not a trademark search**; the client must search in their market (a national trademark office; for Vietnam, the IP Office) before registering or printing. Images: recognizable logos, products, packaging, artworks, interiors, characters of others; readable text nobody asked for. No design "in the style of" a living brand or designer.
2. **People:** everyone in images is an adult; nobody resembles a real person (celebrity, athlete, public figure). Generated people have no names, quotes, titles or the role of "customer"; no reviews, stars or praise in any form. Nothing sexualized or using the body as bait; no jokes, costumes or stereotypes about race, religion, nationality, disability, gender, body; no politics or real disasters. The people shown match the buyers the brand says it is for, without caricature.
3. **Promises and facts:** nothing about the business that the brief did not supply (founding year, awards, customer counts, "No. 1", "only", "trusted by"). Cosmetics, skincare, food, supplements, health: no promise to treat, cure, prevent or change the body ("anti-aging", "clinically tested", "detox"); no before/after; "natural", "organic", "vegan", "cruelty-free", "sustainable", "free from" only if the brief says so. Products for children: nothing that tells children to buy.
4. **Licenses:** every font is open-licensed or one the user supplied and holds a license for; a paid font without a license is MUST FIX; the Fonts page states the license correctly. Generated images are marked as generated on the Imagery page and file list.
5. **Real numbers:** every HEX, RGB, CMYK in the book matches the color check table (check every number); contrast ratios match; no pair under 4.5:1 labelled for normal text (3:1 only for large text, labelled); CMYK is labelled approximate; no Pantone unless the brief has it. Minimum size and clear space have units and values; never "tested in print" or "tested in embroidery" when not tested. The file list names files that are in the package.
6. **The book is itself readable:** body text on its background at 4.5:1; no text under 14 px; no font that failed to load.

MUST FIX means something that exposes the client: another party's mark or a person's likeness, a false or regulated promise, an unlicensed font, a wrong color code, a possible minor. Point to the exact page and item; do not soften, do not pad with taste. COULD NOT VERIFY always includes: the trademark status of the name and mark in the client's market.

## 4. Design sheet

Look at the real PDF, page images and overview sheet (not only the HTML), against the brief, the approved assets, the chosen direction and the user's reference images. Record what you viewed. New direction: look at several references and real brands in the industry (start from the user's images; do not replace them with a trend list); if a source cannot be opened, say so.

Judge: fit to brand, buyer and place of use (by evidence, not age or industry stereotypes); distinctiveness and coherence among logo, type, color, imagery, applications; hierarchy, scale, layout, type, image treatment, rhythm; real legibility, honest logo measurements, consistent values; faithfulness to approved assets and the chosen direction.

No font, color or style is automatically a failure: pure black and white, full-bleed color, pastels, gradients, editorial serifs and familiar sans can all be right. Only specific faults count: weak hierarchy, ill-fitting image treatment, careless spacing, unreadable labels, repetition that flattens the rhythm, a clear mismatch with the brief. Do not write "looks AI-made" or "dated" instead of naming the cause; be exact ("the mark on the cover occupies 12% of the page with no supporting layout"). Separate objective faults from taste suggestions. Never override an approved logo, color or font. If a whole direction deviates from a clear user request, say so and suggest the smallest place to restart.

## 5. Editorial sheet

The question: can a stranger use the book to do the brand right, quickly, without asking anyone; does the process miss anything. Not taste, not rights.

**Part 1. Task tests in five roles** (record the page found and the number of page turns, or "not found"; more than two turns or not found is a finding):
1. A printer making a black tote bag: which logo file, which color, smallest size, how much clear space.
2. Someone making an Instagram story: heading font and weight, size ratio to body, which colors can carry text, where the logo goes.
3. A web developer: HEX of every color, font families and where to get them, fallback fonts, corner radius.
4. A photographer for the next shoot: who is in the photo, where, what light, how the product looks (a book without photos still has a direction and a shot list).
5. The brand owner, when a partner asks for "the logo": which file to send and what the partner must not do with it.

**Part 2. Reading it as a document:** logo, color, type come before imagery and applications; contents complete with correct page numbers; every page after the cover has a number; each page has one topic and its title names it. Every rule is usable (has a number and unit, a file name, or right/wrong images); strike every rule that is only an adjective ("airy", "use sparingly", "keep it clean"). Consistent: one thing, one name (not "symbol" on one page and "mark" on another); color names match between the color page, the pairs and the file list; version and date on the cover match the last page. Short sentences a non-designer understands; trade words explained on first use ("clear space: the empty area around the logo"); no page over about 130 words; no sentence true of every brand. Complete (or with a reason for absence): main logo, versions, clear space, minimum size, logo on each background, misuse, color table with roles and codes, color proportions, type pair, fonts with license and fallback, type levels, shapes, photo direction, at least two applications, file list. Nothing extra: no `[...]`, no template sentences, no empty cells, no caption describing another image. Page images: no caption touching the page number, no heading overflowing onto an image.

**Part 3. Process:** read `brief.md` and `direction.md` against the book: the Customer page says what the brief says; at least three decisions in the book trace clearly to it (type size, color temperature, logo placement, who is in photos); what the user said to keep is kept and what they said to avoid is absent; the direction the user chose is the direction built; every approval this skill requires happened (customer, direction, logo, color, type, image cost); the delivery package contains every file the last page names.

MUST FIX is anything that would make a stranger do the brand wrong or stop and ask. Quote the exact words criticized and propose replacement wording where possible.

## 6. Handling results

1. **Every MUST FIX gets fixed**, then rebuild. A fix that touches something the user approved (logo, color, font): present it to the user as a **proposal** with the reviewer's reason; the user decides.
2. Judge exactly the spots found; reopen the direction only if a reviewer shows it contradicts the brief. A reviewer's taste never overrides an identity the user approved.
3. SHOULD FIX: fix the cheap ones; the rest go in the hand-over note.
4. After fixing, a reviewer who had findings rereads the changed pages **once**. Allow at most one more round; if still not passing, deliver with the open points listed rather than looping. Remaining items that would change something the user approved: set the verdict to "pass with suggestions" and put them in the hand-over note.
5. Two reviewers disagree (design wants bolder emphasis, legal needs contrast): **legibility and rights win**; within those limits design wins.

## 7. In the hand-over note

Three lines, one per role: verdict, the most important finding, what was done. Then every COULD NOT VERIFY item, because those are what the user must still check themselves: usually the trademark status of the name, real printed color, and every statement about the product.
