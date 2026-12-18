# Ten Quality Gates for Paid Advertising

> Used by `writing-kpi-plan` (the single source of keep / cut / scale thresholds) and `writing-ad-copy`. **You only calculate and propose; every change in an ad account is made by the user or client** (see rule 7 in `operating-rules.md`). All thresholds are heuristic rules of thumb; verify against the client's own account data.
> Adapted from the quality-gates document in minhnv0807/ai-business-skills (MIT, Copyright (c) 2025 Over Powers Agency); rewritten and generalized. Violating a gate = mark it SERIOUS and fix it before anything else.

## Gate 1: decision ladder from target CPA

Every threshold is a multiple of ONE variable: **target CPA** (the maximum cost for one result, computed in `writing-kpi-plan`). That makes the ladder work for any industry and price level.

**Step 0: is there enough data? (check BEFORE judging)**

```
Spend < 3 × target CPA  →  NOT ENOUGH DATA, keep waiting
```

Why 3×: if an ad set has spent 3× the target CPA with 0 conversions, the chance it is actually good drops to about 5%. Cutting at 2× risks killing a good ad set about 13% of the time; waiting to 5× makes the lesson too expensive. Calculation (simplified model): assume the true CPA equals the target CPA and conversions follow a Poisson distribution; the chance of 0 conversions after spending k × CPA is e^-k (k=3 ≈ 5%, k=2 ≈ 13.5%, k=5 ≈ 0.7%). The model ignores conversion delay, so use it to pick thresholds, not as statistical proof.

**Judgment ladder (once there is enough data):**

| Actual CPA / target CPA | Status | Proposal |
|---|---|---|
| ≤ 1.0× | **Winning** | Scale candidate: check all 7 conditions before raising budget |
| 1.0–1.5× | Watch | Hold, optimize creative/audience. Don't scale, don't cut |
| > 1.5× for 7 straight days | Replace | Change creative/audience. Keep the budget, change the variable |
| > 3.0× | **Propose pause** | Propose pausing (proposal block per rule 7; the user/client does it). Record the reason |
| 0 conversions at spend ≥ 3× | **Drop the concept** | Not a one-off creative issue: the angle is wrong. Go back to `writing-customer-persona` |

Example (hypothetical): target cost per message 25 units → not enough data below 75 · winning at ≤ 25 · watch 25–37 · replace creative above 37 for 7 days · propose pause above 75 · drop the concept at 75 spent with no messages.

**Lead-quality layer (invisible to platforms):** CPA in the ads manager counts leads, not REAL leads. If the share of qualified leads is under 40%, the true cost per qualified lead = displayed CPA ÷ 0.4 = **2.5×**. An ad set with CPL 20 and 30% real leads is worse than one with CPL 35 and 90% real leads. Check this weekly.

**Ceiling on the number of ads the budget can evaluate:** each ad needs at least 3 × target CPA to reach a conclusion. In a 7-day test cycle: max ads = (daily budget × 7) / (3 × target CPA). Example: budget 100/day, CPA 25 → 9 ads; 300/25 → 28; 200/50 → 9; 500/100 → 11. In practice use much fewer, because Meta doesn't split budget evenly: **3–5 ads per ad set**. The formula only catches obvious errors (e.g. 15 ads on a budget whose ceiling is 9).

## Gate 2: enough budget for the learning phase

