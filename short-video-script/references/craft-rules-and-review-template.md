# Scriptwriting Craft Rules and Script Review Template

Ideas learned from zenstory-ai/drama-skills and A-cat-with-carrots/OnlyShot (both MIT); rewritten, not copied. Read this file when writing a script that has scenes, dialogue, or will be produced as AI video, and every time you review or polish a script.

Not taken from those repos: genres, paywall points and 60-episode pacing of the Chinese short-drama market; Chinese censorship word lists. Any numbers in those repos were measured on other models; do not treat them as rules.

## Part 1. Craft rules

### 1. Choose the hook by PURPOSE, not by habit

Before writing the hook, write one line: "The first 3 seconds must make the viewer ... (curious / feel seen / startled / believe immediately)". Then choose the opening channel:

| Purpose | Opening channel that fits | Hypothetical example |
|---|---|---|
| Curious | A strange image or TEXT that poses a question, no speech needed yet | On-screen text "Don't buy before you watch this" over an unboxing |
| Feel seen | Speech using the exact sentence the customer says to themselves | "Every morning I look in the mirror and my skin looks dull" |
| Startled | SOUND before picture (something falling, a bell, a sigh) | The sound of a glass jar shattering, then the vanity table appears |
| Believe immediately | Real result first, explanation after | A real close-up of skin (with consent), then how it is done |

Opening with text or with sound is an equal choice to opening with speech, not a fallback.

### 2. Each scene changes ONE thing

After every scene you must be able to answer: "Before this scene the viewer thought X; after it, what is different?" The change can be: learning one more piece of information, a shift in emotion, a shift in the relationship between two people, a shift in what a character wants. A scene that changes nothing gets cut or merged. A scene that changes two things gets split.

### 3. Three-layer dialogue

For each important line, write all three layers in the draft (only layer 1 appears in the delivered script):

1. **Literal meaning**: the sentence the character says.
2. **Real intent**: what the character wants to achieve with that sentence.
3. **Why not say it directly**: fear, politeness, saving face, testing the other person...

Hypothetical example: (1) "Try it, I'll leave it here." (2) Wants the customer to pick the product up. (3) Asking her to buy outright would make her back away.
A line whose layer 2 equals layer 1 and has no layer 3 is an author speaking through the character: rewrite or cut it.

### 4. Dialogue never repeats what the action just showed

If the image already shows it, the words say something ELSE (a feeling, a consequence, something not yet seen). Wrong: image of serum poured into a palm, line "I'm pouring serum into my hand". Right: image of pouring, line "just three drops and it covers my whole face".

### 5. Write it so AI can build it

If the script will become AI video, write from the start in the way machines do well:

- Small, fiddly hand actions (opening a cap, pressing a button, writing with a pen) become **big full-body actions** (extending a whole arm, turning, stepping forward). If a close-up of the hand is needed, keep the hand still with the object already in it.
- Expensive or failure-prone scenes (crowds, collisions, breakage, many people acting together) are replaced by **off-screen sound + a reaction shot**: hear the sound, see the face of the listener.
- Each short shot carries only one or two actions; state where the shot begins and where it stops.
- Decide early how text on the product is handled, one of five ways: clear and verbatim / layout only / no text / undecided / added in post.

## Part 2. Script review template

### Order: the books FIRST, taste AFTER

1. **Check the books** (countable, no arguing):
   - The total of all scene durations equals the video length exactly.
   - EVERY line of dialogue, on-screen text and ad claim is carried into the prompt **verbatim** (not paraphrased, shortened or translated).
   - Every statistic has a source or is `[REAL DATA NEEDED]`.
2. If the books do not balance, stop and fix them before reviewing content. Never debate whether a script is good while its seconds do not add up.

### Every defect gets four fields

| Field | What to write |
|---|---|
| **Severity** | `block` (false fact, books don't balance, breaks advertising rules, contradicts the brief) - `should fix` (weak but not wrong) - `taste` (the reviewer would do it differently) |
| **Evidence** | Quote the exact line or timestamp. No quote means it is not a defect |
| **Smallest fix** | The fewest words that remove the defect. Do not propose rewriting a scene when changing one line is enough |
| **What must not be broken** | The good line, rhythm or detail that must survive the fix |

**A `taste` defect never blocks.** Record it so the user knows; the user decides.

### After every polish pass: "Good lines that got deleted"

Compare the before and after versions and list every line the earlier version had that the new one lacks. For each, say whether it was deleted on purpose (why) or by accident. Good lines deleted by accident are restored. A polish that loses the best line has failed.

### Scoring without empty praise

- Every high score must come with evidence (a quoted line, a timestamp).
- A table of all-high scores is a sign of **a reviewer who is too kind**, not a perfect script: score again, and you must name at least one real weakness and its smallest fix.
- The self-score is only gate 1; the user approves the content at gate 2 as usual.
