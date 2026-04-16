import { SectionBlock, ModelBadge } from "../components/ui.jsx";

export default function SpecsSection() {
  return (
    <div>
      <SectionBlock title="// WHAT A TECH SPEC CONTAINS" accent="#8b5cf6">
        <p style={{ margin: "0 0 14px 0" }}>
          Tech specs are the <strong style={{ color: "#c9d1d9" }}>implementation blueprint</strong>. They're specific
          enough that a developer can implement them without asking questions. Each spec maps to one or more PRD
          requirements and references relevant RFCs.
        </p>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", lineHeight: 2, color: "#c9d1d9" }}>
          <div><span style={{ color: "#8b5cf6" }}>SPEC-[DOMAIN]-[NNN]</span></div>
          <div style={{ paddingLeft: "16px", color: "#8b949e" }}>Traces to: PRD-[xxx]-[nnn], RFC-[nnn]</div>
          <br />
          <div>├── Endpoint signature (method, path, params)</div>
          <div>├── Request/response schemas (TypeScript types)</div>
          <div>├── Validation rules (zod / joi schemas)</div>
          <div>├── Auth requirements (role, scope, rate limit)</div>
          <div>├── Database queries (pseudo-SQL or ORM)</div>
          <div>├── Error responses (code, message, HTTP status)</div>
          <div>├── Edge cases & boundary conditions</div>
          <div>├── Test cases (happy path + failure modes)</div>
          <div>└── Performance budget (latency, payload size)</div>
        </div>
      </SectionBlock>

      <SectionBlock title="// EXAMPLE SPEC" accent="#3b82f6">
        <pre
          style={{
            background: "#161b22",
            padding: "16px",
            borderRadius: "6px",
            fontSize: "11px",
            lineHeight: 1.65,
            color: "#c9d1d9",
            overflow: "auto",
            margin: 0,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >{`SPEC-AUTH-001: User Registration
Traces: PRD-AUTH-001, PRD-AUTH-003, RFC-001

POST /api/v1/auth/register
Rate limit: 5 req/min per IP

Request:
  { email: string, password: string, name: string }

Validation:
  email    → RFC 5322, lowercase, max 255 chars
  password → min 12 chars, 1 upper, 1 number, 1 symbol
  name     → 2-100 chars, trimmed, XSS-sanitized

Success (201):
  { id: uuid, email: string, token: jwt }

Errors:
  409 → { code: "EMAIL_EXISTS", message: "..." }
  422 → { code: "VALIDATION", errors: [...] }
  429 → { code: "RATE_LIMIT", retry_after: int }

DB Operations:
  1. SELECT EXISTS(email) — check duplicate
  2. INSERT users — bcrypt(12 rounds)
  3. INSERT audit_log — registration event

Test Cases:
  ✓ Valid registration → 201 + JWT
  ✓ Duplicate email → 409
  ✓ Weak password → 422 with specific error
  ✓ SQL injection in email → 422 (sanitized)
  ✓ Rate limit after 5 attempts → 429`}</pre>
      </SectionBlock>

      <SectionBlock title="// AI MODEL USAGE FOR SPECS" accent="#f59e0b">
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: "180px" }}>
            <ModelBadge model="Opus" />
            <p style={{ margin: "8px 0 0 0", fontSize: "12px" }}>
              Edge case identification, security review of specs, identifying missing validation rules, and ensuring
              specs are complete.
            </p>
          </div>
          <div style={{ flex: 1, minWidth: "180px" }}>
            <ModelBadge model="Sonnet" />
            <p style={{ margin: "8px 0 0 0", fontSize: "12px" }}>
              Write the bulk of specs — endpoint definitions, TypeScript interfaces, validation schemas, test case
              lists.
            </p>
          </div>
        </div>
      </SectionBlock>
    </div>
  );
}
