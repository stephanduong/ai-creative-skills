---
name: writing-intake-form
description: "Draft an 11-part (A to K) intake questionnaire that a NEW client fills in themselves when an agency or freelancer takes them on: business, products, customers, competitors, goals, budget, resources, digital assets, creative requirements, wanted deliverables, extras. Includes an industry adaptation table (20 industries) and is written in the voice of someone from the trade, not in procedural form-speak. Use when the user says: new client, client intake, client brief form, what should we ask the client, I know nothing about this client, onboard a new client, questionnaire for the client. To build an internal profile from information you already have, use writing-client-profile; to dig into end customers, use writing-customer-persona. Do NOT use when the user only needs to save an internal profile for a client whose information already exists, or wants to analyze end customers. Drafting only: never sends the form."
---

# Writing Intake Form

This is the "front door" of every marketing project: a questionnaire the **client fills in for the agency**, collecting information before quoting or planning. Unlike skills that draft documents the agency sends to its own team, this form is completed by the business owner.

## Hard rules (read before starting)

- Write all output in the client's language, with correct diacritics/spelling. The form sent to a client is always in proper written form.
- **Drafting only.** Do not send the form to the client (email, chat, web form), do not create online forms, do not spend money, do not call paid APIs. Sending the form is outward-facing: ask the user first and wait for a yes.
- Legal notes are prompts to review with a professional against the client's local law, not legal advice.
- Keep it plain with the user; if a technical term is unavoidable, add a one-sentence everyday explanation.

## When to use

| Situation | Use this skill? |
|---|---|
| A new client reaches out and you need information before quoting | Yes |
| Starting a new marketing project that needs detailed input | Yes |
| The client expands scope or changes goals and needs re-asking | Yes |
| Taking on a long-term (retainer) client | Yes |
| Enough information already came from a meeting | No: go to `writing-client-profile`, then `writing-marketing-plan` |

## Ask the user first (max 4 questions)

1. What industry is the client in? (spa, restaurant, clinic, cosmetics, real estate...)
2. What size? (one branch / chain / SME / large company)
3. What kind of project? (launch / refresh / acceleration / long-term / one campaign)
4. How will the form be delivered? (.md file, printed for a meeting, online form, a notes app). You only draft the content; sending is the user's job.

## Choose the industry

Use two reference files: `references/industry-specifics.md` (20 industries in 4 groups: extra questions for Parts B, C, G, I, common pains, legal-risk level, paperwork to request) and `references/industry-checkbox-tables.md` (pre-filled tick boxes per industry: price tiers, customer groups, reasons to buy, frequency, tone; price tiers are relative and must be replaced with real local ranges). Paste the industry's tick boxes into Parts B, C and I so the client only ticks.

```
1. The user names the industry clearly ("a spa client")  -> use that entry
2. The user is vague ("a beauty client")                 -> ask to confirm: "A traditional spa, a premium aesthetics clinic, or cosmetics?"
3. Industry not in the list                               -> use the generic frame below, adapt to the user's input
4. The client works in several industries                 -> one form per industry
```

## Generic 11-part frame (A to K)

Every form keeps the 11 parts; each industry adjusts Parts B, C, G, I and adds its own questions. Give every part a one-line, empathetic "why I'm asking".

**A. Business information**: name, legal type, address, main channels; representative; brand story (why this trade); operating philosophy; key team; commitments.

**B. Products and services**: price segment; catalog; top 5 sellers (price, monthly revenue, % of total); combos / treatment courses / gift sets; differentiator (USP: what do regulars praise?); the business's real weakness; sales channels.

**C. Target customers**: main customer groups (max 2); income; why they come to you; purchase frequency; service radius; one concrete ideal-customer portrait; journey from first hearing about you to buying and returning.

**D. Competition and position**: direct competitors (same segment, same area), indirect (substitutes), dream brand; how you want customers to remember you; what you do not want to be mistaken for.

**E. Goals**: context (opening, new product, peak season, refresh...); key dates; main goal (pick 1); targets for the first month, 3 months, 6 months; "how will you privately judge success?".

**F. Budget and timing**: total monthly marketing budget (a range); desired split; deadlines.

**G. Existing resources**: who handles marketing in-house; facilities; will staff appear on camera; will customers film reviews; will an expert / doctor / founder make content.

