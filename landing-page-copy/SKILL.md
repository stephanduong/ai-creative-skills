---
name: landing-page-copy
description: "Write the COPY and STRUCTURE of a landing / sales page for a client: one page, one goal, one button; a 7-part frame (hero, problem, solution, proof, form, FAQ, closing) with the text for every block, character limits, a tracking plan and an A/B test plan, then HAND OFF to a web-design skill for design and build. Produces words and structure only: it does NOT build the page or write HTML. Use when the user says: landing page brief, make a sales page, I need a landing page, write the content for the page, what does a landing page need, copy for the landing page, page frame, lead-capture page copy. A live page that is not converting needs a separate audit (outside this skill); designing and building the page belongs to web-design-studio. Do NOT use for designing or building the page (use web-design-studio) or for ad copy that sends traffic to the page (use ad-copy)."
---

# Landing Page Copy and Structure

> One page = one goal = one call-to-action button. No menu, no outbound links, no distraction.

This skill produces the **text and frame** of a landing page, then **hands off to `web-design-studio`** (the skill that designs and builds pages). The "build the HTML yourself" part of the original source was dropped: building and design are handled by `web-design-studio`, using its own process.

## Hard rules (read before starting)

- Write all output in the page's language, with complete, correct diacritics/spelling in languages that use them.
- **Drafting only.** Do not publish the page, do not install tracking code, do not create real forms, do not spend money, do not call paid APIs. Anything outward-facing needs the user's explicit go-ahead.
- Collecting personal data through a form and making claims in sensitive industries (health, finance, cosmetics, education results) are governed by local law and platform policy; flag them for review. This is a prompt to review, not legal advice.
- **Never invent proof:** testimonials must come from real people with their name and consent; numbers must be real and sourced; "only X spots left", countdowns and limited offers are used only when **genuinely true**. When missing, write `[REAL DATA NEEDED]` / `[REAL TESTIMONIAL NEEDED]`. Examples in this skill are hypothetical illustrations.
- This skill **does not replace `web-design-studio`**: it does not pick colors, fonts or visual layout (see the hand-off section).
- Keep it plain with the user; if a term (CTA, hero, tracking...) is unavoidable, add an everyday explanation.

## Step 0 and information gathering

Read the client's profile (`client-profile`) and brand voice (`brand-voice`) if they exist; take pains and customer language from `customer-insight`. Ask at most 4 questions:

1. **What product / service?** Short description + price + target customer.
2. **What is the page's goal?** Collect customer details (form), book an appointment, sell, sign up?
3. **Main traffic source?** Meta ads, TikTok, Google, organic, or a mix?
4. **What assets exist?** Product photos / videos, testimonials, social-proof numbers (real and usable)?

## Core principles (landing page)

