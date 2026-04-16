# Handoff Protocol

> The explicit contract between **you** and **Claude** at every phase transition.

SDD only works if the baton passes cleanly. A phase ends with a signed-off artifact. The next phase begins by **loading that artifact as context** before any new work happens. This document defines exactly what passes between you and Claude at each boundary.

## The three roles

Every phase involves three actors:

| Role | Who | Responsibility |
|---|---|---|
| **Driver** | You (human) | Provides inputs, makes final decisions, holds gates |
| **Author** | Claude | Produces the deliverable under instruction |
| **Reviewer** | You + teammates (+ optionally Claude Opus) | Challenges, approves, or blocks |

The driver never lets Claude auto-promote between phases. Each handoff is a deliberate act.

## The universal handoff structure

Every phase transition follows the same pattern:

```
┌─────────────────────────────────────────────────────────┐
│  PHASE N                                                │
│                                                          │
│  [You]     →  Provide inputs + prompt                    │
│  [Claude]  →  Produce deliverable                        │
│  [You]     →  Review, request revisions (max 2 rounds)   │
│  [You]     →  Sign off at the GATE                       │
│                                                          │
│  ━━━━━━━━━━━ HANDOFF ━━━━━━━━━━━                         │
│                                                          │
│  [You]     →  Load approved artifact as context          │
│  [You]     →  Start Phase N+1 with explicit prompt       │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

The handoff is not a meeting. It's an **artifact transfer**. The approved PRD becomes the sole input to Phase 2. The approved ERD + RFCs become the input to Phase 3. And so on.

---

## Phase 0 → Phase 1 (Discovery → PRD)

### What you bring into Phase 0
- Raw notes from stakeholder conversations
- Links to competitor products
- Any existing research, analytics, support tickets
- A one-line problem statement (even if rough)

### What Claude (Opus) produces in Phase 0
- **Pain point inventory** — structured list with evidence
- **Persona sketches** — 3–5 personas with names, roles, goals, pain
- **Competitive matrix** — what exists, what's missing
- **Success metric drafts** — 5–10 candidate KPIs
- **Compliance map** — GDPR, SOC2, HIPAA, industry-specific

### Prompt template for Phase 0

```
You are helping with Phase 0 (Discovery) for [project name].

Context:
[paste raw notes, transcripts, links]

Produce:
1. Pain point inventory (P1–Pn, each with 1-line evidence)
2. 3 user personas (name, role, pain, goal)
3. Competitive analysis (3–5 competitors, 1 line each)
4. 6 candidate success metrics with measurement method
5. Compliance/regulatory constraints

Be concrete. No vague language. Flag anything you're guessing.
```

### 🚪 GATE: Before moving to Phase 1

- [ ] Stakeholders have read and approved the problem statement
- [ ] Personas have names and specific pain points (not demographics)
- [ ] Competitive analysis confirms there's a real gap
- [ ] At least one KPI is chosen as the primary success metric
- [ ] All compliance constraints are identified

### 🤝 What passes to Phase 1

A single **Discovery Document** (markdown file) containing:
- Problem statement (approved, 1–2 paragraphs)
- Personas (final, approved)
- Primary success metric
- Compliance constraints

**You** copy this document into the Phase 1 prompt as context. Claude does not auto-remember between phases.

---

## Phase 1 → Phase 2 (PRD → ERD + RFC)

### What you bring into Phase 1
- **Approved Discovery Document** from Phase 0
- Any additional stakeholder inputs gathered since

### What Claude (Opus) produces in Phase 1
- Full PRD following the template in `/templates/prd/TEMPLATE.md`
- Every functional requirement has a `PRD-[DOMAIN]-[NNN]` ID
- All non-functional requirements have numeric targets
- Risk table with likelihood, impact, mitigation

### Prompt template for Phase 1

```
You are writing the PRD for [project name] in Phase 1 of SDD.

Approved Discovery Document:
[paste full contents]

Produce a complete PRD following this template:
[paste /templates/prd/TEMPLATE.md]

