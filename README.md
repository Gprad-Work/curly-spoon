# Spec-Driven Development

> A gold-standard methodology and reference implementation for building software where **every line of code traces back to an approved specification**.

<p align="center">
  <img src="https://img.shields.io/badge/methodology-SDD-7c3aed?style=for-the-badge" alt="SDD" />
  <img src="https://img.shields.io/badge/status-stable-10b981?style=for-the-badge" alt="Stable" />
  <img src="https://img.shields.io/badge/license-MIT-3b82f6?style=for-the-badge" alt="MIT" />
  <img src="https://img.shields.io/badge/PRs-welcome-f59e0b?style=for-the-badge" alt="PRs welcome" />
</p>

---

## What is Spec-Driven Development?

**Spec-Driven Development (SDD)** is a methodology where nothing gets built without a written specification. The spec is the single source of truth — not Slack messages, not meetings, not "the dev who knows."

```
PRD  →  ERD  →  RFC  →  Tech Specs  →  Implementation  →  QA / Audit
```

Each deliverable **gates** the next. No ERD without an approved PRD. No code without approved specs. Every decision is traceable.

## Why this repo exists

Most teams claim to "work from specs" but end up reverse-engineering docs from code. SDD flips that: the spec is written *first*, reviewed *first*, and becomes the contract everyone builds against. This repo gives you:

- **📐 The methodology** — principles, workflows, and gates
- **📋 Ready-to-use templates** — PRD, ERD, RFC, and Tech Spec templates you can copy into your repo today
- **🤖 AI-native workflow** — a model assignment matrix (Opus / Sonnet / Haiku) for each SDD task
- **🖥️ An interactive reference** — a live React app that walks through the entire methodology
- **✅ A complete example** — fully worked PRD, ERD, RFC, and Spec for a real project ("Project Drop")

## Quick start

```bash
# Clone
git clone https://github.com/YOUR-USERNAME/spec-driven-dev.git
cd spec-driven-dev

# Run the interactive reference
npm install
npm run dev
# → http://localhost:5173
```

