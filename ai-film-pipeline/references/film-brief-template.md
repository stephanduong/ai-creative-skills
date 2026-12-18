# Film Brief: [film title]

Template for Stage 0 of `ai-film-pipeline`. For each new film, copy this file into the film's brief folder, rename it `film-brief.md`, and fill it in. Length: 1-2 pages. Read it at the start of every working session. The user approves it before Stage 1 begins.

Created: yyyy-mm-dd · Brief approved on: yyyy-mm-dd

## 1. End goal
What the film is for, who watches it, where it is published:
-

## 2. Format
- Aspect ratio:
- Resolution:
- Duration (whole film / per episode), number of episodes:
- Dialogue language and subtitle language:

Naming level (pick one; rules in `film-folder-structure`): single episode `SC03-SH04` / single episode with sequences `SQ02-SC03-SH04` / multi-episode `E01-SQ02-SC03-SH04` / other:

Film folder (local path and cloud-drive path; folder IDs on the drive and the project name in the generation tool, because every listing or search command must only run inside this film's own folder and project):

Working mode (pick one; films of 3+ minutes default to (a), short films to (b)): (a) lock the shot table first / (b) decide each shot after seeing the real picture of the previous one:

## 3. Tone
Three films or three reference images (title or path):
1.
2.
3.

One sentence describing the feeling you want:
-

## 4. Tools, models and real prices
Record the chosen image model and video model with reasons. Do not run separate model tests; work in script scene order.

| Job | Tool | Model and reason | Real price (per image / per clip / per run) |
|---|---|---|---|
| Character images | | | |
| Scene images, key images | | | |
| Image edits (use the same model that made the image) | | | |
| Video | | | |
| Voice (generated in Stage 7, last) | | | |
| Lip-sync (Stage 7) | | | |
| Music (Stage 7); sound effects come with the clips | | | |

Model selection criteria: holds the character's face across images; follows the requested motion; produces sound effects and ambience but does not add music or voice on its own; price; maximum clip length; supported aspect ratios; accepts first frame, last frame and reference images.

## 5. Budget
- Spending cap for the whole film:
- Spending cap per episode:
- Warn the user when 80% of the cap has been spent.
- Price conversion (record the plan, price, date; numbers can change):
- Cost log `cost-log.md`: for every approved shot record three numbers (credits spent, kept, discarded) and the balance on each platform.

## 5b. Voice per character (described in words only; real voices are made in Stage 7)
| Character | Voice description (age, timbre, pace, regional accent) |
|---|---|
| | |

## 5c. Where the main characters tend to drift
Each main character has this entry, approved together with the character card: the features the model tends to draw wrongly (fur or skin texture, horn or ear shape, prop length, head proportions, left versus right placement of an identifying mark). Every IMAGE prompt containing that character copies this entry in words, in addition to attaching the card as a reference. Clip prompts that start from an image do not copy it.
| Character | Drift points (written as sentences ready to paste into image prompts) |
|---|---|
| | |

## 6. Who does what
- Who approves:
- Who does the post-production, and in what software:

## 7. Unified vocabulary
Every character, costume and prop has exactly one name, used identically everywhere.

| Unified name | What it is (short description; colour and size for props) | Never call it |
|---|---|---|
| | | |

## 8. Rules specific to this film
-
