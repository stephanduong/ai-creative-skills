---
name: writing-email-sequence
description: "Draft email sequences (welcome, nurture, promotion, win-back) and, optionally, short messages for a local messaging app (e.g. Zalo Official Account in Vietnam): audience segments, subject lines, automation flows, send schedule, A/B test plan, metrics. Use when the user says: email marketing, automated email sequence, welcome email, nurture sequence, broadcast message, I have a list but don't know what to send, nobody opens our emails, customer care by messaging app, email sequence. CONTENT AND PLAN ONLY: never sends, never imports lists, never creates tool accounts, never turns on automation. Does not write email HTML. Do NOT use for social captions (use writing-caption) or a monthly posting calendar (use writing-content-calendar)."
---

# Writing Email Sequence

> Email and messaging-app official accounts are owned channels: no algorithm in between, no cost to re-reach people who subscribed. This skill drafts **content and the send plan**; sending is done by the user or client.

## Hard rules

- **Draft only.** Do not send email or messages/SMS, do not import or upload customer lists to any tool, do not create sending-tool accounts, do not turn on automation, do not schedule sends, do not spend money or call paid APIs. Anything outward-facing needs the user's explicit go-ahead. Recipients must be people who **opted in** (see compliance).
- Operating rules: `references/operating-rules.md` (especially rules 2, 3, 7). Data-protection notes (not legal advice): `references/marketing-law-checklist.md`, section on personal data.
- Never invent figures, testimonials or reviews; offers and deadlines in a message must be **real**. Missing figures → `[REAL DATA NEEDED]`. Open-rate benchmarks, messages-per-week limits and best send hours below are **rules of thumb and estimates, unverified: confirm with the client's own data and the tool's current policy**. Any "cap" or "limit" for a messaging app below is advice for keeping followers, not an official platform limit.
- Explain jargon (open rate, automation, SPF) in one plain sentence.

## Step 0 and intake

Read the client profile (`writing-client-profile`) and the brand voice (`writing-brand-voice`) if they exist. Ask at most four questions:

1. **What product/service?** Short description + customers.
2. **Goal?** Capture new leads, nurture existing leads, sell, or win back past customers?
3. **Is there a list yet?** How many emails / messaging-account followers? Segmented? How exactly did they consent?
4. **Which sending tool?** (or none yet). Is a sending domain set up? (Technical work done by the client or whoever sets up the tool; you only list what to ask.)

## Core principles

| Principle | Meaning |
|---|---|
| Value before selling | 80% value emails, 20% selling emails |
| Segment before sending | Never send one email to the whole list |
| One email = one purpose | One primary CTA per email |
| Mobile first | Most opens are on phones (estimate; verify): write for a small screen first |
| Test constantly | A/B test subject lines and send times regularly |
| Respect recipients | Clear unsubscribe link, no spam |

## Anatomy of an email

| Element | Limit | Role |
|---|---|---|
| Subject | 50 characters (about 30 show on phones; estimate, varies by app) | Drives open rate |
| Preview text | 90 characters (estimate) | Complements the subject |
| Header | Logo + brand name | Fast recognition |
| Body | 150–300 words (nurture), 100–200 (promotion) | Main content |
| CTA | 1 primary, at most 1 secondary | Conversion |
| Footer | Unsubscribe + address + contact | Legal compliance |

## Subject-line formulas

| Formula | Hypothetical example | Use for |
|---|---|---|
| **Curiosity** | "What 90% of people get wrong about [topic]" (number must be real) | Awareness, nurture |
| **Benefit** | "[Result] in [time]: here's how" | Consideration, nurture |
| **Urgency** | "24 hours left: [offer] ends tomorrow" (real deadline) | Conversion, promotion |
| **Personalization** | "[Name], I have something for you" | Win-back, VIP |
| **Number** | "5 steps to [result]: step 3 matters most" | Education, nurture |

Rules: short, under 50 characters · no ALL CAPS · avoid spam-trigger words ("100% FREE", too many exclamation marks) · test two subjects per send · preview text complements, never repeats, the subject.

