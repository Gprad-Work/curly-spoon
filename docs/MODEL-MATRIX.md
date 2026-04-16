# AI Model Assignment Matrix

> The authoritative guide for which Claude model to use at each step of the SDD pipeline.

## Philosophy

Use the **most capable model for high-leverage decisions** and the **most efficient model for mechanical tasks**. Reasoning quality matters most at the spec layer — mistakes cascade. Code generation is well-served by Sonnet. Repetitive scaffolding is Haiku territory.

## Full assignment matrix

### Strategic & architectural work — **Opus**

| Task | Why Opus |
|---|---|
| PRD drafting — goals, personas, requirements | Strategic reasoning, completeness, nuance |
| Risk analysis & mitigation planning | Anticipating failure modes requires depth |
| ERD design — entity relationships, normalization | Data modeling trade-offs are architectural |
| RFC writing — architecture decisions | Evaluating alternatives requires deep expertise |
| Security review of specs | Finding vulnerabilities requires adversarial thinking |
| Post-incident analysis | Root cause reasoning across systems |
| Breaking change planning | High-stakes migration strategy |

### Implementation & structured output — **Sonnet**

| Task | Why Sonnet |
|---|---|
| Tech spec writing — endpoints, schemas | Well-structured output, fast, spec-compliant |
| Code implementation from specs | Excellent code generation, follows patterns well |
| Test writing — unit, integration, e2e | Translates spec test cases to working tests |
| Code review assistance | Pattern matching, bug detection, style checks |
| SQL migration generation | Precise DDL from ERD specs |
| API documentation generation | Structured output from spec definitions |
| Refactoring — rename, extract, inline | Mechanical transformations with care |
| Bug fix implementation | Given a diagnosis, produce the fix |

### Scaffolding & mechanical tasks — **Haiku**

| Task | Why Haiku |
|---|---|
| Boilerplate scaffolding (CRUD, config) | Repetitive, pattern-based, speed matters |
| Formatting & linting fixes | Mechanical, no reasoning needed |
| Commit message generation | Simple structured text from diffs |
| ENV / config file generation | Template filling, no creativity needed |
| README & changelog updates | Summarization of known changes |
| Error message polish | Light rewording, no logic |
| Import sorting, type imports | Pure mechanical |

## The 80/15/5 rule

For a healthy SDD project, roughly:

- **~80% of token spend** on **Sonnet** (implementation is the bulk of the work)
- **~15% on Opus** (decisions & reviews compound value)
- **~5% on Haiku** (scaffolding is a small slice)

### Anti-patterns

| Warning sign | What it means |
|---|---|
| Opus spend > 25% | You're using Opus for tasks Sonnet handles well |
| Haiku spend > 10% | You're over-automating trivial work humans should just do |
| Sonnet spend > 90% | You're skipping architectural review — tech debt is building |

## Practical switching rules

**Start with Opus when:**
- The task involves trade-offs without a clear winner
- The output will be used to make other decisions
- Getting it wrong is expensive to undo
- You need to anticipate failure modes

**Start with Sonnet when:**
- The shape of the answer is clear, you just need it produced
- You're translating between representations (spec → code, code → tests)
- You need reliable, structured output at speed

**Start with Haiku when:**
- The transformation is entirely mechanical
- Speed and cost matter more than nuance
- The task is "this pattern, applied N times"

## Escalation pattern

If Sonnet's output on a spec-writing task is consistently confused or incomplete, **escalate to Opus** — the upstream PRD or RFC probably has gaps that Sonnet can't reason through. Use this as a signal to improve the spec chain, not just the model choice.

## Model evolution

As new models release, this matrix should be updated. The general principle holds: match reasoning depth required to model capability. Contributions updating this file based on real-world usage are welcomed.
