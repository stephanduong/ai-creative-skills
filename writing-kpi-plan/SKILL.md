---
name: writing-kpi-plan
description: "Back-calculate from a revenue goal to the number of orders and leads needed, maximum cost per lead (CPL), the ad budget required, the break-even point, three scenarios, and healthy / warning / stop thresholds for each funnel step; also forward-calculate from a budget to expected orders. Answers the questions shop owners actually ask. Use when the user says: reverse KPI, what is the max CPL, how much budget do I need, calculate backwards from revenue, how many orders for goal X, break-even ROAS, budget to reach X orders, I have $5,000 how many orders can I get, KPI calculator. The skill only calculates and recommends on paper: it never runs ads, changes budgets or spends money. Do NOT use for a full marketing plan (use writing-marketing-plan) or for writing ad copy (use writing-ad-copy)."
---

# Writing KPI Plan

Turn a question like "to reach $20,000 revenue a month, how much must I spend on ads?" into a clear worksheet: orders needed, leads needed, maximum cost per lead, budget, three scenarios, break-even.

## Hard rules (read before starting)

- Write all output in the user's language, with correct diacritics/spelling. Use the currency the user uses; the worked examples here use USD and are hypothetical illustrations, not benchmarks.
- **Calculate and draft only.** Do not run or edit ads, connect ad accounts, change budgets, spend money or call paid APIs. Anything phrased "pause / scale / cut channel" is only a **recommendation** in the recommendation block (rule 7 below); the user or client acts on their own account.
- **No industry benchmark in this skill is verified.** Every rate, threshold, cost and seasonal uplift below is an **(estimate, unverified: ask for the client's real numbers)** working convention. The client's real numbers beat any benchmark. When a number is missing, write `[REAL DATA NEEDED]`; never invent.
- Keep it plain. When a term (CPL, ROAS, LTV, CAC, AOV...) is unavoidable, add an everyday explanation: CPL is the cost to get one potential customer to leave details or send a message; ROAS is how much revenue comes back per unit spent on ads; AOV is the average value of one order.

## Step 0 and information gathering

Read the client's profile (from `writing-client-profile`) if it exists. Ask at most 4 questions:

1. **What is the goal?** Revenue of X per month? Or "I have budget X, how many orders can I get?"
2. **Product / service and selling price?** Average order value (AOV). **Contribution margin before advertising** (selling price minus cost of goods minus variable costs such as shipping, payment fees, returns, marketplace fees). Without the margin you cannot compute Max CPL or Break-even ROAS: ask first.
3. **Industry and current channel?** Is there current cost-per-message (CPMess) or CPL data?
4. **Campaign duration?** 1, 3 or 6 months? Any phases?

## Two directions

**Direction 1: reverse (from revenue to budget).** Use for: "I want $20,000 a month, how much ad money do I need?"

```
Revenue goal
  / AOV                              = ORDERS NEEDED
  / appointment-to-customer rate     = APPOINTMENTS NEEDED
  / lead-to-appointment rate         = LEADS NEEDED
  / message-to-lead rate             = MESSAGES NEEDED
  x CPMess                           = AD BUDGET NEEDED
```

(If the business has no appointment step, skip it: orders = leads x close rate.)

**Direction 2: forward (from budget to revenue).** Use for: "I have $5,000, how many orders can I get?"

```
Budget / CPMess                      = EXPECTED MESSAGES
  x message-to-lead rate             = EXPECTED LEADS
  x lead-to-appointment rate         = EXPECTED APPOINTMENTS
  x appointment-to-customer rate     = EXPECTED ORDERS
  x AOV                              = EXPECTED REVENUE
```

## Unit economics: calculate BEFORE the first ad dollar

The two directions say **how much money is needed**. This part says **how much is a loss**.

```
Orders needed          = Revenue goal / AOV
Leads needed           = Orders needed / close rate (lead -> purchase)
Max CPL (break-even)   = (Revenue goal x contribution margin %) / Leads needed
Target CPL (profitable)= Max CPL / 1.5
Break-even ROAS        = 1 / contribution margin %
Target ROAS            = Break-even ROAS x 1.5   (safety margin)
Ad budget              = Leads needed x Target CPL
CAC                    = Total ad cost / New customers
LTV                    = AOV x purchases per year x years retained
LTV : CAC              = LTV / CAC   (healthy threshold: 3:1 or better)
Payback period         = CAC / (gross profit per customer per month)
```

**Contribution margin before advertising** = (selling price - cost of goods - variable costs) / selling price, where variable costs include shipping, payment, returns and marketplace fees. Subtracting only cost of goods (gross margin) makes Max CPL and Break-even ROAS too optimistic. Selling on a marketplace means the marketplace fee must be inside the margin.

**Hypothetical example (an online course):** AOV $150 - contribution margin before ads 70% - lead-to-purchase close rate 30% - goal $15,000/month.

| Step | Formula | Result |
|---|---|---|
| Orders needed | 15,000 / 150 | **100 orders** |
| Leads needed | 100 / 30% | **334 leads** |
| Max CPL (break-even) | (15,000 x 70%) / 334 | **~$31.4** |
| Target CPL (profitable) | 31.4 / 1.5 | **~$21.0** |
| Break-even ROAS | 1 / 0.7 | **1.43x** |
| Target ROAS | 1.43 x 1.5 | **2.14x** |
| Ad budget | 334 x 21.0 | **~$7,000** |
| Check | 15,000 / 7,000 | ROAS 2.14x: consistent |

How to read it: a CPL of $31.4 is break-even, $21 is profitable. If the market currently gives a CPL of $35 you should not run: fix the offer, the AOV or the margin first.

**LTV : CAC: should we scale?**

| Ratio | Meaning | Recommendation |
|---|---|---|
| < 1:1 | A loss on every customer | STOP scaling. Fix the product or price first |
| 1:1 to 3:1 | Break-even to viable | Optimize conversion, raise AOV; do not scale yet |
| > 3:1 | Healthy, can grow | Start controlled scaling |
| > 5:1 | Very good | Increase budget strongly |

Payback of CAC should be under about 6 months for a small business (estimate, unverified). A longer payback ties up cash: a nice ROAS can still "kill" the company.

## Healthy thresholds per step: warning and stop

Each funnel step has its own threshold (the CTR, frequency and step-rate thresholds are working conventions: estimates, unverified; ask for the client's real numbers). Check daily while ads run (the user or client reads the numbers and sends them to you); when a step crosses its STOP threshold, fix that step before pouring in more money.

| Metric | Healthy | Warning | STOP | Recommendation at the stop threshold |
|---|---|---|---|---|
| CPL / CPMess | <= 1.0x target | 1.0-1.5x; > 1.5x for 7 days in a row = change creative / audience | > 3.0x after enough data, or 0 conversions after spending >= 3x target | Recommend pausing (recommendation block; the user/client acts); find the cause (the user sends numbers, you diagnose) |
| ROAS | >= Target ROAS | < Break-even x 0.8 | < Break-even | Re-examine the offer and price before changing creative |
| CTR (Meta) | >= 1.5% | < 0.8% | < 0.5% | Replace the creative: the problem is the hook, not the audience |
| Frequency (heuristic, cold audience, 7 days) | <= 2.5 | > 2.5 with falling CTR = prepare new creative | Retargeting tolerates more; compare with the account's history | Change creative and widen the audience |
| Message -> Lead | >= industry benchmark | 15% below benchmark | 30% below benchmark | The problem is in the conversation, not the ad |
| Lead -> Appointment | 60-75% | 40-60% | < 40% | Fix the follow-up process and response speed |
| Appointment -> Customer | 40-55% | 25-40% | < 25% | The problem is the experience and price, not marketing |

**How to read thresholds:** when several steps are red at once, fix the **step closest to the money first** (appointment -> customer), then move back toward the top of the funnel. Fixing CPL before fixing the close rate burns money faster.

KPIs by funnel stage: Awareness (CPM, reach, video views) - Consideration (CTR, CPC, landing-page views; CTR from 1.5% on Meta) - Conversion (CPMess, CPL, CPA; measured in the ads manager and the sales ledger / CRM) - Revenue (ROAS, revenue; from the computed Target ROAS).

## Rough reference rates (estimate, unverified: ask for the client's real numbers)

> No source verifies the figures in this section. Use them only for a first orientation, never to commit to a client. Replace them with the client's own numbers as soon as possible. Cost-per-click, CPM, CPL and CPMess levels differ greatly by country, platform and season, so this skill ships no cost benchmarks; ask the user for the current figures from their ad account.

**Conversion rates by industry (rough ranges):**

| Step | General average | Beauty & spa | Food & beverage | Education | E-commerce | Real estate |
|---|---|---|---|---|---|---|
| Message -> Lead | 50-60% | 55-65% | 45-55% | 40-50% | n/a | 35-45% |
| Lead -> Appointment | 50-60% | 55-65% | 40-55% | n/a | n/a | 10-20% |
| Appointment -> Customer | 30-40% | 40-55% | n/a | 5-15% | 1-3% | 5-15% |
| Customer -> Repeat purchase (90 days) | 15-25% | 20-35% | 25-40% | n/a | 10-20% | n/a |

Typical ROAS ranges quoted for orientation: online courses 3-8x - beauty / skincare 3-7x - food 3-6x - fashion e-commerce 2-5x - software / B2B 3-10x. Typical Meta CTR: 1-3% depending on the industry.

**How to use:** compare the **Max CPL** you just computed with the CPL range the client's own account shows for the industry. If Max CPL is below the low end of that range, the model cannot run on ads: fix AOV / margin / close rate first, not the ad creative.

**Seasonality raises display cost (CPM) (estimate, unverified):** the biggest sales season (for example the main national holiday, Black Friday, double-date sale days) +20-50% - summer +10-15% - normal months: baseline. Check in the client's own account.

## Three-scenario table

| Metric | Bad | Base | Good |
|---|---|---|---|
| CPMess | industry avg + 30% | industry avg | industry avg - 20% |
| Message -> Lead | industry avg - 15% | industry avg | industry avg + 15% |
| Lead -> Appointment | industry avg - 10% | industry avg | industry avg + 10% |
| Appointment -> Customer | industry avg - 10% | industry avg | industry avg + 10% |

**Hypothetical example (a spa, AOV $25, goal $10,000/month):**

| Step | Bad | Base | Good |
|---|---|---|---|
| Orders needed | 400 | 400 | 400 |
| Appointment -> Customer | 36% | 45% | 55% |
| Appointments needed | 1,111 | 889 | 727 |
| Lead -> Appointment | 47% | 60% | 69% |
| Leads needed | 2,364 | 1,481 | 1,054 |
| Message -> Lead | 47% | 60% | 69% |
| Messages needed | 5,030 | 2,469 | 1,527 |
| CPMess | $1.95 | $1.50 | $1.20 |
| **Ad budget** | **~$9,810** | **~$3,700** | **~$1,830** |
| **Expected ROAS** | **1.02x** | **2.70x** | **5.46x** |

Reading it: the bad case needs ~$9,810 of ads for $10,000 revenue, ROAS ~1.02x, below break-even (1 / contribution margin before ads), so it loses money - the base case needs ~$3,700, ROAS 2.7x, acceptable - the good case ~$1,830, ROAS 5.5x, very good. **Use the base for planning, the bad as a reserve, the good as the optimization target.**

## Sensitivity analysis

Which variable matters most? Raise each variable by 10% and see how the budget moves: CPMess +10% -> budget +10% (direct 1:1) - message -> lead +10% -> budget -9% (big effect) - lead -> appointment +10% -> -9% - appointment -> customer +10% -> -9% - AOV +10% -> -9% (fewer orders needed, indirect). The 80/20 rule: usually the two most influential variables are **CPMess** (depends on creative and audience; optimize by A/B testing) and **message -> lead** (depends on conversation quality: the closing script and response speed). Rank improvements from easy to hard: CPMess (easy: test 3-5 creatives a week, change hooks and formats) - message -> lead (easy: train the team, a standard script, reply in under 5 minutes) - lead -> appointment (medium: a 3-touch follow-up process, nurturing content, offers) - appointment -> customer (hard: service quality, first impression, upselling).

## Break-even point

```
Break-even (orders) = Fixed costs / (AOV - variable cost per order)
Break-even (days)   = Break-even (orders) / average orders per day
```

Fill-in table: monthly fixed costs (ad budget, content production, marketing staff, tools, creators) - AOV - variable cost per order (cost of goods, shipping, commissions, payment-gateway fees, returns, marketplace fees) - contribution per order before ads = AOV - variable cost (ads already sit in fixed costs) - break-even orders = total fixed costs / contribution per order - break-even days = break-even orders / 30. Assessment: break-even under 50% of expected orders -> safe, can scale - 50-80% -> tight, optimize costs first - above 80% -> high risk, easy to lose: cut costs or raise AOV.

## Budget allocation by phase

| Phase | % of budget | Time | Purpose | Main KPI |
|---|---|---|---|---|
| **Seed** | 15% | Week 1 | Create curiosity, build awareness | Reach, video views, saves |
| **Soft launch** | 20% | Week 2 | Test creatives, collect first leads | CPMess, leads, A/B tests |
| **Scale** | 40% | Weeks 3-4 | Expand winning creatives, close orders | ROAS, orders, revenue |
| **Sustain** | 25% | Week 5+ | Retarget, nurture, repurchase | CPA, LTV, retention |

Hypothetical example with a $4,000/month budget: seed $600 (week 1, ~$86/day) - soft launch $800 (week 2, ~$114/day) - scale $1,600 (weeks 3-4, ~$114/day) - sustain $1,000 (week 5+, depending on remaining days).

## Budget allocation by channel

Recommendations by industry (estimate, unverified: ask for the client's real numbers): Meta: beauty / spa 50-60%, food 40-50%, education 45-55%, e-commerce 35-45%, real estate 50-60% - TikTok: 25-35%, 30-40%, 20-30%, 35-45%, 10-20% - Google: 10-15%, 5-10%, 20-30%, 15-20%, 25-35% - messaging-app official account: 5-10%, 5-10%, 5-10%, 0-5%, 5-10%.

Principles: (1) a proven channel gets 60-70% of the budget, do not spread evenly; (2) a new / test channel gets 15-20%, enough for data but not enough to lose a lot; (3) retargeting gets 10-15%, aimed at people who already engaged, usually the highest ROAS; (4) consider cutting a channel when ROAS stays below break-even (contribution margin before ads) for 14 days after enough data. **Recommend cutting a channel** only through the recommendation block (rule 7); the user/client acts; do not use fixed cutoffs like "ROAS under 1.5 / 2". Monthly allocation table: channel/type (Meta reach, Meta conversion, Meta retargeting, TikTok reach, TikTok conversion, Google search, messaging account) x % x amount x target KPI x measured KPI; total 100%.

## When results show up (ROI timeline)

| Phase | Time | Expectation | Metrics to watch |
|---|---|---|---|
| Testing | Weeks 1-2 | No orders yet, testing creatives and audiences | CPM, CTR, CPMess |
| First results | Weeks 3-4 | First orders, ROAS still low | Messages, leads, first orders |
| Optimization | Month 2 | ROAS improves, starts to stabilize | ROAS, CPA |
| Scaling | Month 3+ | Stable ROAS, controlled budget increases | Sustained ROAS, growing revenue |
| Maturity | Month 6+ | The system runs itself, enough data to forecast | LTV, retention, % organic |

Rules of thumb: the first two weeks "lose money" as the cost of learning, so do not panic (do not judge before spending 3x the target CPA) - base-case ROAS arrives in month 2; month 1 is a test month, do not evaluate ROAS - raise budgets +20-30% at a time, at least 72 hours apart - ROAS dropping about 30% when scaling is normal (a wider audience converts less) - retargeting usually runs 2-3x cold audiences and is always the best ROAS channel (these figures are estimates, unverified).

## Total marketing budget: more than the ad budget

The number computed backward above is the **ad budget**; the total marketing budget includes more. Three ways to set it: percent of revenue (simple, but ignores the growth stage) - back-calculation from the goal (above: grounded, needs historical CAC / conversion rates) - tracking competitors (industry benchmarks, `writing-competitor-report`; ignores your own conditions). Recommendation: use back-calculation as the main method and the other two as cross-checks; if the three differ by more than 50%, re-examine the assumptions.

Total budget structure (small-business reference; estimate, unverified; this split differs from the by-industry table above, so do not add the two tables together): Meta 50-60% - TikTok 15-20% - Google/SEO 10-15% - content production 10-15% - creators / influencers / seeding 5-10% - email / CRM / tools 2-5%.

## KPIs by reader level

| Level | Frequency | KPIs viewed | Their question |
|---|---|---|---|
| **Owner / Founder** | Monthly / Quarterly | Revenue, CAC, LTV, LTV:CAC, payback, total ROAS | "Is the money I put in profitable, and when does it pay back?" |
| **Head of marketing** | Weekly / Monthly | CPL, cost per order, rate at each funnel step, organic growth | "Which step is clogged, what do we fix this week?" |
| **Executor** | Daily | Reach, CPM, CTR, CPMess, frequency, engagement | "Is any group up or down today?" |

Linking KPIs to goals (OKRs): every key result must attach at least one channel KPI; a key result with no KPI is one nobody is accountable for. Hypothetical example: goal to grow course revenue to $50,000/quarter; KR1 500 leads/month with CPL <= $8; KR2 close rate >= 30%; KR3 AOV to $175 (upsell); from that, Meta KPI CPMess <= $1, CTR >= 2%; content KPI 40 posts/month.

KPI review rhythm: daily, 15 minutes (compare CPL/CPMess with target; if CPA exceeds 3.0x after enough data, RECOMMEND pausing; frequency above 2.5 means prepare new creative; check spend pacing) - weekly (take 7-day numbers; recommend scaling winning groups by +20%, at least 72 hours apart; recommend pausing losers and log the reason; brief new creative if frequency is high) - monthly (update real conversion rates in the worksheet, replace benchmarks with the client's own numbers) - quarterly (recompute everything: did AOV, margin, LTV, CAC change?). Once the client's own numbers exist, stop using industry benchmarks; keep them only for starting out and for sanity checks when something deviates sharply.

## Hand-offs to other skills

Overall plan first, then come back to the KPIs: `writing-marketing-plan` - understanding the customer to estimate conversion rates better: `writing-customer-persona` - knowing what competitors spend: `writing-competitor-report` - analyzing numbers after the campaign: the user exports the data and asks you to analyze it directly (no dedicated skill). A performance-report skill is the right tool for post-campaign reporting.

## Checklist before delivering

- [ ] The right direction chosen (reverse from revenue, or forward from budget)
- [ ] Benchmarks match the industry and channel, and are labeled as references to replace with real numbers
- [ ] All 3 scenarios: bad, base, good
- [ ] Sensitivity: which variable matters most + how to improve it
- [ ] Break-even point and a risk assessment
- [ ] Phase allocation with concrete week/month marks
- [ ] Channel allocation with ratios that fit the industry and goal
- [ ] Realistic ROI: no promise of high ROAS from week 1
- [ ] Total budget consistent across tables (phases + channels + total)
- [ ] Seasonality note if a special period applies
- [ ] Contribution margin before advertising was asked: do not compute Max CPL / Break-even ROAS without it
- [ ] All 4 numbers: Max CPL, Target CPL, Break-even ROAS, Target ROAS
- [ ] Max CPL compared with the industry's CPL range; if lower, warn the user first
- [ ] LTV:CAC and payback period, with a conclusion on whether to scale
- [ ] Table of healthy / warning / stop thresholds per funnel step
- [ ] Total marketing budget includes content, creators and tools, not only ads
- [ ] KPIs presented at the right reader level
- [ ] Every "pause / scale / cut channel" is a recommendation; state clearly that you do not touch the ad account

When done, say that this skill was used.

## Self-check before delivering

- You asked for the contribution margin before advertising; if missing, you did not compute Max CPL or Break-even ROAS.
- All three scenarios (bad, base, good) are present and total budgets match across tables.
- Every benchmark is labeled an unverified estimate and replaced by the client's real numbers when available; no promise of high ROAS from week 1.
- Healthy / warning / stop thresholds exist for each funnel step; "pause" or "scale" is only a recommendation.
- You ran nothing and changed nothing in an ad account, and spent no money.

## Examples

### Good 1
**User says:** "The client wants $20,000 revenue a month; how much should they spend on ads?"
**Right result:** calculate backward from revenue to orders, leads, messages and budget; ask for selling price and contribution margin first. Use reference rates labeled as estimates, three scenarios, plus healthy / warning / stop thresholds. Numbers in the answer are examples.

### Good 2
**User says:** "The client has $3,000; how many orders can they get?"
**Right result:** calculate forward from budget to expected orders, state the assumptions (close rate, price), and note it is a paper forecast.

### Bad 1
**User says:** "Work out how much profit $4,000 of ads will make."
**Wrong:** giving ROAS and a guaranteed profit without asking for cost of goods.
**Why it is wrong:** without the contribution margin there is no break-even; ask for cost and fees first, and never promise results.

## Credits

Adapted from `tinh-kpi-nguoc` (reverse KPI calculation) in minhnv0807/ai-business-skills (MIT license): the reverse/forward funnel math, three scenarios, sensitivity and phase allocation. The unit-economics block, thresholds and recommendation-only rule were rewritten; region-specific benchmarks were removed and all remaining reference rates are marked as unverified estimates.
