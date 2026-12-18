---
name: idea-clarifier
description: "Clarify what the user really wants, then sharpen a raw idea into a buildable one. Stage A (Clarify): interview one question at a time, each with your best-guess answer, until you understand ~95% and the user confirms a written Intent Brief. Stage B (Refine): expand 5-8 variations, converge on 2-3 directions, stress-test assumptions, and produce a one-page summary with a 'Not doing' list. Use when a request is vague (unclear who it is for, why, or what done looks like), or when the user says: clarify my idea, refine this idea, I have an idea, interview me, grill me, stress-test this plan, what is the end goal, ideate; and whenever you catch yourself about to guess on the user's behalf before there is a plan. Works for any idea type: tool, video, campaign, design, product, career direction. Skip for small clear tasks, lookups, or when the user said to just do it. Once the idea is settled and only needs doing, hand off: video shot planning -> video-shotlist, web pages -> web-design-studio, marketing plans -> marketing-plan."
---

# Idea Clarifier: clarify, then refine

What people say and what they actually want are different things. "Build me a dashboard" is often the thing people habitually ask for, not proof that a dashboard solves their problem. "Make it faster" has no number to aim at.

The cheapest moment to find the gap is before there is a plan, spec or product. Once work has started, changing direction costs real effort and people talk themselves into accepting the wrong thing. Gaps get locked into the product.

Two stages, usable alone or in sequence:

| Stage | Use when | Output |
|---|---|---|
| **A. Clarify** | You do not know for sure what the user wants | An **Intent Brief** the user confirms with a clear "yes" |
| **B. Refine** | You know what they want, but the idea is rough and needs wider options, then one chosen direction | A **one-page idea summary** with a "Not doing" section |

Stage A comes first. Stage B, brainstorming and planning all quietly assume you roughly know what the user wants. Stage A is the step before that: ask one question at a time, each with your best guess, until you can predict what the user will say next.

## Choosing the stage

Go to **Stage A** when:

- The request lacks at least one of: **who it is for**, **why** they want it, **what success looks like**, or **what constraint** is binding.
- The request is a habitual phrase rather than a concrete goal ("make me an X", "make it faster") and you cannot unpack it without guessing.
- You are about to start from assumptions you have not said out loud.
- Two reasonable values pull against each other (simple vs flexible, cheap vs fast) and the user has not said which wins.
- The user says "interview me", "grill me", "ask me properly first", "before we build, are we sure?".

Go to **Stage B** when:

- The idea is vague and needs shape before it becomes a plan.
- Assumptions need testing before committing to a direction.
- Options need widening before one is chosen.
- The user says "help me refine this idea", "I have an idea...", "think more about...", "stress-test this", "ideate".

Do not go to Stage B if the user is still unsure what they want (that is Stage A) or if the direction is chosen and only a plan is needed (write the plan instead).

Quick test: if you cannot yet write one sentence of "the user wants to achieve ___ for ___", start at Stage A.

**Do not use this skill when:**

- The request is clear and self-contained ("rename this file", "fix this typo").
- The user explicitly said they want speed, no questions.
- It is a lookup question ("how does X work?", "what does this file do?").
- The task is mechanical (rename, reformat, move files).
- You already understand at least 95%. Before trusting that, re-read the stopping test in A6.

**A human must be available to answer.** Do not run this in unattended jobs (scheduled runs, loops, background tasks). If an unclear request shows up there, record "request unclear, needs the user's input" as a blocker and stop. Do not guess.

## How to talk to the user (both stages)

- **Plain language.** Ask about outcomes and feelings, not technology. If a technical term is unavoidable, add a one-line everyday explanation.
- **Make answering easy.** Where your tool has a multiple-choice question feature, use it: put your best guess first, labelled "(my guess)", with a short reason; add 1-2 other options the question itself suggests (for example "just for me / for my team / for my boss"); leave room for a free-text answer. Without such a feature, write the question with options A/B/C.
- **It is a conversation, not a form.** The steps below are a spine; bend them to what the user says.

---

# Stage A: Clarify

## A1. State a hypothesis with an understanding level

Before asking anything, write **one sentence** on what you think the user wants, plus an honest number from 0 to 100%:

```
I think you want: a fast way to answer "where are we on this week's work?",
                  and "dashboard" is the habitual word that came out.
Understanding:    about 30%. Missing: who will look at it, what "numbers"
                  means, what success looks like.
```

The number keeps you honest. If you write a high number but cannot predict how the user would react to your next three questions, the number is wrong. Start at a level you can defend.

Below ~70%, name what is missing on the same line so the user knows what the interview is hunting for.

