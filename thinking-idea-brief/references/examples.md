# Worked examples

These show what a good clarification and a good refinement session look like for different kinds of ideas. Learn the rhythm, voice and structure, not just the content. All names and numbers are invented for illustration.

Contents: 1. A clarification (Stage A) · 2. A rough new idea, all three phases · 3. Adding a feature to something existing · 4. Where to look in the examples

---

## 1. A clarification (Stage A)

**Without clarifying:**

```
User: build me a dashboard to track my numbers
You:  <starts proposing chart types and layouts>
```

You silently assumed: who looks at it, which numbers, what "track" means, what success is. Each is a place where the user will later say "that's not what I meant".

**With clarifying:**

```
User: build me a dashboard to track my numbers

You:
I think you want: a quick answer to "where are we?" before the Monday meeting,
and "dashboard" is the word that people habitually ask for.
Understanding: about 30%. Missing: who looks at it, which numbers, what success is.

Ask:      Who asks "where are we?": only you, the whole team in the meeting,
          or your manager?
My guess: the whole team in the meeting, because "we" usually means the team and
          that meeting is where the question gets asked. If it is for your manager,
          the numbers and presentation change a lot.

User: Actually just me. I keep forgetting which experiments I'm running and which
      ones show early signs of working.

You:
So not a team dashboard: a personal tracker of your experiments.
Understanding: about 60%. Missing: what "early signs" means and what done looks like.

Ask:      Is the gap that you do not know which experiments exist, or that you cannot
          see their results in one place?
My guess: the second. You have a list somewhere, but the results are scattered
          across several tools and gathering them by hand is what you dislike.

User: The first one. I don't have a list at all. They're scattered in random notes.

You: <next question>
```

After two questions the real request surfaced: not "a dashboard" but "a list". Different product, different scope, different work. Building the dashboard would have been wrong.

---

## 2. A rough new idea (all three phases)

**User says:** "I want to help small skincare shops get video ads that look like the big brands'."

### Phase B1: Understand and expand

**You respond:**

> **How might we** give small skincare shops video ads on par with big brands, without a big brand's budget and crew?

That is a wide area. Three questions to narrow it:

1. **"Like the big brands" in what way?** Image quality? Script ideas? Publishing consistently? Or one-off videos?
2. **Who is it for?** The shop owner? The viewers? Both?
3. **What shape do you picture?** A service you run, a template pack to sell, or a tool?

**User answers:** "Shop owners. Their pain is that every new product needs a paid shoot, so they make one or two videos and stop. I imagine a service, but I'm not sure."

**You continue:**

So the problem is not that videos look bad. It is that **each video is so expensive that they cannot publish regularly**. Big brands win by posting every week, not by one gorgeous video. That is the lever.

Six variations:

1. **Monthly bundle (simplify):** instead of per-video, sell "8 videos a month" generated from product photos the shop sends. Bet: consistency matters more than perfection.
2. **Invert, they do it themselves:** sell prompt templates so owners generate videos on their own. You sell the mould, not the labour. Bet: owners will spend 30 minutes a week if the mould is easy enough.
3. **Remove a constraint, no shoot at all:** most of a package's cost is filming. What if five clean product photos were enough for every video? No shipping goods, no scheduling.
4. **Combine, a shared character:** 10-20 small shops pool money for one AI persona who "tries" all their products. No single shop can afford a face; a group can.
5. **Change the scope, best-sellers only:** do not cover the whole catalogue; cover each shop's top 3 sellers. Bet: a few products drive most revenue, and owners will pay for exactly those.
6. **Expert eyes, what owners really do:** shop owners are packing parcels and answering messages. Anything that makes them "manage" a project dies. The winning flow may be: send photos by chat, receive videos a few days later, no meetings, few revision rounds.

Variations 5 and 6 combine well: not a mini agency, but one narrow thing, steady videos for a few best-sellers, with the owner doing almost nothing.

Which directions are worth pursuing?

### Phase B2: Evaluate and converge

(The user liked 1, 5 and 6; dismissed 4.) You cluster them into two directions and stress-test:

| | A. Steady best-seller videos (1+5+6) | B. Do-it-yourself template pack (2) |
|---|---|---|
| User value | Painkiller if owners really stop after one or two videos; vitamin if they never wanted video | Value only if owners will actually operate a tool |
| Feasibility | Doable alone with a repeatable pipeline; hardest part is consistent quality | Easy to make, hard to support |
| Differentiation | "Never run out of videos" is a clear promise | Many template packs already exist |

Hidden assumptions for A: owners will pay a monthly fee for something they previously bought per video (must be true); product photos alone are enough input (should be true); the output passes the shop's own quality bar (must be true).
What could kill it: owners decide video does not move sales.
Deliberately ignoring: brand strategy, channel management.

Honest note: direction B is the weaker one; it moves the work onto the people who already said they have no time.

### Phase B3: Sharpen and decide

```markdown
# Steady videos for best-sellers

## Problem
How might we keep small skincare shops publishing product videos every week
without per-video shoots?

## Recommended direction
A monthly bundle: 4-8 short videos per month for each shop's top 3 products,
generated from photos the owner sends. The owner's only job is to send photos and
approve.

## Assumptions to test
- [ ] Owners will pay monthly for this: offer a 2-week paid pilot to 5 shops
- [ ] Photos alone give acceptable results: run 3 products end to end
- [ ] Videos change something owners care about: ask after the pilot

## Smallest version
One shop, one product, 4 videos in a week, delivered by chat. No dashboard, no
contract, no brand strategy.

## Not doing (and why)
- Filming real footage: it is the cost we are trying to remove
- Managing the shop's channels: different job, would dilute the offer
- Whole-catalogue coverage: best-sellers carry the value
- A self-serve tool: owners have said they have no time to operate one

## Open questions
- What is the lowest monthly price owners accept without feeling it is cheap junk?
```

---

## 3. Adding a feature to something existing

**User says:** "My note-taking app should have reminders."

You first read the project (Glob/Grep/Read) and find notes have tags and a "last opened" date but no due dates.

**Restated problem:** How might we make sure time-sensitive notes resurface when they matter, without turning a simple notes app into a task manager?

Variations anchored in what exists:
- **Reuse tags:** a special tag `#due-2026-03-01` that the app surfaces on that day (zero new UI).
- **Simplify:** instead of reminders, a daily "notes you probably forgot" list based on last-opened.
- **Invert:** the app asks "when should I bring this back?" only when you archive a note.
- **Combine:** send the reminder through an app the user already checks (email digest).
- **Expert eyes:** people forget notes about *waiting* on someone; a "waiting on" note type might matter more than generic reminders.

Convergence: two directions (tag-based surfacing vs. resurfacing on archive). Assumption that could kill both: users do not open the app often enough for in-app reminders to matter, which points to the digest idea as the safer test.

Not doing: recurring reminders, push notifications, calendar sync.

---

## 4. Where to look in the examples

- **Rhythm:** one question at a time in Stage A; a wide pass then a narrow pass in Stage B.
- **Voice:** direct, curious, willing to say "this one is weaker, here is why".
- **Reframing:** in the first example the request changed from "dashboard" to "list" after two questions; in the second, from "better-looking videos" to "videos that can be afforded every week". Good sessions often change the problem, not just the solution.
- **Anchoring:** in the third example the variations come from what the project already has, not from a blank page.
- **Not doing:** every one-pager ends with the trade-offs made explicit.