Each ad set needs at least **5 × target CPA per day** for the platform to learn. Example: CPA 30 → at least 150/day/ad set. The most common small-business mistake: too many tiny ad sets (50 each) instead of fewer, funded ones (200 each). Ad-set count guide by monthly ad budget (in the client's currency, scaled to price level): lowest tier → 1–2 ad sets · low-mid → 2–4 · mid → 4–8 · high → 8–15 · very high → 15+ (needs a dedicated manager).

## Gate 3: protect the learning phase

Don't edit an ad set that is "learning" unless necessary. Learning starts with a new ad set (first 7 days, fewer than 50 results/week) or after an edit (creative, audience, bid, budget increase over 20%). During learning **don't**: swap creatives, swap audiences, raise/cut budget over 20% at once, change the bid strategy, add/remove words in primary text. **Do**: add new creatives (without deleting old ones), add assets to RSAs (Google), monitor and take notes. Learning time: Meta 7 days or 50 optimization results (whichever first) · TikTok 7–14 days or 50 conversions · Google 2–4 weeks after a major change.

## Gate 4: accurate conversion tracking

Don't optimize ads while tracking is broken. Check before launch: Meta Pixel active, event match quality > 6.0? · Conversion API installed, > 7.0? · GA4 linked to Google Ads? · every ad link carries UTM tags? Warning signs: Meta and the shop/web report differ by > 20% · 0 conversions in the first 3 days despite real orders · "Purchase" fires more often than real orders (duplicates) · GA4 sessions from ads far below the ads manager's clicks. (Installing and verifying tracking is technical work for the client or account operator; you only flag it.)

## Gate 5: concept diversity (Andromeda)

Andromeda [reported]: Meta's ad-retrieval system treats surface-only variants as near-duplicates; Meta publishes no similarity threshold, so this gate uses the two-axis rule, not a percentage. **Pass:** the running ad set has ≥ 3 concepts pairwise different on ≥ 2 of 4 axes: angle · persona · proof · format (3 is a heuristic). Violations: 20 videos with the same hook and only the background color changed; 15 product images from the same angle with only the text changed; 10 videos of the same content, merely cut shorter or longer. A passing example: A = pain angle + customer persona + vertical video; B = curiosity angle + founder persona + square image; C = aspiration angle + sourced-figures proof + carousel.

## Gate 6: policy compliance

Special-category ads must be checked before launch: health / clinics / medical aesthetics · dietary supplements · finance / lending · real estate · alcohol · gambling / lotteries. Process: check each platform's policy · prepare paperwork (business license, etc.) · test with a small budget before scaling · promise no results before the ad is approved. Legal: see `marketing-law-checklist.md`.

## Gate 7: TikTok sound on

Don't run TikTok video ads with no audio/music (most users have sound on). Required: fitting background music · voice-over or natural sound · on-screen text with matching audio · captions for talk-heavy videos. Not allowed: completely silent video; text-only with no sound.

## Gate 8: budget-increase pace

Rule (heuristic): raise at most **20–30%** per step, with at least **72 hours** between increases; +20% is safest; never double abruptly. Example: Mon 100/day → Thu 120 (+20% after 72 h) → Sun 144 → next Wed 173. Reason: large budget changes can push an ad set back into learning and cause a temporary dip. Meta publishes no specific % threshold; compare with the account's history.

## Gate 9: enough data before concluding

Minimum data: Facebook/Instagram ads 1,000 impressions AND 50 clicks · TikTok 500 views AND 30 clicks · Google Search 100 clicks AND 7 days · A/B tests need statistically meaningful data (minimum detectable effect, p < 0.05). Minimum time before concluding: Meta 3–5 days · TikTok 3–5 days · Google 7–14 days (delayed data).

## Gate 10: LTV greater than CAC

Only SCALE when LTV:CAC ≥ 3:1. LTV = order value × purchases in 12 months × retention rate. CAC = total marketing cost / new customers. Levels: below 1:1 you're losing money, don't scale · 1–2:1 break-even, no profit, check churn · 2–3:1 fine, scale moderately · above 3:1 good, scale hard · above 5:1 excellent. Hypothetical example (spa): order value 500, 6 visits a year, 40% retention → LTV = 500 × 6 × 40% = 1,200; target CAC under 400 (3:1).

## Quick checklist

- [ ] Gate 1: passed step 0 (enough data)? Any ad set with CPA > 3.0× → propose pause (user/client does it)
- [ ] Gate 2: each ad set ≥ 5 × target CPA per day?
- [ ] Gate 3: any ad set in learning → don't touch
- [ ] Gate 4: pixel/CAPI firing accurately, no duplicates?
- [ ] Gate 5: running ad set has ≥ 3 concepts differing on ≥ 2 axes?
- [ ] Gate 6: risky category → policy checked?
- [ ] Gate 7: TikTok video has sound?
- [ ] Gate 8: each budget increase ≤ 20–30%, ≥ 72 h after the last?
- [ ] Gate 9: enough data to conclude (at least 1,000 impressions)?
- [ ] Gate 10: LTV:CAC ≥ 3:1 before scaling?
