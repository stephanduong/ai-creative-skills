---
name: writing-content-calendar
description: "Build a full-month posting calendar for a CLIENT'S brand across Facebook page, TikTok, Instagram, a messaging-app official account, email and blog: lock content pillars and ratios, schedule posts by day and time window, a repurposing matrix, a hook bank, and a score per post. Use when the user says: content calendar, posting schedule, what do we post this month, plan the month's posts, content pillars for a client, distribute content. Do NOT use for ONE AI character or a faceless channel (video ideas and scripts for a character): use writing-creator-plan. This skill only drafts the calendar table; it never posts or schedules on a platform. For per-post briefs or captions use writing-caption."
---

# Writing Content Calendar

This skill drafts the **posting calendar** for a client's brand: what content, on which channel, on which day and time, for what goal. It differs from `writing-creator-plan` (ideas and scripts for ONE AI character or a faceless channel).

## Hard rules (read before starting)

- Write all output in the user's language (or the client's), with correct diacritics/spelling.
- **Drafting only.** Do not publish, do not **schedule on any platform**, do not send email or messaging-app broadcasts, do not spend money, do not call paid APIs. The calendar is a document for the user/client to approve. Anything outward-facing needs the user's explicit go-ahead.
- Posting windows, peak seasons, posting frequencies and the pillar / funnel / source ratios in this skill are all **(estimates, unverified: ask for the client's real data)**; check against the client's own analytics before locking.
- Keep it plain. When a term (TOFU, content pillar, UGC...) is unavoidable, add a one-line everyday explanation.
- Advertising and platform rules differ by country; flag claims that need a legal check. This is a prompt to review, not legal advice.

## Step 0 and information gathering

Look for the client's profile (`writing-client-profile`): if it exists, read it and ask only what is missing. Ask at most 4 questions:

1. **What product / service?** Industry, main USP, price level.
2. **Which channels exist?** TikTok, Facebook, Instagram, messaging-app official account, email, blog; current follower counts.
3. **Goal this month?** Grow followers / more messages / more orders / launch a product / a seasonal campaign?
4. **Content resources?** How many people make content; can they film video; is real user-generated content or genuine testimonials available?

## Content strategy before scheduling

A calendar is only a container; before deciding what goes on which day, there must be a strategy that answers "what does this brand talk about, from what angle".

**Pillar -> Angle -> Topic structure:**

```
Target customer -> Insight (writing-customer-persona) -> Main message
  -> Pillar 1 / 2 / 3
    -> Angle 1.1 / 1.2 / 1.3 (a specific viewpoint inside the pillar)
      -> Topic (a specific post / video)
```

- **Pillar** = a big theme the brand has the authority to talk about; 3-5 pillars per brand, not overlapping.
- **Angle** = a specific approach within each pillar.
- **Topic** = a concrete post generated from an angle (use the content matrix below to generate in bulk).
- Declare 4 things for each pillar: definition (the brand talks about this because...), 3 main angles, suitable formats, dominant funnel stage.

Formula for choosing the content axis: **Content axis = Communication goal x Customer's problem x Brand strength.** Missing any one skews it (strength alone = self-praise; customer problem alone = no differentiation).

**Pillar ratios by this period's goal:**

| Goal this period | Attract pillars | Expertise pillars | Conversion pillars |
|---|---|---|---|
| Awareness | 50% | 30% | 20% |
| Lead generation | 30% | 40% | 30% |
| Closing sales | 20% | 30% | 50% |

**Hook bank** (prepare before each period): write 20 ready hooks in 5 groups (4 each), written for the real brand, no blanks: pain point - curiosity - social proof (**real** figures or testimonials) - education (knowledge few people have) - contrarian. Check the tone against `writing-brand-voice`.

## The 5-stage content system

The calendar is stage 2. Check that the previous stage is done:

| Stage | What to do | Skill |
|---|---|---|
| 1. Foundation (once, review each quarter) | Brand voice, customer understanding, competitor research, content strategy | `writing-brand-voice`, `writing-customer-persona`, `writing-competitor-report` |
| 2. Planning | Detailed day-by-day calendar | this skill |
| 3. Production | Captions, video scripts, emails, ad copy | `writing-caption`, `writing-video-script`, `writing-email-sequence`, `writing-ad-copy` |
| 4. Visual brief | Brief for images / carousels / video for the designer or editor (only brief once the text is APPROVED, with references attached) | The user, or a design skill |
| 5. Measurement | Review winning/losing posts, report, next-period plan from the data (at least monthly) | The user exports the data; the next plan is based on the old data |

## Calendar-building principles

### 1. Funnel allocation

| Stage | Share | Purpose | Content types |
|---|---|---|---|
| Awareness | 40% | Attract new people | Trends, tips, viewpoints, behind the scenes, pain-point hits |
| Consideration | 35% | Build trust, persuade | Case studies, reviews, comparisons, process, FAQs |
| Conversion | 15% | Close sales | Offers, countdowns (real deadlines), retargeting, livestreams |
| Retention | 10% | Keep existing customers | VIP content, referrals, community, calling back past customers |

### 2. Pillar balance (check weekly)

Education 30-35% - Inspiration 20-25% - Entertainment 20-25% - Selling 10-15% - Community 5-10%. If a pillar is more than 10% off the recommendation, adjust next week.

### 3. Content source mix

Made by the founder/expert 25-30% (highest trust) - official brand content 30-35% - user-generated 20-25% (social proof; **must be real customers who consented**) - shared by staff 10-15% (authentic).

## Content matrix: generate ideas in bulk

Cross the **pillars** with **8 formats** to get 24-40 ideas at once.

| # | Format | Description | Hypothetical example |
|---|---|---|---|
| 1 | How-to | Teach a skill step by step | "3 steps to choose the right sunscreen for your skin" |
| 2 | Inspirational | A true story, overcoming difficulty | Use only true stories with consent |
| 3 | Analysis | Explain why, the mechanism | "Why skin still breaks out even when cleansed carefully" |
| 4 | Contrarian | Challenge a common belief | "Washing your face more is NOT how you clear acne" |
| 5 | Observation | A hidden trend, something few notice | "What is happening in industry X that few people know" |
| 6 | X versus Y | Two approaches | "Spa versus at-home device: who should choose what" |
| 7 | Present and future | Forecast, upcoming trends | "5 changes coming to industry X next year" |
| 8 | List | Tips, mistakes, lessons, tools | "7 common mistakes when choosing..." |

How to use: take the client's 3-5 pillars (from the profile) -> table of pillars (rows) x 8 formats (columns) -> write a **specific title** in every cell (never something vague like "Marketing") -> pick the 15 best ideas to fill the weekly calendar. Running the matrix once a month gives 32+ ideas in stock; you never run out of topics.

## Repurposing matrix (1:7 rule)

Every source piece produces at least 7 versions:

| Source piece | Version | Channel | Length | Production time |
|---|---|---|---|---|
| Long video, 3-5 minutes | Original | YouTube | 3-5 min | 2-4 h |
| | Short clip #1 (the hook) | TikTok | 15-30 s | 15 min |
| | Short clip #2 (main tip) | Reels | 15-30 s | 15 min |
| | Short clip #3 (the result) | TikTok | 15-30 s | 15 min |
| | Carousel of 5-7 slides | Facebook, Instagram | 5-7 slides | 30 min |
| | Blog post | Website | 800-1500 words | 1-2 h |
| | Email newsletter | Email list (opted in) | 300-500 words | 30 min |
| | 3 quote cards | Stories, Threads | 1 image each | 15 min |
| | Audio clip | Voice message on a messaging app | 1-2 min | 10 min |

Process: day 1 film/write the source piece and cut 3 clips - day 2 make the carousel and quote cards, write the blog - day 3 draft the email - days 3-7 spread the versions across the calendar. (You draft; the user or client posts.)

## Best posting windows (estimate, unverified: ask for the client's real data)

The windows below are example times in a local-time audience (originally derived for Vietnam, UTC+7); shift them to the client's audience time zone and verify with the client's own analytics.

| Channel | Mon-Fri | Sat | Sun | Notes |
|---|---|---|---|---|
| TikTok | 6:30-8:00, 11:30-13:00, 19:00-21:30 | 9:00-11:00, 19:00-22:00 | 10:00-12:00, 19:00-22:00 | Peak 20:00-21:00 |
| Facebook | 7:00-8:30, 11:00-13:00, 19:00-21:00 | 8:00-10:00, 19:00-21:00 | 9:00-11:00, 19:00-21:00 | Peak 12:00, 20:00 |
| Instagram | 7:00-9:00, 12:00-14:00, 18:00-20:00 | 9:00-11:00, 18:00-20:00 | 10:00-12:00 | Peak 12:00-13:00 |
| Messaging-app official account (e.g. Zalo OA in Vietnam) | 8:00-9:00, 17:00-18:30 | 9:00-10:00 | Do not send | Advice, not an official limit: 2-3 promotional messages/week |
| Email | 8:00-9:30, 14:00-15:00 | Do not send | Do not send | Tuesday and Thursday best |
| YouTube | 17:00-20:00 | 14:00-17:00 | 14:00-17:00 | Long videos, weekends better |
| Blog / SEO | Any | Any | Any | 2-4 posts/week |

**Peak seasons (estimate, unverified):** adapt to the client's market. Typical examples: the main national holiday or new-year season (ad costs rise, add themed pillar content, schedule 2 weeks ahead) - gift-giving days such as Women's Day / Mother's Day (beauty and food spike; run campaigns a week before) - Black Friday (e-commerce, courses) - back-to-school (education) - summer (food, travel, entertainment). Do not hard-code percentage increases in ad prices: check them in the client's own ad account.

## Scoring content before posting (scale of 10)

| Criterion | Weight |
|---|---|
| Hook (do the first 3 seconds hold attention?) | 25% |
| Relevance (matches the customer insight?) | 20% |
| Value (what does the customer get?) | 20% |
| Call to action (clear, easy to act on?) | 15% |
| Visual (image/video quality?) | 10% |
| Brand consistency (right voice, colors?) | 10% |

Thresholds: 8-10 post now - 6-7.9 postable, light edit - 4-5.9 rewrite the hook or call to action - under 4 redo. (Score the draft together with the user; this is a heuristic ranking, not a performance prediction.)

## Weekly calendar template

Columns: Date - Weekday - Channel - Posting time - Format - Funnel stage - Pillar - Topic - Hook / title - Call to action - Content source - Owner - Status (Draft / Approved / Posted by a person).

A sample week needs about 15 posts: for example TikTok 5-7 videos (two or three prime windows), Facebook 4-5 posts (carousel, video, text), email 2, messaging-app account 1-2, Instagram 1-2, blog 1. Fill in concrete rows from the content matrix; never leave `[topic]` blank.

**Weekly balance check:** a "Planned / Actual / On ratio?" table for the funnel (awareness 6 posts, consideration 5, conversion 2, retention 2 out of 15), for the pillars (30-35 / 20-25 / 20-25 / 10-15 / 5-10) and for the content source (25-30 / 30-35 / 20-25 / 10-15).

## Recommended frequency by channel (estimate, unverified)

| Channel | Minimum | Recommended | Optimal | Notes |
|---|---|---|---|---|
| TikTok | 3 videos/week | 5-7 videos/week | 1-2 videos/day | The more you post, the more test data |
| Facebook | 3 posts/week | 4-5 posts/week | 1 post/day | Mix video, carousel, text |
| Instagram | 3 posts/week | 4-5 posts/week | 1 post/day | Prioritize Reels |
| Messaging-app account | 1 message/week | 2-3 messages/week | 3 messages/week | Beyond 3, unfollows rise |
| Email | 1 email/week | 2 emails/week | 2 emails/week | Too many lands in spam |
| YouTube | 1 video/week | 1-2 videos/week | 2 videos/week | Quality over quantity |
| Blog / SEO | 1 post/week | 2-4 posts/week | 1 post/day | SEO takes time |

## Hand off to other skills when needed

| When you need | Use |
|---|---|
| Video scripts for the brand / product in the calendar | `writing-video-script` |
| Captions for posts | `writing-caption` |
| Emails / messaging-app broadcasts in the calendar | `writing-email-sequence` |
| Paid-ad copy | `writing-ad-copy` |
| Insight to choose topics | `writing-customer-persona` |
| The overall plan (the calendar sits inside it) | `writing-marketing-plan` |
| The channel is an AI character / faceless | `writing-creator-plan` |

## Checklist before delivering

- [ ] At least 15 posts/week (or exactly the frequency the user asked for)
- [ ] Funnel ratio 40 / 35 / 15 / 10 (or the reason for changing it is stated)
- [ ] Pillars balanced, none more than 10% off
- [ ] Content source mix includes all types; user-generated content is from real customers
- [ ] Every post has a specific hook/title and one clear call to action
- [ ] Posting times follow the audience's prime windows and are noted as needing verification
- [ ] No two posts on the same channel at the same time
- [ ] Every source piece has at least 3 repurposed versions
- [ ] Messaging-app account at most 3 promotional messages/week; email at most 2/week
- [ ] Owner and status columns present
- [ ] Content score 6 or higher for every post
- [ ] State clearly: nothing has been posted or scheduled; the user approves before it goes to the client or the person posting

When done, say that this skill was used.

## Examples

### Good 1
**User says:** "Make the December posting calendar for the client's Facebook page and TikTok (a cosmetics brand)."
**Right result:** lock pillars and ratios, then a day-and-time calendar, each post with a hook, call to action, owner, plus the repurposing matrix. Missing real client data is flagged as needing verification.

### Good 2
**User says:** "What do we post this month for the coffee roaster? We only have one person."
**Right result:** ask about realistic frequency, then build a calendar that fits: fewer posts but balanced pillars, one source video repurposed into many versions.

### Bad 1
**User says:** "Come up with video ideas for AI character Character A this week."
**Wrong:** triggering this skill and building a monthly calendar.
**Why it is wrong:** an AI faceless character needs ideas and scripts; the right skill is `writing-creator-plan`.

## Credits

Adapted from `lich-noi-dung` (content calendar) in minhnv0807/ai-business-skills (MIT license): the pillar-angle-topic structure, funnel and pillar ratios, content matrix, 1:7 repurposing and scoring. Frequencies, posting windows and ratios are marked as unverified estimates; wording, rules and checklists were rewritten.