**H. Existing digital assets**: current channels (Facebook, TikTok, a messaging-app official account, Google Business, marketplaces...) with links and follower counts; website; existing customer list (size, consent to be contacted); existing reviews.

**I. Creative requirements**: desired voice and style (max 3); inspiring brands; colors; what you ABSOLUTELY do not want; legal / advertising constraints of the industry; slogan if any.

**J. Deliverables the agency should produce**: strategy and plan; creative (images, video, posts, landing pages, emails); operations and ads; analysis and reporting; engagement model (project / retainer).

**K. Extra information**: attachments (logo, product photos, price list, brand kit, industry licenses); the client's questions for the agency; special expectations.

At the end: **Confirmation** (who filled it in, the date, a commitment to give truthful information; the agency's commitment to confidentiality and proper use) and **Next steps**: 24 hours to acknowledge receipt; 5-7 days to a first-draft plan; default submission deadline 5-7 days; when the form will be reviewed.

## How to work

1. **Identify the industry** and its entry in `references/industry-specifics.md`.
2. **Create the file**: `client-intake-[client-or-industry]-[yyyy-mm-dd].md`, saved in the client's folder (or next to the current project; say where). Example: `client-intake-spa-example-2026-11-20.md`.
3. **Build the full form**: the 11-part frame + industry questions + adjustments from what the user said. Rewrite all client-facing text in the voice of someone from the trade (next section).
4. **Add sending instructions** at the end of the file (delivery method, deadline, review date, date of the first-draft plan). You do not send.
5. **After the client fills it in**, propose the chain: `writing-customer-persona` (go deeper on Part C) -> `writing-competitor-report` (expand Part D) -> `writing-kpi-plan` (back-calculate from Part E) -> `writing-client-profile` (consolidate into a profile) -> `writing-marketing-plan` (overall plan). You only propose; the user decides whether to continue.

## Form design principles

1. **Friendly to clients who are not marketers**: no jargon (TOFU, ROAS, CPA) unless explained; every question has an example hint; a "Not decided, need advice" box (not knowing is not the same as leaving blank).
2. **Structured questions, not essays**: prefer tick boxes; 2-3 column tables that are easy to fill on a phone; long text boxes only for the customer portrait and the story.
3. **Easy to hard**: Part A is simple, Part K is complex; the client builds momentum instead of quitting early.
4. **Estimate the time**: at most 30-45 minutes; a progress marker (Part A of 11 -> K of 11); a short note on "what this information is used for".
5. **A closing commitment**: the client commits to honesty; the agency commits to confidentiality; clear dates.
6. **Real-person language that names the real pain** (below).

## Real-person voice: writing for the business owner

A form that reads like a government document or like AI gets filled in carelessly. Write the way someone in the trade talks:

1. **Open with the pain, not procedure.** The first section is "What are you running into?": 5-8 real situations from the industry to tick, in sentences owners actually say (see the pain bank in `references/industry-specifics.md`; when real messages, calls or reviews exist, prefer the client's own words).
2. **Ask with situations, not concepts.** Instead of "Channel goal", ask "In 3 months, what do you most want to happen?" with choices that are concrete, visible scenes.
3. **Choices are real sentences** from the trade: "customers read my message and go quiet", "I post all the time and nobody watches". Not "low conversion rate".
4. **One empathetic "why I'm asking" line per part**: "I ask this first because every business hurts in a different place." Avoid hollow words (optimize, elevate, comprehensive, solutions...).
5. **Ask about feelings too** (what scares them, what wears them out, what they hope for): raw material for content and for how you advise.
6. **Everyday words**: keep the words owners use daily (DM, closing orders, going live, creators, seeding, regulars); replace agency jargon (TOFU, persona, USP, positioning, content pillars, KPI, conversion).
7. **Concrete and visual.** Numbers describe the current state only; NEVER use them to promise results.

Hard limits: **empathy, not scare tactics** (do not exaggerate pain to push a bigger package); **friendly, not over-familiar** (no slang overload, no emoji; keep a respectful form of address); **never disparage competitors or customers** (write pains from the angle "we are running into").

Tone dictionary (examples in English; apply the same idea in the client's language):

| Avoid (AI / agency voice) | Use instead (real-person voice) |
|---|---|
| Please provide information about... | Tell me about... |
| Valued customer / We | You / Our team |
| Campaign objective | In 3 months, what do you most want to happen? |
| Target customer, persona | Who usually comes in, and what brings them? |
| Unique selling proposition (USP) | What do your regulars say they like about you? Use their exact words. |
| Brand positioning | When people think of you, what do you want them to think? |
| Content pillars | The groups of topics for your videos / posts |
| Increase brand awareness | People around you know you exist |
| Low engagement | You post and hardly anyone reacts or comments |
| Low conversion rate | Lots of people ask, few actually buy |
| Customer experience | How the customer feels from walking in to walking out |
| Internal resources | Who on your side can do this work |
| Marketing budget | About how much per month are you planning to put into this? |
| Implementation timeline | When do you need it? |
| TBD | Not sure, advise me |
| Optimize, comprehensive, outstanding, groundbreaking | Drop them; say the concrete thing you will do |

Template for the empathetic opening (right after the title, before any other question):

```markdown
[2-3 opening sentences: name the common difficulty of the trade in the voice of someone in it]
[1 sentence: this form lets us understand you like someone in the trade, then do it properly]

## First, which of these is happening to you? (tick everything true)
- [ ] [pain 1, a real spoken sentence]
- [ ] ... (5-8 lines)
- [ ] Other: ......
> I ask this first because [one empathetic reason].
```

Template for the "picture after 3 months" question, replacing the goal question:

```markdown
**In 3 months, what do you most want to happen?** (pick 1-2)
- [ ] [a concrete, visible scene 1]
- [ ] [a concrete scene 2]
> [One honest sentence about the time expectation, no numeric promise]
```

Before/after example: "Main channel goal: [ ] Increase awareness [ ] Increase engagement [ ] Increase conversion" becomes "In 3 months, what do you most want? [ ] A new customer walks in and says 'I saw your video on TikTok' [ ] A few more messages asking for appointments each week [ ] I open the page and it looks professional enough to send to customers without embarrassment". "Differentiator (USP): ......" becomes "What do your regulars say about you most often? Write their exact words."

## Checklist before sending (the user sends, not you)

**Content:** all 11 parts A-K - every question has an example hint for the industry - choices use words the client understands - a "Not decided, need advice" box - voice fits the agency and the client.
**Structure:** title has agency details, issue date and deadline - tables have clear column headers - tick boxes use correct Markdown syntax - next steps at the end - a closing confirmation.
**Language:** read any 3 sentences aloud and they sound like a person talking - the "What are you running into?" section matches the industry - no words from the "Avoid" column remain - at least 1 question about feelings - no exaggerated pain, no numeric promises.
**By industry:** Parts B, C, D, I, J have industry questions; high-risk industries (see `references/industry-specifics.md`) have mandatory paperwork and a note to have a lawyer review.

When done, say that this skill was used.

## Self-check before delivering

- All 11 parts A-K present, each question with an industry-appropriate example hint.
- Read three random sentences aloud: they sound like a person, not a procedure; none of the "Avoid" phrases remain.
- No exaggerated pain, no numeric result promises; at least one feelings question and a "Not decided, need advice" box.
- High-risk industries have the mandatory paperwork section and a note to have a lawyer review.
- You only drafted the form; the user is the one who sends it to the client.

## Examples

### Good 1
**User says:** "A new client who owns a spa; draft the form for her to fill in."
**Right result:** ask the few needed questions, pick the spa industry entry, produce an 11-part A-K form in the voice of someone in the trade, with tick boxes, example hints, industry paperwork notes and next steps at the end.

### Good 2
**User says:** "The client is an online cosmetics shop; what do I ask to know what they need?"
**Right result:** a form with the "picture after 3 months" question instead of tick-box "increase awareness", no numeric promises, with digital-assets and creative-requirements parts.

### Bad 1
**User says:** "Record this client in our files, here is the information."
**Wrong:** triggering this skill and drafting a form that makes the client fill it in again.
**Why it is wrong:** the user already has the information and needs an internal profile; the right skill is `writing-client-profile`.

## Credits

Adapted from `brief-client-intake` (client intake brief, with its 20 industry variants and "real-person language" guide) in minhnv0807/ai-business-skills (MIT license). The 11-part structure and industry coverage follow that source; the text was rewritten, industry data was generalized to be usable in any market (relative price tiers, no country-specific figures), and price tiers are marked as unverified.