## Audience segments

**By behavior:** Active (opened in last 30 days → all email types) · Warm (opened 31–60 days ago → nurture + light offers) · Cold (no open in 60+ days → win-back sequence) · High-interest (clicked a link in last 14 days → specific offers) · New (subscribed in last 7 days → welcome sequence).
**By purchase history:** Never bought (nurture → trial offer) · Bought once (repurchase offer + cross-sell) · Loyal (3+ purchases: VIP offers, loyalty, referral) · Lapsed (inactive 90+ days: comeback offer).
**By interest:** interested in topic A / topic B (deeper content on that topic) · unknown (survey email or varied content).

## Sequence templates

**Welcome (3 emails, on signup):** (1) immediately: "Welcome [Name], here's a gift" → brand intro + deliver value now (guide, checklist, real offer) → download/use now · (2) +2 days: "[Name], 3 things to know about [brand]" → brand story + differentiators + real social proof → read more · (3) +4 days: "How [brand] helped [X people] achieve [result]" (real numbers and result) → case study / testimonial → book / view product.

**Nurture (5 emails, after welcome):** +7 days solve pain #1 (education) · +10 days pain #2 (specific how-to) · +14 days strong social proof (real case study) · +17 days soft offer (introduce the product as the solution) · +21 days strong offer + real urgency (a genuine time-limited offer).

**Win-back (3 emails, for the cold segment):** (1) day 1: "Long time no see, [Name]" → recall the value + ask if they're still interested → click to keep receiving · (2) +3 days: "[Name], here's something just for you" → exclusive comeback offer → use the offer · (3) +7 days: "Last email: do you want to stay?" → say you'll stop sending if no response → click to stay / auto-remove.

**Promotion (1 email or a 2–3 email sequence):** 3 days before: teaser "A special offer is coming" · launch day: the offer, benefits, deadline, CTA · 24 hours before expiry: "24 hours left" (real urgency).

**Transactional / behavior-triggered:** order placed → order confirmation (details + next steps) · payment received → invoice/receipt (amount, order ID, support contact) · booking made → appointment confirmation (time, place, what to prepare) · service completed → thank-you + survey + review request.

## Automation flows

Describe the flow in words or a diagram for the user/client to approve; building it in the tool is their job.

```
Trigger: [user action]
  ├── Send email 1 (immediately)
  ├── Wait 2 days
  ├── Condition: opened email 1?
  │   ├── Yes → email 2A (next content)
  │   └── No → email 2B (new subject, same content)
  ├── Wait 3 days
  ├── Condition: clicked a link in email 2?
  │   ├── Yes → move to "High-interest" → send offer
  │   └── No → email 3 (high value, re-engage)
  └── End of sequence → move to regular newsletter
```

Welcome → Nurture → Close flow: new signup → 3 welcome emails (day 0, +2, +4) → condition: clicked any link? (Yes: Warm segment → nurture; No: Cold segment → win-back) → nurture 1–5 (+7 to +21) → condition: purchased? (Yes: post-purchase flow; No: final offer + real urgency → regular newsletter) → weekly newsletter (80% value, 20% offers).

## A/B test plan

| Priority | Element | A | B | Metric | Minimum sample |
|---|---|---|---|---|---|
| 1 | Subject | Curiosity | Benefit | Open rate | 500 emails/variant |
| 2 | Send time | 8:30 a.m. | 8:00 p.m. | Open rate | 500 emails/variant |
| 3 | CTA | Orange button | Blue button | Click rate | 500 emails/variant |
| 4 | Length | Short (150 words) | Long (300 words) | Click rate | 500 emails/variant |
| 5 | Sender name | Brand name | Personal name | Open rate | 500 emails/variant |

Rules: test one element at a time · split evenly at random (50/50 or 20/20/60) · wait at least 24 hours before concluding · at least 500 emails per variant to mean anything (smaller = a trend only) · keep results in a spreadsheet to accumulate knowledge. You write the plan; the user/client runs the tests and sends back figures for analysis.

