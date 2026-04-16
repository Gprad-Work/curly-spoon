# Delivery Phases & Milestones

> A canonical 14-week SDD project timeline with gated handoffs between phases.

## Overview

A typical SDD project runs in 6 phases across 14 weeks. Each phase has:

- **A clear output** (a deliverable, not a meeting)
- **An explicit gate** (what must be true before moving on)
- **An assigned model profile** (which Claude model does what)

The gate matters. Skipping a gate to "save time" in phase N creates 3-10x more work in phase N+1 or later.

> **📋 Looking for the handoff details?** This document describes *what* each phase does. For *how the baton passes between you and Claude* — the specific artifacts that transfer, the prompt templates for each phase, and the review rounds — see [**HANDOFF-PROTOCOL.md**](./HANDOFF-PROTOCOL.md). The handoff protocol is what makes SDD actually work in practice.

---

## Phase 0 — Discovery (Week 1)

**Model profile:** Opus

**Inputs:** Stakeholder interviews, market research, regulatory landscape

**Outputs:**
- Problem statement document
- Persona sketches (3–5 personas)
- Success metric drafts
- Competitive analysis

**Activities:**
- Stakeholder interviews & pain point inventory
- Competitive analysis & market positioning
- Define user personas (primary, secondary, edge)
- Draft success metrics & KPI targets
- Identify regulatory / compliance constraints

**Gate:** Stakeholder sign-off on problem statement & personas

---

## Phase 1 — PRD (Week 2)

**Model profile:** Opus

**Inputs:** Approved problem statement & personas

**Outputs:**
- PRD document (approved)
- Requirement IDs assigned
- Success metrics finalized

**Activities:**
- Write full PRD with requirement IDs
- Define scope boundaries (in / out / future)
- Map user journeys for each persona
- List non-functional requirements (perf, a11y, i18n)
- PRD review cycle (2 rounds max)

**Gate:** PRD approved by product + engineering leads

---

## Phase 2 — ERD + RFC (Weeks 3–4)

**Model profile:** Opus (design) + Sonnet (generation)

**Inputs:** Approved PRD

**Outputs:**
- ERD document (approved)
- 6–10 RFCs covering all major architectural decisions
- Migration scripts generated from ERD
- Mermaid/DBML diagrams

**Activities:**
- Design ERD from approved PRD requirements
- Write RFC-001 through RFC-NNN as needed
- Peer review all RFCs (min 2 reviewers)
- Generate migration scripts from ERD (Sonnet)
- Create Mermaid diagrams for visual review (Sonnet)

**Gate:** All RFCs approved. ERD signed off by database lead.

---

## Phase 3 — Tech Specs (Weeks 5–6)

**Model profile:** Sonnet (writing) + Opus (security review)

**Inputs:** Approved PRD, ERD, RFCs

**Outputs:**
- One SPEC document per endpoint / feature
- TypeScript interfaces for all DTOs
- Zod (or equivalent) validation schemas
- Complete test plan

**Activities:**
- Write SPEC for every endpoint / feature
- Define TypeScript interfaces for all DTOs
- Write Zod validation schemas per spec
- Map test cases per spec (happy + failure)
- Opus security review of all specs
- Spec review cycle (2 rounds max)

**Gate:** All SPECs approved. Test plan signed off.

---

## Phase 4 — Implementation (Weeks 7–12)

**Model profile:** Sonnet (main) + Haiku (scaffolding)

**Inputs:** Approved SPECs

**Outputs:**
- Working application with all P0 features implemented
- Test suite with 80%+ coverage
- CI pipeline green on main branch

**Activities (by sprint):**
- **Sprint 1:** Auth + user management (SPEC-AUTH-*)
- **Sprint 2:** Core domain features (SPEC-CORE-*)
- **Sprint 3:** Integrations + payments (SPEC-INT-*)
- **Sprint 4:** Admin, analytics, polish (SPEC-ADMIN-*)

**Continuous:**
- PR reviews (1+ reviewer, spec ID required)
- Test coverage maintained above threshold
- CI green as the definition of done
- Haiku used for scaffolding, config, boilerplate

**Gate:** All P0 SPECs implemented. 80%+ test coverage. CI green.

---

## Phase 5 — QA + Launch (Weeks 13–14)

**Model profile:** Sonnet (regression) + Opus (final audit)

**Inputs:** Feature-complete build

**Outputs:**
- Full regression pass
- Security audit report (OWASP Top 10)
- Performance baseline (load + stress tests)
- Accessibility report (WCAG 2.1 AA)
- Production deployment
- Monitoring dashboards live

**Activities:**
- Full regression test suite pass
- Security audit — OWASP Top 10 checklist
- Performance testing — load + stress
- Accessibility audit — WCAG 2.1 AA
- Opus: Final architecture review & risk assessment
- Staging deploy → smoke tests → production deploy

**Gate:** All audits pass. Production deployed. Monitoring active.

---

## What happens when a gate fails?

You go back. That's the point of gates.

- **Cheap fix:** Address the issue and re-open the gate review
- **Expensive fix:** Scope change — document it, update the PRD, propagate downstream
- **Existential fix:** Project pause. Bad specs caught late are still cheaper than bad code caught in production.

## Scaling the timeline

The 14-week template scales:

- **Small feature:** Collapse to 2–3 weeks; same phases, shorter durations
- **Large initiative:** Expand Phase 4 (implementation) into multiple release cycles; keep gates intact
- **Research spike:** Only Phases 0 and 1, producing a PRD that decides whether to continue

**What does NOT scale:** Skipping gates. The gate is the contract that makes SDD work.