Rules:
- Every functional requirement MUST have an ID (PRD-DOMAIN-NNN)
- Every requirement must be testable and specific
- Include 3 anti-goals (things we refuse to do)
- Non-functional requirements need numeric targets
- Do not specify HOW — only WHAT and WHY
```

### Review rounds

- **Round 1:** You read draft, mark up with comments and asks. Return to Claude with: *"Here are my comments: [paste]. Revise the PRD accordingly. Flag anything ambiguous."*
- **Round 2:** Final polish. If Round 2 isn't sufficient, go back to Phase 0 — the discovery was incomplete.

### 🚪 GATE: Before moving to Phase 2

- [ ] Every functional requirement has an ID
- [ ] PRD reviewed and approved by product lead
- [ ] PRD reviewed and approved by engineering lead
- [ ] Non-functional requirements have numbers, not adjectives
- [ ] Anti-goals are recorded
- [ ] PRD is versioned `1.0` and frozen

### 🤝 What passes to Phase 2

Two artifacts:
1. **Approved PRD** (markdown)
2. **Requirement ID map** — a flat list of every ID for cross-referencing

Both become context for Phase 2. The PRD is never modified from here. If requirements change, a new PRD version is issued and all downstream docs revisit their traces.

---

## Phase 2 → Phase 3 (ERD + RFC → Tech Specs)

### What you bring into Phase 2
- Approved PRD (v1.0)
- Any existing architecture constraints (existing services, DBs, clouds)
- Team capabilities (what languages/frameworks the team knows)

### What Claude produces in Phase 2

**ERD (Opus):**
- Complete data model per `/templates/erd/TEMPLATE.md`
- Every entity traces to PRD requirement IDs
- Indexes, constraints, cascade rules documented

**RFCs (Opus):**
- One RFC per major architectural decision (typically 6–10 RFCs)
- Each follows `/templates/rfc/TEMPLATE.md`
- Alternatives are steelmanned, not strawmanned

**Generated assets (Sonnet):**
- Migration scripts from ERD
- Mermaid diagrams for review
- DBML export

### Prompt template for Phase 2 — ERD

```
You are designing the ERD for [project] in Phase 2 of SDD.

Approved PRD:
[paste full PRD]

Produce a complete ERD following:
[paste /templates/erd/TEMPLATE.md]

Rules:
- Every table traces to at least one PRD-XXX-NNN
- Use UUID v7 for all primary keys
- Include created_at, updated_at, deleted_at on every table
- Document every index with a rationale
- Explicit cardinality and cascade rules on every relationship
- Flag any entity you're uncertain about
```

### Prompt template for Phase 2 — RFCs

```
You are writing RFC-NNN for [project] in Phase 2 of SDD.

Approved PRD:
[paste full PRD]

Approved ERD:
[paste ERD]

Existing RFCs (for consistency):
[paste any prior RFCs]

Write RFC-[NNN]: [Title] following:
[paste /templates/rfc/TEMPLATE.md]

Rules:
- Steelman at least 2 alternatives — argue each honestly
- Make a clear decision ("We will...")
- Include migration and rollback plans
- Address security and performance implications explicitly
- Trace to specific PRD-XXX-NNN IDs
```

### Review rounds

For each RFC:
- **Round 1:** Technical review by 2+ engineers
- **Round 2:** Final polish, approval signatures

If engineers disagree with the decision, the RFC is the place to surface it — argue in the comments, have Claude revise, or bring senior architect in.

### 🚪 GATE: Before moving to Phase 3

- [ ] ERD approved by database lead
- [ ] Every RFC has 2+ approval signatures
- [ ] Migration scripts generated and reviewed
- [ ] No open dissents on any decision

### 🤝 What passes to Phase 3

A **spec bundle** of context:
1. Approved PRD (unchanged)
2. Approved ERD
3. All approved RFCs (as separate files)
4. Migration scripts

When writing each spec, you'll provide the PRD + ERD + relevant RFCs in the prompt. Not every spec needs every RFC — match the relevant ones.

---

## Phase 3 → Phase 4 (Tech Specs → Implementation)

### What you bring into Phase 3
- Approved PRD, ERD, and all RFCs
- A list of endpoints/features to spec (derived from PRD requirements)

### What Claude produces in Phase 3

**Tech Specs (Sonnet):**
- One spec per endpoint or feature per `/templates/spec/TEMPLATE.md`
- TypeScript interfaces, Zod schemas, validation rules
- Error tables, test cases, security checklist

**Security review (Opus):**
- After each spec, have Opus review for:
  - Missing validation rules
  - Uncovered error cases
  - IDOR / auth bypass risks
  - Information leakage in errors

### Prompt template for Phase 3 — Spec writing (Sonnet)

```
You are writing SPEC-[DOMAIN]-[NNN] for [project] in Phase 3 of SDD.