## Send times (estimates, unverified: ask for the client's own data)

| Time slot | Effectiveness | Fitting email types |
|---|---|---|
| 8:00–9:00 a.m. | High | Nurture, education, B2B |
| 12:00–1:00 p.m. | Medium–High | Promotions, offers |
| 8:00–9:00 p.m. | High | Promotions, win-back, B2C |
| 6:00–7:00 a.m. | Medium | Newsletters, digests |

Best days: Tuesday–Thursday (avoid busy Mondays and weekends) · avoid public holidays and month-end · B2B during office hours; B2C outside them (lunch, evening). Adjust to the client's local time zone and habits.

## Optional: local messaging app (e.g. Zalo Official Account in Vietnam)

In some markets an official account on a local messaging app (Zalo OA in Vietnam, LINE in Japan/Thailand, WhatsApp Business elsewhere) is read far more than email but comes with a **narrower permission**: send too much and people unfollow, and you can't win them back. Treat the messaging app as "for important, short messages" and email as "for long content". The numbers below were written for Zalo OA in Vietnam; treat them as starting points and check the app's current policy and pricing.

| | **Email** | **Messaging-app official account** |
|---|---|---|
| Typical open/read rate (estimate, verify) | 15–25% average, 25–35% good | 40–60% average, **60–80% good**, 80%+ excellent |
| Suitable length | Long: storytelling, education, many links | Very short: 3–6 lines, one idea |
| Safe frequency | 1–2 per week (up to 3 during welcome or a promotion) | **Advice to keep followers, not an official limit (estimate): at most 2–3 per week, safest ≤ 2** |
| Cost | Nearly free on tool plans | Per message sent; prices change: check the provider's page on planning day, don't fix prices in the deliverable |
| Risk if overdone | Spam folder, unsubscribes | **Followers unfollow: lost for good** |
| Fitting message types | Nurture, education, newsletters, long sequences | Reminders, order confirmations, limited offers, urgent notices |

**Messaging discipline:** promotional frequency ≤ 2 per week (3 at most; beyond that, unfollow rates jump) · unfollow rate per promotion < 5% (above that, stop and review content and audience) · read rate ≥ 40% to be acceptable, aim for 60–80% (below 40% = wrong audience or irrelevant message) · personalization is mandatory: recipient's name or a clearly defined segment (a generic blast to the whole list is spam) · segment by behavior/purchase history (sending product A's offer to someone who just bought A costs trust). All numbers in this paragraph are estimates, unverified.

**Content mix for promotional messages:** value (guides, tips, knowledge) 40% · stories/updates (behind the scenes, customer stories, news) 30% · social proof (reviews, customer results, **real figures**) 20% · offers/selling **10%**. Inverting this ratio (all offers) is the fastest way to lose the list.

**Anatomy of a message:**

```
[Line 1: short hook, ≤ 40 characters, states the problem or benefit directly]
[2–4 lines: one idea, short sentences, clear line breaks]
[One CTA: verb + specific benefit]
[Short link with UTM tracking]
```

Writing rules: (1) one message = one idea = one CTA, never two offers · (2) never paste an email into the app (a 300-word email → a 60–80-word message) · (3) personalize with the name in line 1 where possible · (4) links carry UTM tags (`utm_source=messaging&utm_medium=oa&utm_campaign=...`), otherwise you can't separate the channel's contribution from organic · (5) never send outside sensible hours (messages pop onto lock screens; wrong timing is a real annoyance).

**Good send windows (estimates, verify):** 7:00–8:30 a.m. (reminders, same-day actions) · 11:30 a.m.–12:30 p.m. (offers, short skimmable content) · 8:00–9:30 p.m. (personal content, stories, B2C offers).

## Running email and messaging in parallel

Don't run two independent channels: merge them into one calendar so they don't collide and each plays to its strength.

**14-day template (nurture → close):**

