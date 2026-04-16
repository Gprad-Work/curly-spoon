# Spec Guide

> How to write a tech spec precise enough that implementation is boring.

## What a tech spec is

A tech spec is the **implementation blueprint** for a single feature, endpoint, or behavior. It's specific enough that a developer (or Sonnet) can implement it without asking questions. It's the translation layer between "what we want" (PRD) and "how code should work" (actual code).

## The rule

> **If implementing the spec requires asking a question, the spec is incomplete. Update the spec, not the code.**

This is the hardest discipline in SDD. When Sonnet is halfway through implementing and you realize "oh, we didn't decide what happens when X," the temptation is to just decide in code. Don't. Go back, update the spec, then continue. Otherwise the spec rots and the code becomes the only source of truth.

## What every spec contains

Every endpoint or feature spec includes these sections. Missing any one is a spec defect.

### 1. Signature
- HTTP method, path, or function name
- Auth requirements (role, scope)
- Rate limit
- Idempotency guarantees

### 2. Request schema
- TypeScript interface
- Every field documented
- Required vs optional

### 3. Validation rules
- Per-field validation (type, length, format, allowed values)
- What library enforces them (Zod, Joi, etc.)
- What happens when validation fails (error code, status)

### 4. Response schemas
- Success response shape (with status code)
- Every possible error response (with code, status, condition)
- Consistent error format across the API (RFC 7807 recommended)

### 5. Database operations
- Queries in order
- Which tables are read, written, or locked
- Transaction boundaries if applicable
- Audit log entries

### 6. Edge cases
- Boundary conditions
- Race conditions and their mitigations
- Unicode/encoding gotchas
- Max sizes, timeouts

### 7. Security checklist
- Auth verified
- Input validated
- Rate limited
- No data leakage in errors
- Audit logged

### 8. Performance budget
- p95 latency target
- Max query count
- Max payload size

### 9. Test cases
- Happy path
- Every error case
- Security tests (SQL injection, XSS, IDOR)
- Rate limit test

### 10. Observability
- Metrics emitted
- Log fields
- Trace spans

## The "copy-paste principle"

A tech spec should be detailed enough that you can **copy the validation rules into Zod**, **copy the database operations into queries**, **copy the test cases into test files** — with minimal translation.

If your spec says "validate email," that's not a spec. It's a to-do.

If your spec says "email: RFC 5322 format, lowercased, max 255 chars, rejected if in disposable domain list" — that's a spec. You can implement it exactly, and the test cases write themselves.

## Linking the chain

Every spec declares its lineage:

```markdown
# SPEC-AUTH-001: User Registration

Traces to: PRD-AUTH-001, PRD-AUTH-003
References: RFC-001 (auth strategy), RFC-008 (API design)
```

- **PRD traces** answer "what problem does this solve?"
- **RFC references** answer "what architectural decisions does this inherit?"

When someone reads the implementation and asks "why is this email length limit 255?", the trace chain leads them to PRD-AUTH-001, which traces to the stakeholder decision that drove it.

## Error responses — be explicit

The single most common spec defect: incomplete error specifications.

**Bad:**
> Returns 4xx on error.

**Good:**

| Status | Code | Condition |
|---|---|---|
| 400 | `MALFORMED_REQUEST` | Body not valid JSON |
| 401 | `UNAUTHORIZED` | No or invalid auth token |
| 409 | `EMAIL_EXISTS` | Email already registered (non-deleted) |
| 422 | `VALIDATION_ERROR` | Request fails validation |
| 429 | `RATE_LIMITED` | Exceeded 5 req/min from this IP |

Every possible error gets a code and a condition. The error format is consistent:

```json
{
  "type": "https://api.example.com/errors/EMAIL_EXISTS",
  "title": "Email already registered",
  "status": 409,
  "detail": "An account with this email exists."
}
```

## IDOR, enumeration, and the 404-vs-403 rule

**Rule:** When a user tries to access a resource they're not authorized for, return **404 Not Found**, not 403 Forbidden — *unless they can otherwise verify the resource exists*.