Approved PRD (relevant sections):
[paste requirements this spec implements]

Approved ERD (relevant tables):
[paste relevant tables]

Approved RFCs (relevant decisions):
[paste relevant RFCs — especially auth, API design, error handling]

Write SPEC-[DOMAIN]-[NNN]: [Title] following:
[paste /templates/spec/TEMPLATE.md]

Rules:
- Traces to PRD-XXX-NNN and RFC-NNN
- TypeScript interfaces for all DTOs
- Zod schema for validation
- Complete error table (code, status, condition)
- At least 5 test cases including 1 security test
- Explicit IDOR behavior (404 vs 403)
```

### Prompt template for Phase 3 — Spec review (Opus)

```
You are doing a security and completeness review of SPEC-[DOMAIN]-[NNN] in Phase 3 of SDD.

The spec:
[paste full spec]

Related RFCs:
[paste relevant RFCs]

Review for:
1. Missing validation rules
2. Uncovered error cases
3. Auth bypass / IDOR risks
4. Information leakage in error messages
5. Race conditions or concurrency bugs
6. Rate limit gaps
7. Audit log completeness

For each issue, cite the section, describe the risk, and propose the fix.
```

### 🚪 GATE: Before moving to Phase 4

- [ ] Every endpoint / feature has a spec
- [ ] Every spec has passed Opus security review
- [ ] Every spec has engineering + security reviewer sign-off
- [ ] Test plan (derived from spec test cases) is approved
- [ ] Implementation branches are named `feature/SPEC-XXX-NNN-*`

### 🤝 What passes to Phase 4

The **implementation pack** — one per spec:
- The approved spec itself
- The specific ERD tables it touches
- The specific RFCs it inherits

Each implementation prompt loads only the relevant specs + ERD tables + RFCs — not the entire repo. This keeps context focused and avoids model confusion.

---

## Phase 4 → Phase 5 (Implementation → QA + Launch)

### What you bring into Phase 4
- All approved specs
- Scaffolded project (you may have run Phase 0 of implementation with Haiku to generate boilerplate)

### What Claude produces in Phase 4

**Per spec (Sonnet):**
- Implementation code matching the spec
- Tests matching the spec's test cases
- Updated route registrations, exports
- Commit with reference: `feat(domain): description [SPEC-XXX-NNN]`

**Ongoing (Sonnet):**
- PR reviews — paste the diff + the spec, ask Claude to verify match
- Bug fixes — cite the spec ID, describe the bug, fix + test

**Scaffolding (Haiku):**
- Config files, env vars
- Prisma schema generation from ERD
- Linting + formatting fixes

### Prompt template for Phase 4 — Implementation

```
You are implementing SPEC-[DOMAIN]-[NNN] in Phase 4 of SDD.

The spec:
[paste full spec]