| Principle | Explanation |
|---|---|
| One single goal | Each page serves one action: fill the form, book, or buy |
| No navigation menu | Remove the header menu so viewers do not leave |
| No outbound links | Every link scrolls down to the call to action; none leaves the page |
| Mobile first | Most visitors arrive on a phone (estimate, unverified; check the real share in the page's analytics): write and order blocks for the phone first |
| Speed | Aim for a fast load (under about 3 seconds; estimate, unverified): a technical task for the builder |
| Urgency (only if real) | Deadlines and limited spots: use only when real and state where the limit comes from |

Reference length (estimate, unverified): phone 6-8 scroll screens (90-120 second read); desktop 4-5 screens (60-90 seconds).

## Choose the frame by goal (it is not always 7 parts)

| Goal / audience | Order of sections |
|---|---|
| Lead capture, cold audience | Hero -> Problem -> Solution -> Proof -> Form -> FAQ -> Closing |
| Warm audience (retargeting, knows the brand) | Offer -> Real urgency -> Proof -> Form |
| Course / event | Hero -> Intro -> Program content -> Instructor -> Testimonials -> Pricing -> FAQ -> Form |
| Local-service booking | Hero -> Proof -> Process -> Pricing -> Booking form -> FAQ |

The warmer the audience, the shorter the page. Making people who already know the brand re-read the "problem" section is why they leave.

## The 7-part structure and the copy for each block

### Part 1: Hero (the first screen)
Purpose: grab attention and deliver the core value within 5 seconds. Elements: headline (state the main benefit, not generic; 60 characters or fewer) - subheadline (briefly how the benefit is achieved; 120 characters or fewer) - primary call-to-action button (verb + benefit; 25 characters or fewer) - hero image (note the image / video needed; the builder and the image maker execute) - trust signals (customer count, rating, partner logos: 3-5, **real**).
Template: *Headline:* [Desired result], [time / condition]. Hypothetical example: "Brighter, smoother skin in 4 weeks, no invasive treatment" (only if the client has a basis and it meets industry rules). *Subheadline:* [Method / product] helps [audience] [achieve result] without [removing the worry]. *Button:* [Verb] + [benefit]: "Book a consultation".

### Part 2: Problem (stir the pain)
Purpose: name the pain precisely so the viewer thinks "yes, that is me". 3-5 specific pains in the customer's own language (from a language bank if one exists) - the consequence if unsolved (no scare tactics, no exaggeration) - the accompanying feeling (exhaustion, worry, discouragement, loss of confidence). Template: "Are you running into these problems?" + 4 lines (a specific pain with a situation - the consequence - the accompanying feeling - tried other ways without success) + "If you recognize at least one of these, [product / service] is the solution."

### Part 3: Solution (and how it works)
Introduce the solution in 2-3 short sentences - 3-4 steps of how it works (Step 1 -> Step 2 -> Step 3 -> Result) - 3 differentiators (USP) versus competitors or the old way - suggested image / icon for each step. Template: "How does [solution name] work?" + each step (the customer's action -> the result of that step) + "Why it is different" (3 points with a short explanation).

### Part 4: Social proof
Testimonials (3-5; **real name, real photo, concrete result, with consent**) - numbers (total customers, average rating, years of experience: 3-4 **real** figures) - partner logos (if B2B or a big brand is involved; 4-6) - before/after (2-3 pairs with written consent) - video reviews (1-2). Testimonial template: "[Concrete result with a figure]" - [Name], [Job / role], [City]. When real proof is missing, leave `[REAL TESTIMONIAL NEEDED]`; never write one yourself.

### Part 5: Form / primary call to action (the most important part)
Form title restates the benefit (+ **real** urgency) - number of fields: minimum Name + phone (2 fields), at most add Email + 1 optional field (no more than 3 required fields: each extra field cuts conversion) - large, prominent button - assurance ("Your information is kept private", "Free consultation, no obligation": only if true) - data-consent line: state the purpose, link the privacy policy, an opt-in box that is **not pre-ticked** - a "thank you" after submitting. Do not require email if the goal is a phone call / message. Field labels carry an example hint.

### Part 6: FAQ (handle objections)
5-7 common questions that remove purchase barriers: price ("How much does it cost? Any extra charges?") - effectiveness ("How soon will I see results?": no numeric promise without evidence) - safety ("Any side effects?") - process ("How do I sign up?") - competitors ("How is this different from [another way]?") - guarantee ("Is there a warranty / refund?": only if the policy is real) - time ("How long does it take?"). Take the questions from the rejection reasons in `customer-insight`. Suggested format: expand/collapse each question (collapsed by default on phones): a note for the builder.

### Part 7: Closing
A headline summarizing the whole value in one sentence - the same call-to-action button as Part 5 - a reminder of the **real** deadline / limit - direct contact (hotline, a chat app) for people who do not want to fill a form.

## Tracking and A/B test plan (handed to the builder and the user/client; you only state requirements)

**Events to track** (the builder / whoever sets up analytics installs them; you do not): page view - scroll past the Solution section - scroll 25/50/75/100% - click into the first form field - successful form submission (the main conversion; counts only when the submission succeeds, not when the button is clicked) - click on the call-to-action button (record which section) - click on the phone number - click on the chat link. Ad links carry utm parameters and these must be saved with the form data so you know which campaign each lead came from. Where the data goes (a spreadsheet, a notification...) is the builder's and the client's job.

**A/B test plan (one factor at a time; the user/client runs it):** Round 1 (biggest impact): the hero headline (benefit-focused or pain-focused) - the button text ("Book a free consultation" or "Get the offer now", only if the offer is real). Round 2 (form optimization): number of fields (2 or 3) - form position (middle of the page or right after the hero). Round 3 (fine-tuning): a real urgency element (countdown or "X spots left") - button styling. Rules (reference marks, verify against real traffic): collect enough conversions per variant before concluding (for example about 200) - run at least 7 days to balance weekdays - the primary metric is form-submission rate, not bounce rate.

No landing-page conversion-rate benchmark is given: the original source had a range, but with no verifiable source, so it was dropped. Run for about two weeks, then use the page's own number as the baseline.

## Hand-off to web-design-studio

After the user approves the copy and structure, package a **hand-off card** for `web-design-studio` containing: page goal and traffic source - the chosen section order - all the approved copy per block - the list of missing assets (images / video / real testimonials) - hard requirements (one page one button, no menu, no outbound links, at most 3 form fields, a data-consent line, mobile first, copy with complete diacritics where the language uses them) - the list of events to track - a technical checklist for the builder (fast load, no horizontal scroll at 375px, a light hero image, a real test submission, page title + description + 1200x630 share image, and a noindex setting if the page should not appear in search). Colors, fonts, visual layout and the multi-draft design process are decided by `web-design-studio` in its own workflow; brand colors come from the client's brand kit; do not invent colors. **Do not touch `web-design-studio`**; only give the user the hand-off card to take into the design session.

**Suggested milestones inside a campaign:** the landing page is an asset, so do it earliest (T-14 lock the page into the asset list - T-7 draft for the user to approve the direction - T-5 finished version - T-3 add tracking, test the form, test speed - T-1 final check - T-0 page live **before the ads are turned on**; never switch ads on to an untested page). Owners: the user / the builder / the account manager; you only remind of the milestones.

## Hand off to other skills

Understand the customer to write the problem section: `customer-insight` - ad copy that sends traffic to the page: `ad-copy` - brand voice: `brand-voice` - computing the conversion rate and budget needed: `reverse-kpi-calculator` - call to action in email: `email-messaging-sequences` - **designing and building the page: `web-design-studio`**. A UX-copy skill helps with short interface text.

## Output structure

File name: `landing-page-copy-[name]-[yyyy-mm-dd].md`, saved next to the project / client folder; say where it was saved. Structure: file header (date, goal, traffic source) - general information table (product, customer, price, 3 USPs, conversion-rate target) - the 7 parts (or the chosen frame) with finished text for each block - tracking requirements - the 3-round A/B plan - the hand-off card for `web-design-studio`.

## Checklist before delivering

**Content:**
- [ ] The hero headline conveys the benefit in 60 characters
- [ ] Each section has one clear purpose, no repetition
- [ ] Pains use the customer's language, not internal jargon
- [ ] At least 3 **real** testimonials (real name, concrete result) or a clear `[REAL TESTIMONIAL NEEDED]`
- [ ] Every call-to-action button uses verb + benefit, never "Click here" or "Learn more"
- [ ] Urgency only when **real**
- [ ] The FAQ handles all main objections
- [ ] No claims beyond industry rules; no absolute guarantees
**Structure and hand-off:**
- [ ] One page, one goal, one button; no menu, no outbound links
- [ ] A form of at most 3 fields with a data-consent line that is not pre-ticked
- [ ] Tracking requirements + A/B plan for the builder
- [ ] A hand-off card packaged for `web-design-studio` (and the user told to build in the design session)
- [ ] State clearly: you have built and published nothing; the user approves the copy before the hand-off

When done, say that this skill was used.

## Self-check before delivering

- One page, one goal, one button; no menu, no outbound links.
- The hero headline is no longer than 60 characters; buttons use verb + benefit; the form has at most 3 fields with an un-ticked data-consent line.
- Testimonials, figures and urgency are real; missing ones are `[REAL TESTIMONIAL NEEDED]` or `[REAL DATA NEEDED]`; cosmetics are not claimed like drugs.
- There are tracking requirements, an A/B plan and a hand-off card for `web-design-studio`.
- You built and published nothing; the user approves the copy before it is handed off.

## Examples

### Good 1
**User says:** "The client has a spa and needs a booking page; write the copy."
**Right result:** ask the goal, traffic source and assets; choose the booking frame (hero, proof, process, pricing, form, FAQ), produce copy per block with character limits, a tracking and A/B plan, and a hand-off card for `web-design-studio`. Missing testimonials are marked `[REAL TESTIMONIAL NEEDED]`.

### Good 2
**User says:** "A page for a warm audience who already know the brand, launching a new product line."
**Right result:** a short frame (offer, proof, form) that does not make them re-read the problem section; urgency only if real.

### Bad 1
**User says:** "Just make the landing page for me, make it pretty."
**Wrong:** triggering this skill and writing HTML, picking colors and fonts.
**Why it is wrong:** this skill only produces copy and structure; design and build belong to `web-design-studio`.

## Credits

Adapted from `brief-landing-page` in minhnv0807/ai-business-skills (MIT license): the 7-part page structure, principles and A/B rounds. The HTML-building part of the source was dropped in favor of a hand-off to a design skill; conversion benchmarks without a verifiable source were removed.
