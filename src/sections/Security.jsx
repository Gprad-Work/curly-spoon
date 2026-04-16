import { SectionBlock, TableRow } from "../components/ui.jsx";

export default function SecuritySection() {
  return (
    <div>
      <SectionBlock title="// SECURITY PRINCIPLES — BAKED IN, NOT BOLTED ON" accent="#ef4444">
        <p style={{ margin: "0 0 14px 0" }}>
          Security isn't a phase — it's a <strong style={{ color: "#c9d1d9" }}>property of every spec</strong>. Every
          endpoint spec must address auth, validation, rate limiting, and data exposure before it's approved.
        </p>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <TableRow header cells={["PRINCIPLE", "IMPLEMENTATION", "SPEC CHECKPOINT"]} />
          </thead>
          <tbody>
            {[
              ["Input validation", "Zod schemas on every endpoint; reject-first", "Every SPEC must list validation rules"],
              ["Auth & authz", "JWT + RBAC; principle of least privilege", "Every SPEC declares required role/scope"],
              ["Rate limiting", "Token bucket per IP + per user", "Every public SPEC has a rate limit"],
              ["SQL injection", "Parameterized queries only; no string concat", "DB operations use ORM or prepared stmts"],
              ["XSS prevention", "CSP headers + output encoding + DOMPurify", "All user-rendered content is sanitized"],
              ["CSRF protection", "SameSite cookies + CSRF tokens", "All state-changing endpoints checked"],
              ["Secrets mgmt", "Env vars via vault; never in code/logs", "No hardcoded secrets in any spec"],
              ["Data encryption", "TLS 1.3 in transit; AES-256 at rest for PII", "PII fields marked in ERD"],
              ["Audit logging", "All auth events + data mutations logged", "Every write SPEC includes audit step"],
              ["Dependency security", "Dependabot + npm audit in CI", "RFC-008 defines update policy"],
            ].map((row, i) => (
              <TableRow key={i} cells={row} />
            ))}
          </tbody>
        </table>
      </SectionBlock>

      <SectionBlock title="// CODING BEST PRACTICES" accent="#10b981">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {[
            {
              title: "Clean Code",
              items: [
                "Single responsibility per function/module",
                "Descriptive names > comments",
                "Max function length: 40 lines",
                "Max file length: 300 lines",
                "No magic numbers — use named constants",
                "Early returns to reduce nesting",
              ],
            },
            {
              title: "Error Handling",
              items: [
                "Custom error classes per domain",
                "Never swallow errors silently",
                "Structured error responses (code + message)",
                "Global error boundary / middleware",
                "Circuit breakers for external services",
                "Graceful degradation over hard failures",
              ],
            },
            {
              title: "Performance",
              items: [
                "N+1 query detection in dev",
                "DB query budget per endpoint (< 5 queries)",
                "Response payload budget (< 50KB default)",
                "Lazy loading for heavy modules",
                "Connection pooling for DB + Redis",
                "Cache headers on static + semi-static data",
              ],
            },
            {
              title: "Testing",
              items: [
                "80%+ coverage gate in CI",
                "Unit tests: pure logic + edge cases",
                "Integration tests: API contracts",
                "E2E tests: critical user flows only",
                "Snapshot tests for UI regressions",
                "Load tests before each release",
              ],
            },
          ].map((block, i) => (
            <div key={i} style={{ background: "#161b22", padding: "14px", borderRadius: "6px" }}>
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#10b981",
                  marginBottom: "10px",
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.04em",
                }}
              >
                {block.title}
              </div>
              {block.items.map((item, j) => (
                <div
                  key={j}
                  style={{
                    fontSize: "11px",
                    color: "#8b949e",
                    lineHeight: 1.8,
                    paddingLeft: "10px",
                    borderLeft: "1px solid #21262d",
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
      </SectionBlock>

      <SectionBlock title="// GIT & CI/CD DISCIPLINE" accent="#f59e0b">
        {[
          ["Commit format", "type(scope): description [SPEC-XXX-NNN] — every commit traces to a spec"],
          ["Branch strategy", "main → develop → feature/SPEC-XXX-NNN — branches named by spec"],
          ["PR requirements", "Spec ID in title, tests pass, coverage gate, 1+ reviewer, no TODOs"],
          ["CI pipeline", "lint → type-check → test → security scan → build → deploy preview"],
          ["CD gates", "Staging auto-deploy on develop merge. Prod requires manual approval + tag."],
        ].map(([title, desc], i) => (
          <div key={i} style={{ marginBottom: "10px", display: "flex", gap: "12px", alignItems: "baseline" }}>
            <code
              style={{
                color: "#f59e0b",
                fontSize: "11px",
                fontWeight: 700,
                whiteSpace: "nowrap",
                minWidth: "120px",
              }}
            >
              {title}
            </code>
            <span style={{ fontSize: "12px" }}>{desc}</span>
          </div>
        ))}
      </SectionBlock>
    </div>
  );
}