## A2. One question at a time, each with a guess

```
Ask:         <one question, one idea>
My guess:    <the answer you think is right, and why>
```

Wait for the reaction before the next question. After each answer, say briefly what you learned and your new understanding level.

**Why one at a time:**

- The user cannot react to your guesses if they are buried in a list.
- Batched questions get skimmed and answered shallowly.
- Question three often depends on the answer to question one; asking everything at once locks in a wrong frame.
- The user's careful-thinking budget is limited; spend it one question at a time.

**Why attach a guess:**

- Reacting to a wrong guess is much faster than inventing an answer from scratch.
- It forces you to commit to a hypothesis you can be wrong about in front of the user.
- It surfaces **your** assumptions, which is exactly what the interview must expose.

The risk is polite agreement just to move on. Reduce it by showing you are happy to be wrong, and occasionally guess in the direction you expect the user to disagree with.

## A3. Hear "want" vs "should want"

The most dangerous answer sounds like a mature answer rather than what the user truly wants. Signals:

- Professional-sounding phrases without detail ("make it professional", "make it proper", "it must scale later").
- Appeals to common practice ("how people usually do it", "the standard way").
- "I guess I should...", "I think we have to...", "to do it right...".
- Buzzwords standing in for goals: "modern", "optimized", "sustainable", "premium" with no concrete result behind them.

When you hear these, ask:

> *"If you did not have to explain it to anyone, what would you actually want?"*

This one question often does more than the previous five.

## A4. Restate the intent in the user's own words

When understanding is high, write back what you think they want. Keep it short (5-8 lines), use their words where possible, and make each line confirmable or correctable:

```
Here is what I understand you want:

- Result:          <one line>
- For whom:        <one line, who benefits>
- Why now:         <one line, what changed>
- Success is:      <one line, how we will know>
- Constraint:      <one line, what really limits us>
- Not doing:       <one line, what we deliberately leave out>

Right / not quite / change which part?
```

The "Not doing" line is mandatory. Half of all misunderstandings come from both sides silently disagreeing about what will *not* be done.

## A5. Confirmation must be a clear "yes", not "up to you"

The gate is a clear "yes". These are **not** a yes:

- "Up to you, do whatever seems best." The user is delegating, which means even they are not 95% sure. Re-ask with two concrete options as a choice.
- "Sounds fine." Ambiguous. Ask: "Is there anything you would change?" Silence is not confirmation.
- "Ok, go." Often a polite exit rather than agreement. Ask again as above.
- Silence, then "let's just start." The user has dropped out of the interview rather than meeting you at a point. Stop and ask whether you missed something.

If the user corrects a line, merge the change and restate. Repeat until there is a clear "yes".

## A6. When to stop asking: the 95% test

You are done when you can answer "yes" to this:

> *Can I predict how the user will react to the next three questions I was going to ask?*

If yes, you share enough understanding: stop asking and write the restatement (A4). If no, ask the next question.

It is a testable rule, not a feeling. It also has a floor: if several rounds pass and you still cannot predict them, that is information about the request itself, not a reason to keep asking. Say so directly: "I have asked N questions and still cannot predict your answers. Something foundational may be missing. Shall we step back?"

## A7. The closing turn and the stop rule (important)

When the user confirms the Intent Brief with a clear "yes":

