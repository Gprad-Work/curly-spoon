# PRD Guide

> How to write a PRD that survives contact with engineering.

## What a PRD is

A PRD is the **north star document** for a product initiative. It answers:

- **What** are we building?
- **Why** are we building it?
- **For whom** are we building it?
- **What does success look like?**

## What a PRD is NOT

- ❌ A technical design document (that's the RFC)
- ❌ A data model (that's the ERD)
- ❌ An implementation plan (that's the spec)
- ❌ A project timeline (that's the delivery phases doc)
- ❌ A backlog of tickets

If you find yourself writing HOW something works, you're writing a spec, not a PRD. Stop and move it there.

## The requirement ID system

Every functional requirement in the PRD gets a unique ID:

```
PRD-[DOMAIN]-[NUMBER]
```

Examples: `PRD-AUTH-001`, `PRD-PAY-012`, `PRD-UPLOAD-003`

These IDs:

- Are **referenced** by ERD entities (`-- traces to PRD-AUTH-001`)
- Are **referenced** by RFC decisions (`Traces to: PRD-AUTH-001, PRD-AUTH-003`)
- Are **referenced** by tech specs (`SPEC-AUTH-001 implements PRD-AUTH-001`)
- Appear in **commit messages** (`feat(auth): add MFA [PRD-AUTH-003]`)
- Appear in **test case names** (`it("satisfies PRD-AUTH-001: user can register")`)

If a line of code cannot be traced to a PRD ID, it shouldn't exist. This is the single most important discipline in SDD.

## Writing requirements well

**Bad requirement:**
> Users should be able to log in.

**Good requirement:**
> **PRD-AUTH-002:** Users can authenticate via email + password. Failed attempts are rate-limited to 10/min per IP. After 5 consecutive failures, the account is locked for 15 minutes.

The good version is:
- **Testable** — you can write a test that verifies it
- **Quantitative** — specific numbers, not vague adjectives
- **Complete** — the unhappy paths are defined
- **Traceable** — has an ID

## Good vs bad requirements

| Bad | Good |
|---|---|
| "Should be fast" | "p95 API latency < 200ms at 1000 RPS" |
| "Must be secure" | "All endpoints require auth. PII encrypted at rest (AES-256)." |
| "Support many users" | "Supports 10,000 concurrent users at peak" |
| "User-friendly" | "First-time user completes onboarding in < 3 minutes" |
| "Reliable" | "99.9% uptime SLA measured monthly" |

## Anti-goals — an underrated section

**Goals** say what we'll build. **Non-goals** say what we won't build yet. **Anti-goals** say what we actively *refuse* to build — ever.

Anti-goals are what give a product integrity. They protect it from feature creep that would dilute the core value.

**Example anti-goals:**
- "We will never require an account to receive a shared file."
- "We will never inject ads into the collaboration experience."
- "We will never auto-summarize files without explicit user consent."

Every product should have 2–3 anti-goals. They're a litmus test for every future feature request.

## Persona rules

- **3 personas is the sweet spot.** More and you lose focus.
- **Name them.** "Maya the Creative Director" is memorable. "User persona #2" is not.
- **Include pain, not just demographics.** Age and job title don't drive features. Pain does.
- **Personas should be in tension.** If all three want the same thing, they're the same persona.

## The 2-round review rule

A PRD should be approved in **2 review rounds maximum**:

1. **Round 1:** Author shares draft. Reviewers mark up. Author incorporates.
2. **Round 2:** Author shares revised. Reviewers confirm or block. Author ships.

If you need round 3, the underlying problem isn't understood well enough. Go back to Phase 0 (discovery).

## AI usage pattern

**Opus — for the hard parts:**
- Persona development and internal consistency
- Edge case identification
- Risk analysis
- Non-goals / anti-goals (these require strategic restraint)
- Success metric definition

**Haiku — for the mechanical parts:**
- ID assignment across a requirements list
- Format cleanup, markdown polish
- Converting stakeholder notes into structured bullets
- Generating the approval sign-off table

## Common failure modes

### "The PRD is too short"
Often fine — great PRDs are often short. The problem isn't length, it's vagueness. A 2-page PRD with specific, testable requirements beats a 20-page PRD full of wishes.

### "The PRD keeps changing"
Either (a) the discovery phase was rushed, or (b) someone is treating the PRD as a working document instead of a contract. Versioning is fine (1.0 → 1.1), continuous editing is not.

### "Engineering says the PRD doesn't give them enough info"
They're right if you're describing HOW. They're wrong if you're describing WHAT. PRDs describe outcomes, not implementations. Specs describe implementations.

### "Requirements keep conflicting with each other"
This is a signal, not a problem. Surface it, resolve it in the PRD, propagate downstream. Better now than in production.

## Checklist before approval

- [ ] Every functional requirement has an ID (`PRD-XXX-NNN`)
- [ ] Every requirement is testable
- [ ] Goals, non-goals, and anti-goals are distinct and clear
- [ ] At least 3 personas with specific pain points
- [ ] Non-functional requirements have numeric targets
- [ ] Success metrics have measurement methods defined
- [ ] Risks have named mitigations
- [ ] Out-of-scope items are explicitly listed
- [ ] All reviewers have signed off
- [ ] Version is set to 1.0
