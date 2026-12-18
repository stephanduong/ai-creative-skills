---
name: writing-marketing-plan
description: "Build a full marketing plan for ONE period (month, quarter or year) for a client or business: goals, segments, channels, budget, content, three-scenario KPIs, risk matrix and a week-by-week roadmap. Two modes: a full 7-part plan, or a one-page plan for small business owners. Use when the user says: marketing plan, marketing strategy, annual plan, plan for next quarter, one-page plan, plan for this client, go-to-market, GTM. A whole-period plan differs from a brief for one specific campaign (use a campaign-brief skill for that). Do NOT use for a posting calendar only (use writing-content-calendar), for back-calculating budget and KPIs from a revenue target only (use writing-kpi-plan), or for writing a single post (use writing-caption)."
---

# Writing Marketing Plan

The "master" skill: it pulls together competitor research, customer understanding and KPI math, then outputs a plan in 7 parts: Strategy, SAVE, Content, Channels and budget, KPIs, Risks, Roadmap.

## Hard rules (read before starting)

- Write all output in the user's language (or the client's, if they ask for another), with correct diacritics/spelling.
- **Drafting only.** Do not publish, send, schedule posts, spend money, call paid APIs or change anything in an ad account. Anything outward-facing needs the user's explicit go-ahead first.
- Any reference figure in this skill (rates, cost per message, budget percentages) is an **unverified estimate: ask for the client's real numbers**. When real numbers are missing, write `[REAL DATA NEEDED]`; never invent.
- Keep it plain. When a technical term (SWOT, SAVE, ROAS, LTV...) is unavoidable, add a one-sentence everyday explanation.
- Advertising and promotion law differs by country. Flag claims that need a legal check (health, finance, before/after, "best", price promises); this is a prompt to review, not legal advice.

## How this differs from sibling skills

This covers a **whole period** (month, quarter, year) for a client. A brief for one specific campaign is a different job (use a campaign-brief skill). Back-calculating budget from a revenue goal: `writing-kpi-plan`. Day-by-day posting plan: `writing-content-calendar`.

## Step 0: Client profile

Look for the client's profile file (produced by `writing-client-profile`). If it exists, read it and do not re-ask what it answers. If not, suggest running that skill first; if the user wants to continue anyway, ask the minimum.

## Gather information (max 4 questions, only what the profile lacks)

1. **What product or service?** Short description, main differentiator, price level.
2. **Who is the target customer?** Age, gender, location, behavior, biggest pain point.
3. **Goals and budget?** Monthly revenue goal, marketing budget (ads + content + people), plan duration.
4. **Current stage?** Just launched / growing / stable; channels already running; existing data (followers, email list, past customers).

## Two modes

- **Full plan** (the 7 parts below) for clients with budget and a team.
- **One-page plan** for small business owners: goal in one line - target customer in one line - 2-3 priority channels - budget split by channel - 3 metrics to track - the 3 biggest risks and how to handle them - what to do in the first 4 weeks. Ask the user to pick a mode if unclear.

## Workflow

