# Criteria for stress-testing and choosing a direction

Use this rubric in B2 (Evaluate and converge). Not every criterion applies to every idea; weigh which dimension matters most for the context.

Contents: 1. User value · 2. Feasibility · 3. Differentiation · 4. Fit with the user's roadmap (optional) · Assumption triage · Direction matrix · Rules for the smallest version

## 1. User value

The most important dimension. If the value is unclear, nothing else matters.

**Painkiller or vitamin:**
- **Painkiller:** solves an acute, frequent problem. People actively look for a fix and would abandon what they use now. Signs: they tell the story with emotion, have built their own workaround, would pay.
- **Vitamin:** nice to have, a little better. People will not go looking. Signs: polite nods, "that's cool", and then nothing changes.

**Questions to ask:**
- Can you name 3 specific people with this problem right now?
- What do they do today instead? (The real competitor is always the current workaround.)
- Would they leave that to switch? What would make them?
- How often do they hit the problem? (Daily beats monthly.)
- Is this a "pull" problem (people are asking) or a "push" problem (you think they should want it)?

**Warning signs:**
- "Everyone can use it": if you cannot name a specific user, the value is unclear.
- "Like X but better": marginal improvements rarely make people switch.
- A real but rare problem: acute and infrequent is seldom worth building a product around.

## 2. Feasibility

Can it actually be made? Not only technically, but in practice.

**Technical:**
- Does the core technology exist and work reliably?
- What is the hardest technical problem? Is it a known kind of hard or something nobody has done?
- Does it depend on third parties, outside services or data you do not control?
- What is the minimum toolset? ("A lot" is a signal.)

**Resources:**
- Minimum people and effort to reach the smallest version?
- Does it need expertise you lack? (Can the user run it alone, or is a specialist needed on call?)
- Any legal, regulatory or licensing requirements?

**Time to value:**
- How soon can something be in front of a user?
- Is there a version that delivers value in days or weeks rather than months?
- What is the critical path? What must happen first?

**Warning signs:**
- "We just need to solve [a very hard research problem] first."
- Many dependencies that must all work at once.
- A smallest version that still takes months: it is probably not small enough.

## 3. Differentiation

What makes it genuinely different? Not better, *different*.

**Questions:**
- If a user described it to a friend, what would they say? Is that story compelling?
- What is the one thing it does that nothing else does? (If you cannot name it, that is a problem.)
- Is the difference durable? Could a competitor copy it in a week?
- Is the difference something users care about, or only something the makers find interesting?

**Kinds of difference, strongest to weakest:**
1. **New capability:** does what was impossible before.
2. **10x better:** so much better on a key dimension that behaviour changes.
3. **New audience:** brings an existing capability to people who were left out.
4. **New context:** works in situations where current options fail.
5. **Much easier:** same capability, far simpler experience.
6. **Cheaper:** the same thing for less (weakest; easily competed away).

**Warning signs:**
- The difference lives only in the technology, not in the user's experience.
- "We're faster, cheaper, prettier" with no structural reason.
- The distinguishing feature is not the one users care about most.

## 4. Fit with the user's roadmap (optional)

Use only when the idea touches the user's own toolset or career/business path; otherwise skip.

- Does it move them closer to their stated goal?
- Does it connect to tools, processes or assets they already have?
- Does it duplicate something that already exists on their side?

**Warning sign:** a standalone tool that connects to nothing else they have.

## Assumption triage

For each direction, list assumptions in three buckets:

### Must be true (if wrong, it dies)
Example: "Users will share their data with us." If they will not, the whole product fails. Test these before building.

### Should be true (important)
Affect success but do not kill the idea. If wrong, adjust the approach.
Example: "Users prefer self-serve over talking to a person." If wrong, go-to-market changes but the core product works.

### Might be true (nice to have)
About secondary features or optimization. Do not test these before the core is proven.
Example: "Users will want to share results with teammates." That helps growth; it is not the core value.

## Direction matrix

When choosing between directions, place them here:

|                | High feasibility        | Low feasibility |
|----------------|-------------------------|-----------------|
| **High value** | Do this first           | Worth a gamble  |
| **Low value**  | Only if trivially easy  | Do not do it    |

Then use differentiation to break ties between directions in the same cell (and fit with the roadmap if still tied).

## Rules for the smallest version

When scoping the smallest version of the chosen direction:

1. **One job, done properly.** The smallest version must nail exactly one user job, not three jobs done badly.
2. **Riskiest assumption first.** Its main purpose is to test the assumption most likely to be wrong.
3. **Box the time, not the features.** "What can we build and test in [time period]?" beats "which features do we need?".
4. **The "Not doing" list is mandatory.** Name what you are cutting and why. It stops scope creep and forces real prioritization.
5. **If you are not a little embarrassed, you waited too long.** The first version should feel incomplete to its makers. If it does not, you overbuilt.
