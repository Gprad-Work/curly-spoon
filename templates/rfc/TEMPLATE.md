# RFC-[NNN]: [Short, descriptive title]

> **Status:** DRAFT | REVIEW | APPROVED | SUPERSEDED  
> **Author:** [Name]  
> **Date:** [YYYY-MM-DD]  
> **Traces to:** PRD-[XXX]-[NNN], PRD-[XXX]-[NNN]  
> **Supersedes:** [None | RFC-XXX]  
> **Superseded by:** [None | RFC-XXX]

---

## §1 Context & Problem

*Describe the situation that necessitates a decision. What are the constraints? What is at stake? What did we learn from research or prototypes? Be specific enough that a reader joining the team in 6 months understands the context without meetings.*

## §2 Decision

*State the decision clearly and prescriptively. Use "We will..." — no wishy-washy language.*

**We will [specific decision].**

### Implementation outline

- [Concrete step]
- [Concrete step]
- [Concrete step]

### What this means for the codebase

- [File/module that changes]
- [New dependency added]
- [Existing pattern deprecated]

## §3 Alternatives Considered

*Minimum 2 alternatives. Argue each one honestly — steelman them.*

### Alternative A: [Name]

**Pros:**
- [Strong argument for]
- [Strong argument for]

**Cons:**
- [Honest drawback]
- [Honest drawback]

**Why rejected:** [Specific, objective reason]

### Alternative B: [Name]

**Pros:**
- [...]

**Cons:**
- [...]

**Why rejected:** [...]

## §4 Trade-Offs & Consequences

*What do we give up? What becomes harder? What becomes easier? Be honest — there are always trade-offs.*

- **We accept:** [Negative consequence we're choosing to live with]
- **We gain:** [Positive consequence we're choosing to pursue]
- **We defer:** [Decision pushed down the road]

## §5 Migration / Rollback Strategy

*How do we get from current state to the new state? How do we back out if this decision turns out to be wrong?*

### Forward migration
1. [Step]
2. [Step]

### Rollback plan
1. [How we revert]
2. [Data considerations]

## §6 Security Implications

*Every RFC must address security. "Nothing changes" is a valid answer IF you've actually analyzed it.*

- **Attack surface:** [Does this add or remove attack surface?]
- **Authentication/Authorization:** [Any changes to authz model?]
- **Data exposure:** [Any new PII or sensitive data flows?]
- **Compliance:** [GDPR / SOC2 / HIPAA implications]

## §7 Performance Implications

- **Latency:** [Expected impact on p50 / p95 / p99]
- **Throughput:** [Expected impact on requests/sec or data volume]
- **Resource usage:** [CPU / memory / storage / network]
- **Benchmarks:** [Link to benchmark results or plan]

## §8 Approval Signatures

| Role | Name | Date | Comments |
|---|---|---|---|
| RFC Author | | | |
| Engineering Lead | | | |
| Security Lead | | | |
| [Other stakeholder] | | | |

---

## Changelog

- **v1.0** — [YYYY-MM-DD] — Initial approval
- **v1.1** — [YYYY-MM-DD] — [What changed and why]

---

**Once approved, the decision section is immutable.** To change the decision, write a new RFC that supersedes this one.