Why: 403 leaks existence. An attacker learns "this resource ID is real, I just can't access it." They can now enumerate valid IDs.

Exception: If the user is *on* the zone/workspace and trying to access a sub-resource they lack permission for, 403 is fine — they already know the parent exists.

Every spec explicitly addresses this: "Non-member attempts to access zone → 404 (not 403)."

## Security checklist — make it non-optional

Every endpoint spec ends with a security checklist that must be checked off in review:

- [ ] Input validated via schema
- [ ] Auth required and role-checked
- [ ] Rate limit configured
- [ ] No sensitive data in response
- [ ] Audit log entry for state changes
- [ ] CORS policy correct
- [ ] No information leakage in errors
- [ ] Timing-attack resistant (where applicable)

If any box is unchecked, the spec is not approved.

## Test cases — the spec writes the tests

Every spec has a test cases section. The test *code* should essentially be a translation of this section:

```markdown
## Test Cases

- Happy path: Valid registration → 201 with user + JWT cookies
- Duplicate email → 409 EMAIL_EXISTS
- Weak password → 422 with specific field error
- SQL injection in email → 422 (sanitized)
- Rate limit after 5 attempts → 429 with Retry-After
```

becomes:

```typescript
describe("POST /api/v1/auth/register", () => {
  it("returns 201 with user and JWT on valid registration", async () => {...});
  it("returns 409 EMAIL_EXISTS on duplicate email", async () => {...});
  it("returns 422 with field error on weak password", async () => {...});
  it("sanitizes SQL injection attempts in email", async () => {...});
  it("returns 429 with Retry-After after 5 attempts", async () => {...});
});
```

## Specs vs code — which is the source of truth?

**The spec.**

If the code does something the spec doesn't say it does, that's a bug — in one or the other. Decide which is correct, update the losing one.

A spec that no longer matches the code is worse than no spec at all. Keep them synchronized, and make "spec + code + tests move together" a PR requirement.

## AI usage pattern

**Sonnet — for the bulk of spec writing:**
- Endpoint definitions from a pattern
- TypeScript interfaces
- Validation schemas (mechanical from the rules)
- Generating test case lists from error tables

**Opus — for the hard parts:**
- Edge case identification — "what could go wrong here?"
- Security review of the spec — "what did we miss?"
- Cross-spec consistency — "does this endpoint's behavior conflict with another?"
- Race condition analysis — "what happens if two requests race?"

Typical workflow: Sonnet writes the first draft. Opus reviews it for completeness. Author reconciles.

## Common failure modes

### "The spec is too long"
Probably not. Specs are naturally long because they're complete. A half-written spec costs 5x more in implementation time than a complete one.

### "We can add details later"
No you can't. The spec gets approved and implementation begins. If details are added later, they're not reviewed, they bypass gates, and the spec rots.

### "The spec is becoming code"
Good. That means it's precise. The spec is code-adjacent by design — it's the *declaration* of what the code should do.

### "This endpoint is simple, it doesn't need a full spec"
Every endpoint gets a spec. The template might collapse for simple cases (validation section might be small), but every section is still considered. "Simple" endpoints often hide unconsidered edge cases.

### "The test cases section just repeats the error table"
That's the point. The tests enforce the error table. If there's ever a drift between the spec's error table and what the tests verify, one of them is wrong — find out which.

## Checklist before approval

- [ ] Traces to PRD and RFC IDs
- [ ] Full request and response schemas (TypeScript interfaces)
- [ ] Validation rules specific enough to implement directly
- [ ] Every error response has a code, status, and condition
- [ ] Database operations listed in order
- [ ] Edge cases enumerated
- [ ] Security checklist fully addressed
- [ ] Performance budget specified
- [ ] Test cases cover happy path, auth failure, validation failure, and security
- [ ] Observability (metrics, logs, traces) defined
- [ ] Engineering reviewer signed off
- [ ] Security reviewer signed off
