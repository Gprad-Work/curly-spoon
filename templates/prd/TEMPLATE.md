# PRD: [Project Name]

> **Status:** Draft | Review | Approved  
> **Author:** [Name]  
> **Date:** [YYYY-MM-DD]  
> **Version:** 1.0.0  
> **Reviewers:** [Product Lead], [Eng Lead]

---

## 1. Executive Summary

*2–3 paragraphs. What is this product? Who uses it? What's the big idea? Written so a non-technical executive could understand the value in 60 seconds.*

## 2. Problem Statement & User Pain Points

*Describe the problem space before the solution. Specific, quantifiable pain points.*

**P1 — [Pain point title]:** [Description with evidence/data]

**P2 — [Pain point title]:** [Description with evidence/data]

**P3 — [Pain point title]:** [Description with evidence/data]

**P4 — [Pain point title]:** [Description with evidence/data]

## 3. Goals / Non-Goals / Anti-Goals

### Goals
- **G1:** [Specific, measurable goal]
- **G2:** [Specific, measurable goal]
- **G3:** [Specific, measurable goal]

### Non-Goals
- **NG1:** *What we are explicitly NOT building in this release*
- **NG2:** [...]
- **NG3:** [...]

### Anti-Goals
*Things we actively refuse to do — the product would lose integrity if we did these.*
- **AG1:** [...]
- **AG2:** [...]

## 4. User Personas

### Persona 1: [Name — Role]
- **Role:** [Job description, context]
- **Pain:** [Specific painful workflow they deal with today]
- **Goal:** [What they hope this product will do for them]

### Persona 2: [Name — Role]
- **Role:** [...]
- **Pain:** [...]
- **Goal:** [...]

### Persona 3: [Name — Role]
- **Role:** [...]
- **Pain:** [...]
- **Goal:** [...]

## 5. Functional Requirements

*Every requirement gets a unique ID: `PRD-[DOMAIN]-[NUMBER]`. These IDs flow through ERD, RFC, Spec, and commit messages.*

### AUTH Domain
| ID | Requirement | Priority |
|---|---|---|
| PRD-AUTH-001 | [Requirement description] | P0 |
| PRD-AUTH-002 | [Requirement description] | P0 |

### [DOMAIN] Domain
| ID | Requirement | Priority |
|---|---|---|
| PRD-XXX-001 | [...] | P0 |

*Priority legend: P0 = launch blocker, P1 = important, P2 = nice-to-have*

## 6. Non-Functional Requirements

| Category | Requirement | Target |
|---|---|---|
| Performance | Page load (LCP) | < 1.5s |
| Performance | API response (p95) | < 200ms |
| Scalability | Concurrent users | 10,000 |
| Availability | Uptime SLA | 99.9% monthly |
| Accessibility | WCAG compliance | 2.1 AA |
| Security | Data encryption | AES-256 at rest, TLS 1.3 in transit |
| Compliance | Data residency | [Regions] |

## 7. Success Metrics & KPIs

| KPI | Target | Measurement Window | Data Source |
|---|---|---|---|
| [KPI name] | [Numeric target] | [Timeframe] | [How measured] |

## 8. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| [Risk description] | H/M/L | H/M/L | [Specific mitigation] |

## 9. Out-of-Scope / Future Considerations

- [Feature explicitly deferred]
- [Feature explicitly deferred]

## 10. Approval Sign-Off

| Role | Name | Date | Status |
|---|---|---|---|
| Product Lead | | | |
| Engineering Lead | | | |
| Design Lead | | | |
| Security Lead | | | |

---

**Once approved, this document is immutable.** Changes require a new version (1.1.0) with a changelog noting what changed and why.
