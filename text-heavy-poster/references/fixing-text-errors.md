# Text errors and how to fix them

The fixing rules match `product-photography`'s editing reference: fix exactly ONE error seen per round;
each submission is its own confirmation (present all four parts); the only reference is the latest version
of that same image. At most 3 submissions per image (1 first + 2 fixes). **Two failures on the same
error: STOP**, no third submission; present 2-3 other options with prices (composite by hand, switch
model, redo from a simpler scene) and ask.

## 1. The text-fix block

```
Edit the attached image (the latest version of this poster). This is the only reference.
CHANGE: the text block T<N> now reads exactly "<correct text>" (it currently reads "<wrong text>").
Keep it in the same zone, same size, same colour, same typeface.
PRESERVE EXACTLY: all other text, character for character; the layout and zones; the subject; the
palette; the lighting; the background; the logo area.
Update nothing else.
```

When fixing text in a small area, do not add another scene image as a reference (the model copies objects
from it).

## 2. Error table

| The output has | Common cause | Fix |
|---|---|---|
| One wrong word (missing, extra, swapped letters) | long or rare word, proper name | text-fix block; if still wrong the user composites by hand |
| Wrong or missing diacritics | AI does not hold marks | text-fix block plus the marks sentence from `diacritic-text.md` section 4; medium text or more moves to path B/C |
| Wrong numbers (price, phone, date) | digits printed wrong | do not fix with AI more than once; composite the numbers by hand |
| Extra text outside the table | prompt lacked "no other text" | add "Render exactly these N text elements and no other text anywhere" and the text AVOID group |
| Fake text on labels, signs, screens in the scene | the model fills blanks | say "the sign/screen is blank" or ask for a calm zone; or build a blank scene in step 1 |
| Curved, warped, merged letters | over-decorative font, many lines | describe a clean sans/serif, shorter lines; calligraphy for 1-2 words only |
| Text off its zone or over the main subject | vague layout | rewrite the zone map (`text-on-image.md` section 3); one fix |
| Text hard to read on the background | busy background, weak contrast | change the text colour or calm the area behind it with a soft blur belonging to the scene |
| Tiny text unreadable | T5 too small, too much text | drop the small block and let the user composite it; or enlarge and cut support text |
| Text cut at the edge | no safe margin | add "safe margin about 6% on every edge" |
| Wrong size ranking (headline smaller than subline) | sizes not stated | state "T1 largest, T2 about two-thirds of T1" |
| Wrong type style | vague description | use the shape descriptions in `text-on-image.md` section 4 or a type specimen |
| First slide fine, later slides drift in type (carousel) | no locked system | copy the whole lock block into every slide; fix only the slide that drifted |
| Logo redrawn wrongly | the AI copied the logo | do not fix with AI more than once; leave a corner and place from the original file |
| Brand A's logo on brand B's product | mix-up | redo the "My understanding" table with the correct brand reference images |
| Mockup text warped or drifting | curved surface | tighter placement lock once; if still wrong, place by hand |
| Fine at 2K, broken after 4K upscale | upscaling exposes small defects | check at 2K before upscaling; fix at 2K, then upscale again |
| Whole image looks like a generic template poster | symmetric, staged layout | add one real contrast in size and one deliberate off-centre detail (this is a new image) |

## 3. When not to patch: make a new image

- Layout wrong at the root (hero picture in the text zone, text column too narrow): do not patch; make a
  new image and present again.
- More than half the text blocks wrong: redo step 2 from the approved scene instead of fixing word by
  word.
- Many things wrong at once: ask which to fix first (as options); do not guess.
