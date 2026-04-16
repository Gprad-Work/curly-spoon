# RFC Guide

> How to make architecture decisions that stay made.

## What an RFC is

An RFC (Request for Comments) documents **a single architectural decision** and the reasoning behind it. It's the answer to the question: *"Why did we choose X instead of Y?"* — asked 18 months from now, by someone who wasn't in the original discussion.

## Why RFCs matter

Without RFCs:
- Architectural decisions live in Slack threads that die in 90 days
- New team members can't tell intentional design from accidental drift
- Every old decision gets re-litigated because no one remembers why
- Technical debt accumulates without anyone noticing they're accepting it

With RFCs:
- Every decision is discoverable
- The *reasoning* is preserved, not just the outcome
- You can build on past decisions with confidence
- You can overturn decisions deliberately (via a superseding RFC), not accidentally

## When to write an RFC

Write an RFC when the decision meets any of these:

- **Reversibility is low** — expensive or disruptive to change later
- **Blast radius is wide** — touches multiple services, teams, or data
- **Alternatives exist** — there's a real choice being made, not a one-option path
- **Security or compliance implications** — auth, data handling, encryption
- **Infrastructure or tooling choice** — DB, queue, cloud provider, framework
- **Breaking API change** — versioning strategy, deprecation path
- **Performance trade-off** — denormalization, caching strategy, async vs sync

You don't need an RFC for:
- Which linter rules to use
- Which color the submit button should be
- Variable naming in a single file
- Choosing between two implementations of the same algorithm

## The "argue both sides" rule

An RFC with a predetermined conclusion isn't an RFC — it's a justification.

**The test:** if you can read your Alternatives section and feel genuinely unsure which one is best, you've written it well. If the rejected alternatives look obviously bad, you've strawmanned them.

**Steelman every alternative.** Argue each option as if its proponent wrote it. Then argue the trade-offs honestly. Only then commit to a decision.

## The supersession model

**RFCs are immutable once approved.** If a decision turns out to be wrong, you don't edit the original — you write a new RFC that supersedes it.

```
RFC-003: API Design (APPROVED, 2024-01-15)
  └─ Superseded by RFC-012 (2024-11-03)
```

This preserves the reasoning at the time the decision was made. Future readers can see both:
- Why we thought X was the right answer in January
- Why we later learned we were wrong and moved to Y in November

Both RFCs stay in the repo. Both are valuable.

## Structure of a good RFC

### §1 Context & Problem
The situation that necessitates a decision. What changed? What's broken? What are the constraints? Be specific enough that someone joining the team in 6 months doesn't need a meeting to understand it.

### §2 Decision
State the decision clearly and prescriptively. Use "We will..." — no hedging.

### §3 Alternatives Considered
Minimum 2 alternatives. Each gets pros, cons, and an honest rejection reason. Steelman every option.

### §4 Trade-Offs & Consequences
What do we give up? What becomes harder? Be honest — there are always trade-offs.

### §5 Migration / Rollback Strategy
How do we get from current state to the new state? How do we back out?

### §6 Security Implications
Every RFC addresses security. "Nothing changes" is valid IF you've analyzed it.

### §7 Performance Implications
Latency, throughput, resource usage. Include benchmarks where possible.

### §8 Approval Signatures
Who signed off and when.

## Required sections — why they exist

Skipping §5 (migration) is how "big bang" rollouts happen — and fail.

Skipping §6 (security) is how secure products ship insecure features.

Skipping §7 (performance) is how you find out the decision doesn't scale in production.

The sections are the checklist. Fill all of them.

## The 2-reviewer minimum

Every RFC needs at least **2 reviewers** before approval. Why two:

- One reviewer can be wrong about the same thing as the author
- Two reviewers catch different categories of issues (domain expertise, cross-cutting concerns)
- Two reviewers force the author to articulate clearly, not just handwave

For high-stakes RFCs (auth, payment, security), require 3+ reviewers including a security lead.

## RFC numbering

- **Sequential:** RFC-001, RFC-002, RFC-003, ...
- **Never reuse numbers**, even for superseded RFCs
- **Never renumber** existing RFCs

The number is an identifier, not a ranking. RFC-001 isn't more important than RFC-050.

## Typical RFCs for a new project

A fresh project typically needs these foundational RFCs:

| # | Topic |
|---|---|
| RFC-001 | Authentication & authorization strategy |
| RFC-002 | Database choice & schema conventions |
| RFC-003 | API design (REST / GraphQL / tRPC) |
| RFC-004 | Caching strategy |
| RFC-005 | Deployment & infrastructure |
| RFC-006 | Observability (metrics, logs, traces) |
| RFC-007 | Testing strategy |
| RFC-008 | Security baseline (headers, rate limits, secrets) |

More RFCs appear as needs arise. A healthy project has 20-50 RFCs after a year.

## AI usage pattern

**Opus — for all RFCs.**

This is where reasoning depth matters most. An RFC involves:
- Evaluating trade-offs without clear winners
- Anticipating failure modes and second-order effects
- Understanding distributed systems, consistency models, network partitions
- Weighing long-term maintainability vs short-term speed

Use Opus to argue both sides of each alternative. Have it critique its own decision. Have it identify the RFC's blind spots.

**Sonnet can help with:**
- Writing migration scripts mentioned in §5
- Generating code snippets that illustrate the decision
- Formatting the RFC into the template structure

## Common failure modes

### "The RFC is just a formality"
If you're writing an RFC *after* you've already started building, you're not doing RFCs — you're doing documentation debt. Write the RFC first, get buy-in, then build.

### "We don't have time for an RFC"
You don't have time for the failed migration that results from skipping it. RFCs are time-accelerators, not time-consumers — they surface problems before they become code.

### "The decision is obvious"
If it's obvious, the RFC is quick to write. If it's not obvious, the RFC is essential. Either way, write it.

### "We can figure it out as we go"
This is the tech-debt generator. Start tracking "figured it out as we went" decisions that later required refactoring. The ratio of pain-to-savings is brutal.

### "The RFC template is too long"
The template is a checklist of questions you should answer anyway. Skipping sections doesn't speed you up — it means you haven't answered important questions.

## Checklist before approval

- [ ] Context is specific enough for a newcomer to understand
- [ ] Decision is stated prescriptively ("we will...")
- [ ] Minimum 2 alternatives considered, each steelmanned
- [ ] Trade-offs are stated honestly (not just positives)
- [ ] Migration and rollback plan defined
- [ ] Security implications analyzed
- [ ] Performance implications quantified where possible
- [ ] At least 2 reviewers signed off
- [ ] Traces to PRD requirements listed
- [ ] Supersedes/superseded-by fields filled (or marked as None)