Or just browse the [**templates/**](./templates) directory to copy what you need.

## The 5 core principles

| # | Principle | Why it matters |
|---|---|---|
| 1 | **Write before you build** | Every feature starts as a written spec, reviewed before any code is written |
| 2 | **Traceability** | Every function, endpoint, and migration maps to a spec ID |
| 3 | **Immutable decisions** | Architecture decisions live in RFCs with rationale. Changes = new RFC |
| 4 | **Security by default** | Auth, validation, rate limiting, encryption are in the spec — not bolted on after |
| 5 | **Model-appropriate AI usage** | Right model for each task: Opus for strategy, Sonnet for code, Haiku for boilerplate |

## The deliverable chain

### 1. PRD — Product Requirements Document
**WHAT we build and WHY.** Never HOW. Every requirement gets a unique ID (e.g., `PRD-AUTH-001`) that propagates through every downstream doc.
→ [Template](./templates/prd/TEMPLATE.md) · [Guide](./docs/prd-guide.md)

### 2. ERD — Entity Relationship Design
**How data is modeled.** Every entity traces to a PRD requirement. 3NF minimum, explicit indexes, audit columns, soft deletes.
→ [Template](./templates/erd/TEMPLATE.md) · [Guide](./docs/erd-guide.md)

### 3. RFC — Request for Comments
**Architecture decisions with rationale.** Immutable once approved, superseded (never edited) when decisions change.
→ [Template](./templates/rfc/TEMPLATE.md) · [Guide](./docs/rfc-guide.md)

### 4. Tech Specs
**The implementation blueprint.** Specific enough that a developer can implement without asking questions.
→ [Template](./templates/spec/TEMPLATE.md) · [Guide](./docs/spec-guide.md)

## The Handoff Protocol

SDD only works if the baton passes cleanly between you and Claude. At every phase boundary there's an explicit contract — what you provide, what Claude produces, what gate must pass, and what exact artifact carries forward.

→ **[HANDOFF-PROTOCOL.md](./docs/HANDOFF-PROTOCOL.md)** defines every handoff, with ready-to-use prompt templates for each phase.

If you only read one document in this repo, read that one.

## AI Model Assignment Matrix

SDD is AI-native. Each task in the pipeline has an optimal model based on reasoning depth required:

| Task | Model | Rationale |
|---|---|---|
| PRD drafting, personas, requirements | **Opus** | Strategic reasoning, completeness, nuance |
| RFC writing (architecture decisions) | **Opus** | Evaluating alternatives requires depth |
| Security review of specs | **Opus** | Adversarial thinking |
| Tech spec writing | **Sonnet** | Well-structured output, fast |
| Code implementation from specs | **Sonnet** | Excellent code generation |
| Test writing | **Sonnet** | Translates test cases to working tests |
| Boilerplate scaffolding | **Haiku** | Repetitive, speed matters |
| Formatting & linting fixes | **Haiku** | Mechanical, no reasoning needed |
| Commit message generation | **Haiku** | Simple structured text |

> **The 80/15/5 rule:** ~80% of token spend on Sonnet (implementation), ~15% on Opus (decisions & review), ~5% on Haiku (scaffolding).

Full matrix → [MODEL-MATRIX.md](./docs/MODEL-MATRIX.md)

## Repo structure

```
spec-driven-dev/
├── src/                    # Interactive reference app (React)
│   ├── sections/           # Each SDD section as a component
│   └── components/         # Shared UI primitives
├── templates/              # Copy-paste templates for your projects
│   ├── prd/TEMPLATE.md
│   ├── erd/TEMPLATE.md
│   ├── rfc/TEMPLATE.md
│   └── spec/TEMPLATE.md
├── docs/                   # Deep-dive guides
│   ├── HANDOFF-PROTOCOL.md    # ⭐ The contract between you and Claude
│   ├── DELIVERY-PHASES.md     # 14-week gated timeline
│   ├── MODEL-MATRIX.md        # Opus / Sonnet / Haiku assignments
│   ├── prd-guide.md
│   ├── erd-guide.md
│   ├── rfc-guide.md
│   └── spec-guide.md
├── examples/               # Fully worked example: Project Drop
└── .github/                # Issue templates, PR template, workflows
```

## Delivery phases

A typical SDD project runs 14 weeks across 6 gated phases:

| Phase | Duration | Model | Gate |
|---|---|---|---|
| 0 — Discovery | Week 1 | Opus | Sign-off on problem statement & personas |
| 1 — PRD | Week 2 | Opus | PRD approved by product + eng leads |
| 2 — ERD + RFC | Weeks 3–4 | Opus + Sonnet | All RFCs approved, ERD signed off |
| 3 — Tech Specs | Weeks 5–6 | Sonnet + Opus | All SPECs approved, test plan signed off |
| 4 — Implementation | Weeks 7–12 | Sonnet + Haiku | 80%+ coverage, CI green |
| 5 — QA + Launch | Weeks 13–14 | Sonnet + Opus | All audits pass, prod deployed |

Full breakdown → [DELIVERY-PHASES.md](./docs/DELIVERY-PHASES.md)

## Who this is for

- **Engineering leads** who want to stop re-explaining architectural decisions
- **Product managers** who want their requirements to actually survive contact with code
- **Startup founders** building serious products with AI-assisted development
- **Teams adopting Claude** (or any LLM) and wanting a repeatable workflow
- **Anyone tired** of spec rot, undocumented decisions, and "ask Bob"

## Contributing

PRs welcome — especially:
- Additional example projects in `/examples`
- Translations of templates and guides
- Tooling that enforces SDD (linters, CI checks, etc.)
- Improvements to the AI model assignment matrix as models evolve

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT — use freely in any project, commercial or otherwise.

---

<p align="center">
  <strong>Every line of code traces to a spec.</strong>
</p>
