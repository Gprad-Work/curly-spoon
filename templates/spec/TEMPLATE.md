# SPEC-[DOMAIN]-[NNN]: [Endpoint or feature name]

> **Status:** Draft | Review | Approved  
> **Traces to:** PRD-[XXX]-[NNN], RFC-[NNN]  
> **Author:** [Name]  
> **Date:** [YYYY-MM-DD]  
> **Reviewers:** [Eng Reviewer], [Security Reviewer]

---

## Endpoint / Feature Signature

**Method:** `[GET|POST|PUT|PATCH|DELETE]`  
**Path:** `/api/v1/[resource]`  
**Auth:** [None | Authenticated | Role: ADMIN | Scope: read:X]  
**Rate limit:** [N req/min per IP/user/key]  
**Idempotency:** [Yes/No — if yes, via what mechanism]

## Request Schema

```typescript
interface [Name]Request {
  field_name: type;      // [Description, constraints]
  optional_field?: type; // [Description]
}
```

## Validation Rules

| Field | Rules |
|---|---|
| `email` | RFC 5322, lowercase transform, max 255 chars |
| `password` | Min 12 chars, 1 upper, 1 lower, 1 digit, 1 symbol |
| `name` | 2–100 chars, trimmed, XSS-sanitized |

## Response Schemas

### Success (200 / 201)
```typescript
interface [Name]Response {
  id: string;          // UUID v7
  // ...
}
```

### Error Responses

| Status | Error Code | Condition |
|---|---|---|
| 400 | `MALFORMED_REQUEST` | Body not valid JSON |
| 401 | `UNAUTHORIZED` | No or invalid auth token |
| 403 | `FORBIDDEN` | Insufficient permissions |
| 404 | `NOT_FOUND` | Resource does not exist |
| 409 | `CONFLICT` | [Specific conflict condition] |
| 422 | `VALIDATION_ERROR` | Request fails validation |
| 429 | `RATE_LIMITED` | Rate limit exceeded |
| 500 | `INTERNAL_ERROR` | Unexpected server error |

All error responses follow RFC 7807 Problem Details:
```json
{
  "type": "https://api.example.com/errors/VALIDATION_ERROR",
  "title": "Validation failed",
  "status": 422,
  "detail": "Password must be at least 12 characters",
  "errors": [{ "field": "password", "code": "TOO_SHORT" }]
}
```

## Database Operations

1. `SELECT ... ` — [Purpose]
2. `INSERT ...` — [Purpose]
3. `INSERT INTO audit_logs ...` — [Audit event]

*All queries use parameterized statements via ORM. No raw SQL without explicit review.*

## Edge Cases & Boundary Conditions

- [Edge case description] → [Expected behavior]
- [Boundary: max payload size] → [Behavior]
- [Race condition scenario] → [Mitigation]
- [Unicode / encoding edge cases] → [Handling]

## Security Checklist

- [ ] Input validated via Zod schema (no trusting client input)
- [ ] Auth required and role-checked
- [ ] Rate limit configured
- [ ] No sensitive data in response (no password hashes, tokens, etc.)
- [ ] Audit log entry for state changes
- [ ] CORS policy correct for this endpoint
- [ ] No information leakage in error messages
- [ ] Timing-attack resistant where applicable (constant-time compare)

## Performance Budget

- **p95 latency:** < [N]ms
- **Max payload size (request):** [N] KB
- **Max payload size (response):** [N] KB
- **DB queries per request:** ≤ [N]

## Test Cases

### Happy Path
- [ ] Valid request with all fields → 200/201, expected response shape

### Auth Failures
- [ ] No token → 401
- [ ] Expired token → 401
- [ ] Insufficient role → 403

### Validation Failures
- [ ] Missing required field → 422 with specific field error
- [ ] Invalid format (email, uuid, etc.) → 422
- [ ] Exceeds length limit → 422

### Business Logic Failures
- [ ] [Domain-specific conflict] → 409
- [ ] [Domain-specific not-found] → 404

### Security Tests
- [ ] SQL injection attempt in string field → 422 (sanitized)
- [ ] XSS payload in text field → sanitized on output
- [ ] IDOR: access to another user's resource → 404 (not 403, to prevent enumeration)

### Rate Limit Test
- [ ] Exceed rate limit → 429 with `Retry-After` header

## Observability

- **Metrics:**
  - `http_request_duration_seconds{route="/api/v1/[resource]",method="POST",status="201"}`
  - `http_requests_total{route,method,status}`
- **Logs:** Structured JSON with `request_id`, `user_id`, `action`
- **Traces:** OpenTelemetry span with operation `[resource].[action]`

## Approval

| Role | Name | Date |
|---|---|---|
| Spec Author | | |
| Engineering Reviewer | | |
| Security Reviewer | | |

---

**Implementation branch:** `feature/SPEC-[DOMAIN]-[NNN]-[short-description]`  
**Expected commit prefix:** `feat([domain]): [description] [SPEC-[DOMAIN]-[NNN]]`