1. Ask the (max 4) questions above.
2. Run competitor research (`writing-competitor-report`), customer understanding (`writing-customer-persona`) and KPI math (`writing-kpi-plan`); these can run in parallel, and the user can skip any step where data already exists.
3. Synthesize into the 7-part plan.
4. Suggest the next step: `writing-content-calendar` (first month's content calendar).

## Part 1: Overall strategy

**1.1 Situation summary**: product/service (name + USP) - market (geography + size) - stage - plan period - total budget.

**1.2 SWOT** (strengths, weaknesses, opportunities, threats): based on real data, not guesses.

**1.3 Competitive "moat" analysis** (data from `writing-competitor-report`): table of competitor x strongest channel x exploitable weakness x their moat x our moat. Moat types to build: brand trust - content depth (expert content competitors will not make) - loyal community - data advantage (knowing the customer better) - distribution (more channels).

**1.4 Customer understanding** (from `writing-customer-persona`): biggest pain - hidden desire - purchase barrier - buying trigger - the channels/people they trust.

## Part 2: SAVE framework (replaces the classic 4Ps; fits services and digital products)

- **Solution**: what problem the customer has - how the product solves it - the measurable result they get - how long until they see it.
- **Access**: table of channel x role (attract / nurture / convert / retain) x priority (high / medium / low).
- **Value**: price - value received (quantified) - value-to-price ratio - versus competitors (cheaper or pricier, and why) - price psychology (anchoring, bundles, tiers, trials).
- **Education**: by customer stage: unaware of the problem (pain-point content) -> aware of the problem, not the solution (guides, method comparisons) -> aware of solutions, not yet chosen (case studies, real testimonials, demonstrations) -> chosen but not acted (offers, real urgency, social proof).

## Part 3: Content plan

**3.1 Content pillars (estimate, unverified; ask for the client's real numbers)**: Education 35% (builds trust) - Inspiration 25% (case studies, stories) - Entertainment 20% (trends, behind the scenes) - Selling 15% (offers, direct calls to action) - Community 5% (Q&A, polls, featured customers). Total = 100%.

**3.2 Funnel allocation (estimate, unverified)**: Awareness 40% (pain-point hits, entertainment, education; metrics: views, reach, followers) - Consideration 35% (proof, experts, process; engagement, saves, clicks) - Conversion 15% (offers, real urgency, retargeting; messages, leads, orders) - Retention 10% (value for VIPs, referrals; repeat purchase, lifetime value).

**3.3 Repurposing matrix**: one source piece becomes 7+ versions (a 3-5 minute long video -> 3 short clips of 15-30 seconds, 1 carousel of 5-7 slides, 1 blog post of 800-1500 words, 1 email, 3 quote cards, 1 audio clip). Details in `writing-content-calendar`.

**3.4 Content source mix (estimate, unverified)**: made by founder/expert 30% - official brand content 30% - user-generated (reviews, real testimonials) 25% - made by staff 15%.

## Part 4: Channel system and budget

**4.1 Channel table**: TikTok (organic + paid), Facebook, local messaging app official account (e.g. Zalo OA in Vietnam, WhatsApp Business elsewhere), email, website/SEO, creator (UGC/KOC) network, other. For each: funnel stage - monthly budget - primary metric. Pick channels that fit the client's real customers; do not fill every row just to be complete.

**4.2 Budget allocation by stage (estimate, unverified; this split differs from the table in `writing-kpi-plan`, so do not add them together)**:

| Item | Launch (months 1-3) | Growth (months 4-6) | Stable (month 7+) |
|---|---|---|---|
| Paid ads | 45-55% | 35-45% | 25-35% |
| Content production | 20-25% | 20-25% | 15-20% |
| Creators / influencers | 15-20% | 15-20% | 10-15% |
| Tools and platforms | 5-10% | 5-10% | 5-10% |
| Community and retention | 5% | 10-15% | 20-25% |
| Contingency | 5% | 5% | 5% |

**4.3 Concrete budget table**: line item (Meta ads, TikTok ads, content, creator fees, tools, 5% contingency) x monthly budget x % x notes. The total must add to exactly 100%. Every number is decided by the user/client; you only propose.

## Part 5: KPIs and performance

**5.1 Back-calculated KPIs** (detail: `writing-kpi-plan`): revenue goal / average order value = orders needed -> / close rate = appointments needed -> / lead-to-appointment rate = leads needed -> / message-to-lead rate = messages needed -> x cost per message = ad budget needed. Take every rate from the client's real numbers; if missing, use a labeled industry benchmark with a warning.

**5.2 Three-scenario KPIs** (bad - base - good): cost per message (+30% / benchmark / -20%) - message-to-lead - lead-to-appointment - appointment-to-customer -> orders/month -> revenue/month -> ROAS -> budget needed.

**5.3 Per-channel KPIs**: targets for month 1, month 3, month 6 per channel (views, followers, cost per message, open/click rate of the messaging account and email, organic SEO traffic...).

**5.4 Business KPIs**: ROAS from a target ROAS computed from the client's real contribution margin (method: `writing-kpi-plan`; do not use a fixed "3x") - LTV:CAC from 3:1 (common convention; unverified estimate) - payback under about 6 months (matches `writing-kpi-plan`; unverified estimate). Formulas: ROAS = revenue / ad cost; CAC = total marketing cost / new customers; LTV = order value x average number of purchases x lifetime; payback = CAC / (order value x profit margin).

## Part 6: Risk matrix

Table of risk x probability x impact x severity x response, at least 5 risks. Suggested starting set: cost per message spikes in shopping season (CRITICAL: cut ad budget 30%, shift to organic + user content) - ad fatigue (under 2 weeks; HIGH: prepare 3-5 new creatives weekly, test constantly) - competitor slashes prices (HIGH: focus on value and trust, do not compete on price) - platform algorithm change (HIGH: diversify channels) - content staff leaves (MEDIUM: document the process, have a backup) - negative feedback goes viral (CRITICAL: respond early and transparently) - budget cut (MEDIUM: plan B at 50% budget, prioritize organic) - lack of customer data (LOW: collect data from day 1, with consent).

Severity: **CRITICAL** directly affects revenue, act within 24 hours, tell the client - **HIGH** act within 48 hours, adjust the plan - **MEDIUM** act within 1 week - **LOW** note it.

## Part 7: Implementation roadmap

**7.1 By week (first month)**: Week 1 research and channel setup - Week 2 produce the first content batch (15-20 pieces) and creator briefs - Week 3 test ads, post organically, start nurturing, have first 7-day data - Week 4 optimize ad creatives, scale good channels, cut weak ones, month-1 report and month-2 plan. Columns: item - detail - deliverable - owner (name).

**7.2 Milestones**: Month 1: setup done, test running, first data - Month 2: winning creatives and audiences found - Month 3: scale the main channels, stable funnel - Month 6: the system runs itself, metrics stable.

## Skill chain

```
writing-marketing-plan (MASTER)
  |-- [1] writing-competitor-report    -> competitor analysis, find gaps
  |-- [2] writing-customer-persona       -> understand the customer, pain points
  |-- [3] writing-kpi-plan -> budget and KPIs from the revenue goal
  |-- [4] export the plan (this file)
  |-- [5] writing-content-calendar       -> first month's content calendar
```

## Checklist before delivering

- [ ] All 7 parts present (Strategy, SAVE, Content, Channels and budget, KPIs, Risks, Roadmap), or all lines of the one-page plan
- [ ] SWOT based on real data, not guesses
- [ ] Moat clearly identified, not generic
- [ ] SAVE has all 4 elements
- [ ] Content pillars have specific percentages that sum to 100%
- [ ] Funnel allocation follows 40/35/15/10, or the reason for changing it is stated
- [ ] Budget split by stage, totals 100%
- [ ] Three-scenario KPIs calculated
- [ ] Risk matrix has at least 5 risks with severity and response
- [ ] Roadmap has monthly milestones
- [ ] Every reference figure is labeled as an unverified estimate; missing real figures are `[REAL DATA NEEDED]`
- [ ] Every number is measurable; no vague "grow strongly" or "more"
- [ ] The decisions the user must approve are listed (budget, channels, owners)
- [ ] You did not publish or spend anything

When done, say that this skill was used.

## Examples

### Good 1
**User says:** "Make a Q1 marketing plan for a client who sells skincare online, small budget."
**Right result:** ask which mode; seeing the small budget, propose the one-page plan: goal, customer, 2-3 channels, budget per channel, 3 metrics, 3 risks, first-4-week actions. Missing numbers are marked `[REAL DATA NEEDED]`.

### Good 2
**User says:** "Do the full version for the whole year, there is a content team."
**Right result:** ask at most 4 missing questions, gather competitor research, customer understanding and KPI math, produce the 7 parts, then suggest the first month's calendar.

### Bad 1
**User says:** "What should we post this month on the client's page?"
**Wrong:** triggering this skill and writing a whole SWOT, SAVE and yearly roadmap.
**Why it is wrong:** the user only needs a posting calendar; the right skill is `writing-content-calendar`.

## Credits

Adapted from `ke-hoach-mkt` in minhnv0807/ai-business-skills (MIT license): the 7-part structure, SAVE framework, funnel and content-pillar split, risk matrix and roadmap. Reference percentages are marked as unverified estimates; wording, modes, rules and checklists were rewritten.