| Day | Email | Messaging app | Coordination note |
|---|---|---|---|
| D+0 | **E1 Welcome**: send the resource, set expectations | Short confirmation: "We've emailed you [resource]" | The message makes sure they know an email is coming, lifting E1 opens |
| D+2 | **E2 Story / why we do this** | n/a | Long content, email only |
| D+4 | **E3 Knowledge / useful tip** | Short value message excerpted from E3 + link to read in full | The message pulls back people who haven't opened the email |
| D+6 | **E4 Social proof (real case study)** | n/a | |
| D+8 | **E5 Handle the biggest objection** | n/a | |
| D+10 | **E6 Offer (soft sell)** | Offer announcement, one CTA | The message does the "wake-up" job |
| D+12 | **E7 Urgency push + Q&A** | n/a | |
| D+14 | **E8 Final reminder** | Deadline reminder (only to people who clicked but didn't buy) | The final message goes to a narrow segment, not the whole list |

**Coordination rules:** (1) don't message on the same day as an important email, except D+0 (confirmation) and deadline day · (2) at most 4 messages in 14 days (more breaks the 2-per-week advice) · (3) the final message goes only to engaged people (opened or clicked) · (4) email does the heavy lifting (explain, persuade), the messaging app does the nudging.

**Shared measurement:** open/read rate · interest (CTR ≥ 3% / click rate per message) · annoyance (unsubscribe < 0.5% per email / unfollow < 5% per promotion) · contribution (leads/orders tagged `utm_medium=email` / `utm_medium=oa`). Compare monthly (the user sends figures, you analyze). The channel with lower cost per lead gets more weight in the next sequence, without breaking the messaging frequency advice.

## Technical handoff (the user does not do the technical setup)

A list you prepare for whoever sets up the client's sending tool: send from the brand's **own domain**, not a free mailbox domain · set up domain authentication records (SPF, DKIM, DMARC) · **warm up a new domain gradually**: week 1 send 50–100 emails/day to internal and close contacts, week 2 100–300 to newest subscribers, week 3 300–500 widening to the active segment, week 4+ 500–1,000+ to the whole list except the cold segment (estimate; follow your sending tool's official guidance); watch the bounce rate · clean the list quarterly (remove bounces, no opens in 6 months) · never buy lists · keep text-to-image ratio at least 60% text · **every email has an unsubscribe link** · test with a small list before mass sends. Sending tools range from free-limited to paid-monthly; you only help the user/client choose by criteria (list size, automation, language support, price, server region) and check prices on the official page on planning day; they sign up and configure.

## Data-protection compliance

Legal obligations vary by country (example: Vietnam's personal-data law that took effect in 2026; see `references/marketing-law-checklist.md`; **verify the current text, not legal advice**). The table below is **good practice for email**, not a legal citation; check the actual law before putting it into a policy or contract.

| To do | How (good practice) |
|---|---|
| Double opt-in | Send a confirmation email after signup; add to the list only after they click to confirm |
| No pre-ticked box | The email-consent box is empty and separate from the terms-of-service box |
| Clear purpose | Next to the signup button: "Subscribe to emails about [what]" + a link to the data policy |
| Consent log | Keep the time, form source and exact consent text per address |
| One-click unsubscribe | A link in every email, one click, no login; process it promptly and truly |
| No bought lists | Never buy or rent email/phone lists; send only to people who consented |
| Audience files for ads | Upload customer lists to ad platforms only with a consent basis for advertising |
| Deletion requests | Provide a way to request deletion; name who handles it |

When AI drafts or auto-replies to customers, the first message must tell customers they are talking to AI.

## KPIs and benchmarks (rules of thumb, unverified)

Weekly: open rate (typical 15–25%; poor < 15%, good 25–35%, excellent > 35%) · click rate CTR (1–3%; poor < 1%, good 3–5%, excellent > 5%) · click-to-open CTOR (10–15%; poor < 10%, good 15–25%, excellent > 25%) · unsubscribes (0.3–1%; poor > 1%, good 0.1–0.3%, excellent < 0.1%) · bounces (1–3%; poor > 3%, good 0.5–1%, excellent < 0.5%) · spam complaints (0.05–0.1%; poor > 0.1%, good < 0.05%, excellent < 0.01%). Monthly: list growth = (new − unsubscribed) / total, target > 5% per month · revenue per email, rising vs last month · purchase rate per click > 2% · email ROI: (revenue − cost) / cost (no benchmark given: commonly cited ROI figures lack verifiable sources).

## Output structure (8 sections)

File name: `email-messaging-strategy-[client]-[YYYY-MM-DD].md`, saved next to the project/client folder; tell the user where.

1. **Goals:** table of goal × metric × target × deadline.
2. **Audience segments:** segment × criteria × size × suitable email type.
3. **Welcome sequence:** for each email: subject (≤ 50) · preview text (≤ 90) · 2–3 sentence summary · CTA · send timing. Write the full copy when the user asks for the finished version; never leave `[...]` blanks.
4. **Nurture sequence:** table # × day × topic × subject × CTA.
5. **Recurring schedule:** day × time × type × recipient segment × topic (e.g. Tuesday 8:30 a.m. nurture for the active segment; Thursday 8:00 p.m. promotion for the high-interest segment).
6. **Automation flow:** described in words / diagram.
7. **This month's A/B test plan.**
8. **Setup checklist** (for the person implementing): see technical handoff.
Add a **Messaging app** section when relevant: message schedule, copy of each message (≤ 6 lines), and the joint calendar with email.

## Checklists

**Before the user/client sends each email:** subject < 50 characters, preview < 90 · one primary CTA · links work (click each) · renders well on a real phone · unsubscribe link present · no typos or merge-field errors (test the name field) · spam-score check (most tools have one).
**Before turning on automation:** flow logic is right (draw it on paper) · branching conditions work (test both branches) · waits are sensible · exit conditions are clear · no clash with other regular emails.
**Monthly:** compare open and click rates with last month · remove bounces · update segments from new behavior · refresh subject lines from A/B results · check list growth.
**Messaging app branch:** promotional frequency ≤ 2 per week (3 at most), counted across the whole month before scheduling · content mix 40 / 30 / 20 / 10 · each message ≤ 6 lines, one idea, one CTA, not copied from email · personalized or segment-targeted · links carry `utm_medium=oa` · inside send windows · read rate ≥ 40%, unfollow < 5% per promotion · messaging and email scheduled together, no collisions (except D+0 and deadline day).
**Hard rule:** nothing was sent, no list imported, nothing switched on; the user/client does all of that after approval; recipients have opted in.

## Handing off

Understand the pain points to nurture correctly: `writing-customer-persona` · subject-line and hook formulas: `writing-ad-copy`, `references/hook-formulas.md` · sync with the content calendar: `writing-content-calendar` · landing page for the CTA: `writing-landing-page` · voice: `writing-brand-voice`.

## Examples

**Good 1.** User: "The client has a list of 500 emails and doesn't know what to send, draft something."
Right result: audience segments, a welcome sequence (subjects under 50 characters, preview text under 90, one CTA per email), a send schedule and an A/B test plan. Send times and open rates are labelled estimates to verify with the client's own data. States that nothing was sent or imported.

**Good 2.** User: "Add the messaging-app channel for the client too."
Right result: a separate messaging branch, each message at most 6 lines, one idea and one CTA, not pasted from email, promotions no more than twice a week, scheduled jointly with email so they don't collide.

**Bad 1.** The assistant drafts a 15-line message, plans a daily promotion and adds "buy 1 get 1 free today only" when the client never mentioned that offer.
Why wrong: breaks length and frequency guidance, and the offer is invented; the skill must ask for the real offer and keep the content mix.

## Credits

Adapted from the email-marketing skill in **minhnv0807/ai-business-skills** (https://github.com/minhnv0807/ai-business-skills), MIT License, Copyright (c) 2025 Over Powers Agency. Rewritten and generalized; the Zalo OA branch is kept as an optional local-messaging-app section.
