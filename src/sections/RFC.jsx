import { SectionBlock, ModelBadge } from "../components/ui.jsx";

export default function RFCSection() {
  return (
    <div>
      <SectionBlock title="// RFC PURPOSE" accent="#ef4444">
        <p style={{ margin: 0 }}>
          An RFC (Request for Comments) documents{" "}
          <strong style={{ color: "#c9d1d9" }}>architecture decisions with their rationale</strong>. It answers WHY we
          chose this stack, this pattern, this trade-off. Every non-trivial technical choice gets an RFC. They're
          numbered, immutable once approved, and superseded (never edited) when decisions change.
        </p>
      </SectionBlock>

      <SectionBlock title="// RFC TEMPLATE" accent="#3b82f6">
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", lineHeight: 2, color: "#c9d1d9" }}>
          <div><span style={{ color: "#ef4444" }}>RFC-001</span>: [Title]</div>
          <div style={{ color: "#8b949e", paddingLeft: "16px" }}>Status: DRAFT | REVIEW | APPROVED | SUPERSEDED</div>
          <div style={{ color: "#8b949e", paddingLeft: "16px" }}>Author: [name] | Date: [date]</div>
          <div style={{ color: "#8b949e", paddingLeft: "16px" }}>Traces to: PRD-[xxx]-[nnn]</div>
          <br />
          <div><span style={{ color: "#3b82f6" }}>§1</span> — Context & Problem</div>
          <div><span style={{ color: "#3b82f6" }}>§2</span> — Decision</div>
          <div><span style={{ color: "#3b82f6" }}>§3</span> — Alternatives Considered (min. 2)</div>
          <div><span style={{ color: "#3b82f6" }}>§4</span> — Trade-Offs & Consequences</div>
          <div><span style={{ color: "#3b82f6" }}>§5</span> — Migration / Rollback Strategy</div>
          <div><span style={{ color: "#3b82f6" }}>§6</span> — Security Implications</div>
          <div><span style={{ color: "#3b82f6" }}>§7</span> — Performance Implications</div>
          <div><span style={{ color: "#3b82f6" }}>§8</span> — Approval Signatures</div>
        </div>
      </SectionBlock>

      <SectionBlock title="// EXAMPLE RFC DECISIONS TO WRITE" accent="#f59e0b">
        {[
          ["RFC-001", "Auth strategy — JWT vs session-based vs OAuth2 + PKCE"],
          ["RFC-002", "Database choice — PostgreSQL vs CockroachDB vs PlanetScale"],
          ["RFC-003", "API design — REST vs GraphQL vs tRPC"],
          ["RFC-004", "State management — Server components vs client state lib"],
          ["RFC-005", "Deployment — Containerized vs serverless vs edge"],
          ["RFC-006", "Caching strategy — Redis vs CDN vs in-memory"],
          ["RFC-007", "Error handling — Error boundaries, retry policies, circuit breakers"],
          ["RFC-008", "Testing strategy — Unit/integration/e2e split and tooling"],
        ].map(([id, desc], i) => (
          <div key={i} style={{ marginBottom: "8px", display: "flex", gap: "12px", alignItems: "baseline" }}>
            <code style={{ color: "#ef4444", fontSize: "11px", fontWeight: 700, whiteSpace: "nowrap" }}>{id}</code>
            <span style={{ fontSize: "12px" }}>{desc}</span>
          </div>
        ))}
      </SectionBlock>

      <SectionBlock title="// AI MODEL USAGE FOR RFC" accent="#f59e0b">
        <div>
          <ModelBadge model="Opus" />
          <p style={{ margin: "8px 0 0 0", fontSize: "12px" }}>
            Opus for <strong style={{ color: "#c9d1d9" }}>all RFCs</strong>. This is strategic work — weighing
            trade-offs, anticipating failure modes, understanding distributed systems, evaluating long-term
            maintainability. Opus's depth of reasoning is essential here. Have it argue both sides of each alternative
            before recommending one.
          </p>
        </div>
      </SectionBlock>
    </div>
  );
}