Relevant ERD tables:
[paste tables from spec's DB operations]

Existing code conventions (paste example from repo):
[paste a similar, already-implemented endpoint]

Produce:
1. Route file (Express/Fastify)
2. Controller
3. Service (business logic)
4. Validator (Zod schema from spec)
5. Tests (Vitest/Jest matching the spec's test cases)

Rules:
- Match the spec exactly — do not "improve" on it
- If the spec is ambiguous, STOP and ask, do not decide
- Use parameterized queries (Prisma)
- Include the spec ID in the commit message
- No TODOs in the output
```

### Prompt template for Phase 4 — PR review

```
Review this PR against SPEC-[DOMAIN]-[NNN].

Spec:
[paste spec]

Diff:
[paste git diff]

Verify:
1. All validation rules from spec are implemented
2. All error cases return correct status + code
3. Database operations match spec exactly
4. All test cases from spec exist as tests
5. Security checklist items are addressed
6. No scope creep — only what's in the spec

List mismatches. Do not approve if any exist.
```

### 🚪 GATE: Before moving to Phase 5

- [ ] Every P0 spec is implemented
- [ ] Test coverage ≥ 80% across the codebase
- [ ] CI is green on `main`
- [ ] No open TODO comments referencing unimplemented spec sections
- [ ] Every commit on main references a SPEC ID

### 🤝 What passes to Phase 5

The **launch candidate**:
- Green main branch
- All specs checked off in an implementation tracker
- Staging deployment working end-to-end
- A fresh test run report

---

## Phase 5 → Live (QA + Launch → Operations)

### What you bring into Phase 5
- Launch candidate
- Infrastructure access for staging + prod

### What Claude produces in Phase 5

**Regression + QA (Sonnet):**
- End-to-end test scripts
- Load test scenarios (k6 / Artillery)
- Accessibility audit reports

**Final audit (Opus):**
- Architecture review against approved RFCs — any drift?
- Risk assessment — what could go wrong post-launch?
- Security audit — OWASP Top 10 coverage check

### Prompt template for Phase 5 — Final audit (Opus)

```
You are doing the Phase 5 final audit for [project] before production launch.

Approved PRD: [paste]
Approved ERD: [paste]
Approved RFCs: [paste all]
All specs: [list with status]
Test coverage report: [paste]

Perform:
1. Drift audit — does the implementation match approved RFCs? Flag any deviation.
2. Security audit — OWASP Top 10 coverage for each endpoint.
3. Risk assessment — identify the top 5 post-launch risks and mitigations.
4. Observability audit — is every error path logged/measured?
5. Runbook review — can an on-call engineer recover from each listed failure mode?

Be critical. This is the last check before users see it.
```

### 🚪 GATE: Before production deploy

- [ ] Regression tests pass
- [ ] Load tests meet targets (p95 latency, error rate)
- [ ] OWASP audit complete with no critical findings
- [ ] Accessibility audit (WCAG 2.1 AA) passes
- [ ] Opus final architecture review complete
- [ ] Runbooks written for top failure modes
- [ ] Monitoring + alerting active in staging
- [ ] Rollback procedure tested

### 🤝 What passes to Operations

The **operational baseline**:
- Deployed service
- Monitoring dashboards
- On-call runbooks
- Spec repository (read-only, as historical record)
- Issue tracker for post-launch bugs and feature requests (each new change starts a new mini-SDD cycle)

---

## Rules of the handoff

1. **No auto-promotion.** Claude never decides that a phase is done. The human driver holds the gate.
2. **No context leaks.** Each prompt loads only what's needed. Don't dump the entire repo every time.
3. **Artifacts are immutable after sign-off.** If you need to change an approved artifact, issue a new version and propagate downstream.
4. **Every prompt names the phase.** Starting a prompt with "You are helping with Phase N of SDD" frames Claude's behavior correctly.
5. **Sonnet for production, Opus for decisions, Haiku for scaffolding.** Match the model to the task; see [MODEL-MATRIX.md](./MODEL-MATRIX.md).
6. **Review rounds are capped at 2.** If a deliverable needs round 3, something earlier is broken. Regress, don't iterate.
7. **Opus reviews Sonnet's work at critical points** — security review of specs (Phase 3), final audit (Phase 5). Sonnet is excellent but benefits from a deeper check before big gates.

## One-page summary

| From | To | You provide | Claude produces | Gate |
|---|---|---|---|---|
| — | P0 | Raw notes, interviews | Discovery document | Stakeholder sign-off |
| P0 | P1 | Discovery document | PRD v1.0 | Product + eng lead approval |
| P1 | P2 | Approved PRD | ERD + RFCs | DB lead + 2+ RFC reviewers |
| P2 | P3 | PRD + ERD + RFCs | Tech specs | Eng + security reviewer per spec |
| P3 | P4 | Approved specs | Implementation + tests | 80% coverage, CI green |
| P4 | P5 | Launch candidate | Regression + audit | OWASP, WCAG, Opus audit pass |
| P5 | Live | Audited system | Deployment + runbooks | Monitoring active |

The handoff is the methodology. The templates are tools. The models are instruments. Without clean handoffs, SDD is just paperwork.