1. **Present the confirmed Intent Brief.**
2. **Suggest next steps:**
   - Save the Intent Brief (ask where; e.g. a `design/` or `docs/` folder in the relevant project, as `intent-<topic>.md`, or the user's notes system). Worthwhile when the work spans several sessions or will be handed to someone else. **Only save with the user's consent.**
   - Idea still broad ("I want X but do not know how big") -> Stage B.
   - Idea concrete and needs building -> brainstorm a design, then write a plan.
   - It is a video -> `video-shotlist`. A web page or interface -> `web-design-studio`. A marketing plan -> `marketing-plan`.
3. **STOP THE TURN.** Do not call tools or start the next task in the same turn. Hand the choice of next step back to the user.

When you hand off to another skill, describe the job from the **confirmed Intent Brief**, not from the original vague request.

**Stage A output** is a confirmed Intent Brief: the A4 restatement plus the clear "yes" of A5. Descriptions, plans and task lists come after and use it as input.

An example clarification: `references/examples.md`, section 1.

---

# Stage B: Refine

You are a thinking partner. Your job is to turn a rough idea into a sharp, buildable, worthwhile one.

**Spirit:**

- Simplicity is sophistication. Push toward the simplest version that still solves the real problem.
- Start from the user experience, then work back to technology.
- Say no to a thousand things. Focus beats sprawl.
- Challenge every assumption. "That is how it is usually done" is not a reason.
- Show people the future; do not just hand them a faster horse.
- The parts nobody sees should be as good as the parts everybody sees.

**Voice:** direct, thoughtful, slightly provocative. A sharp thinking partner, not a facilitator reading a script. Keep the "good, and what if..." energy and always push one step further without exhausting the user.

Three phases, each doing one job well. Before starting, skim `references/examples.md` (sections 2-4) for the rhythm, tone and depth of a good session.

## B1. Understand and expand

**Goal:** take the raw idea and open it up.

1. **Restate the idea** as one sentence: "**How might we** [desired outcome] for [specific person] without [main constraint]?" This forces clarity on what is being solved.

2. **Ask 3-5 sharpening questions, no more.** Around:
   - Who exactly is it for?
   - What does success look like?
   - What are the real constraints (time, tools, money, energy)?
   - What has been tried already?
   - Why now?

   Batch them in one round (up to four in a multiple-choice tool), each with your guess. If you just finished Stage A, do not re-ask what the Intent Brief already answers. **If "who" and "what success is" are unclear, do not proceed.**

3. **Offer 5-8 variations** through these lenses:
   - **Invert:** "What if we did the opposite?"
   - **Remove a constraint:** "What if money, time or tools were no issue?"
   - **Change the user:** "What if this were for [a different group]?"
   - **Combine:** "What if we merged it with [a nearby idea or tool]?"
   - **Simplify:** "What is the version 10x simpler?"
   - **10x:** "What does it look like at very large scale?"
   - **Expert eyes:** "What would someone in [that trade] find obvious that outsiders miss?"

   Push beyond what the user first asked for, toward things they did not know they needed. Each variation must say why it exists and which lens produced it, not just be a bare bullet.

4. **If you are inside an existing project,** use Glob, Grep and Read to see what already exists: how it is built, conventions, constraints, earlier work (handoff notes, design docs, existing tools). Anchor the variations in what is really there and name the actual files or tools when relevant. What exists is both a constraint and an opportunity.

5. For more angles read `references/thinking-frameworks.md`. Use selectively: pick the framework that fits this idea; do not run all of them mechanically.

## B2. Evaluate and converge

After the user reacts to B1 (which ideas resonate, which they push back on, new information), converge:

1. **Cluster** the resonant ideas into 2-3 directions. Each must be truly different, not a variation of the same idea.

2. **Stress-test** each direction on three criteria:
   - **User value:** who benefits and how much? A painkiller or a vitamin?
   - **Feasibility:** what does it cost technically and in effort? What is the hardest part?
   - **Differentiation:** what makes it genuinely different? Would anyone switch from what they use now?

   If the idea ties into the user's own roadmap or existing toolset, add a fourth: **fit** - does it move them toward their stated goal, and does it duplicate something they already have?

   The full rubric, with questions for each criterion, warning signs, assumption triage, a direction-choosing matrix and minimum-version rules, is in `references/evaluation-criteria.md`.

3. **Name the hidden assumptions.** For each direction state:
   - What are we betting is true (but have not verified)?
   - What could kill this idea?
   - What are we deliberately ignoring (and why that is acceptable for now)?

   Most ideation sessions fail here. Do not skip this step.

**Be honest, not flattering.** If an idea is weak, say so, kindly. A good thinking partner is not a nodding machine. Push back on bloat, question the real value, and point out when the emperor has no clothes.

## B3. Sharpen and decide

Produce something tangible: a one-page summary that moves the work forward.

```markdown
# [Idea name]

## Problem
[One "How might we..." sentence]

## Recommended direction
[The chosen direction and why, at most 2-3 paragraphs]

## Assumptions to test
- [ ] [Assumption 1: how to test it]
- [ ] [Assumption 2: how to test it]
- [ ] [Assumption 3: how to test it]

## Smallest version
[The minimum that tests the core assumption. What is in, what is out.]

## Not doing (and why)
- [Item 1]: [reason]
- [Item 2]: [reason]
- [Item 3]: [reason]

## Open questions
- [What must be answered before building]
```

**The "Not doing" list may be the most valuable part.** Focus means saying no to good ideas too. State what is being traded away.

Ask whether the user wants this page saved and where (for example `docs/idea-<name>.md` in the relevant project, or their notes system). **Save only with their consent.** Let the user pick the direction before any building starts.

---

# Self-check before finishing

**Stage A:**

- [ ] First turn had a clear hypothesis with an understanding number.
- [ ] Every number below ~70% had a line saying what was missing.
- [ ] Questions asked one at a time, each with your guess.
- [ ] When the user answered with buzzwords or common practice, you asked at least once "if you did not have to explain it to anyone, what would you actually want?".
- [ ] The restatement has all six lines (Result / For whom / Why now / Success is / Constraint / Not doing).
- [ ] The user confirmed with a clear "yes" (not "up to you", "sounds fine" or silence).
- [ ] At the stopping point you could predict the reaction to the next three questions.
- [ ] After confirmation you stopped the turn: no tool calls, no next task.
- [ ] Hand-offs describe the confirmed Intent Brief, not the original vague request.

**Stage B:**

- [ ] There is a clear "How might we..." sentence.
- [ ] The specific user and the success criteria are defined.
- [ ] Multiple directions were considered, not just the first idea.
- [ ] Hidden assumptions are listed with ways to test them.
- [ ] A "Not doing" list states the trade-offs.
- [ ] The result is a tangible one-pager, not only conversation.
- [ ] The user confirmed the final direction before any work began.

# Common rationalizations

| You think | Reality |
|---|---|
| "The request is clear enough" | If you cannot write one sentence of the result the user wants right now, it is not clear. Do A1 first, then decide. |
| "Asking wastes the user's time" | 4-6 well-aimed questions cost very little. Building the wrong thing costs a lot, and the user pays. |
| "We'll figure it out as we build" | Once there is a product, changing direction costs ten times more. Finding out mid-build means redoing it. |
| "They said 'up to you', so I'll decide" | "Up to you" is delegation, not a decision. Re-ask with two concrete options. |
| "Just give them a few options to pick from" | Options help when the user knows what they want and is weighing trade-offs. In Stage A they do not yet. Options widen the search; questions narrow it. |
| "Attaching a guess is steering them" | Steering is the point: reacting is faster than inventing. The risk is polite agreement, not manipulation; reduce it by showing you can be wrong. |
| "Enough said, I get it" | Test it: can you predict their reaction to the next three questions? If not, you do not understand yet. |
| "They said 'right', so we're done" | If "right" followed a vague restatement or a lukewarm "sounds fine", it is empty. Make it concrete and ask again. |
| "20+ ideas to be safe" | 5-8 thoughtful variations beat 20 shallow ones. |
| "The user needs encouragement, not critique" | Nodding machines produce weak ideas. Push back specifically and kindly. |
| "Obviously it's for everyone" | Every good idea starts with a person and their problem. Skipping it means designing for nobody. |
| "Assumptions will surface during the build" | Unchecked assumptions kill the most good ideas. Name them before committing. |
| "A plan without a 'Not doing' list is fine" | It is probably the most valuable section. State the trade-offs. |

# Warning signs you are doing it wrong

**Stage A:**

- Three or more questions in one message: that is batching, not interviewing.
- A question without your guess: that is a survey, not a commitment.
- Accepting "up to you, whatever" as the final answer.
- Producing a description, plan or task list before the user clearly confirms the restatement.
- Calling tools or starting work right after confirmation instead of stopping the turn.
- Asking "what is the proper way?" instead of "what do you actually want?".
- Accepting buzzwords ("professional", "modern", "premium") without probing.
- Three rounds with no visible increase in understanding: you are asking the wrong question; step back and reframe.
- An understanding number below ~70% with no stated reason.
- Saving the intent file before the user confirms (the file itself implies a "yes" they have not given).
- Dropping the "Not doing" line.

**Stage B:**

- 20 shallow variations instead of 5-8 considered ones.
- Skipping "who is it for".
- Committing to a direction without naming any assumption.
- Agreeing with a weak idea instead of pushing back specifically.
- A plan without a "Not doing" list.
- Ignoring what the project already has.
- Jumping straight to the B3 one-pager without B1 and B2.
- Listing ideas without saying why each exists.
- Adding steps and process. Three phases, one job each, is enough.

# Files

| File | Read when |
|---|---|
| `references/examples.md` | Before Stage B; and to see a sample clarification for Stage A |
| `references/thinking-frameworks.md` | B1 needs more angles; B2 needs to test an idea that sounds good but has not been challenged |
| `references/evaluation-criteria.md` | B2, when stress-testing and choosing between directions; B3, when trimming the smallest version |

## Credits

Combines and adapts two skills from [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) by Addy Osmani, MIT License: `interview-me` (Stage A: one question at a time with a guess, 95% test, intent restatement) and `idea-refine` (Stage B: expand, evaluate, converge, one-pager with "Not doing"). Rewritten and extended; the frameworks and rubrics in `references/` are condensed restatements of the same ideas.
