import { SectionBlock, ModelBadge } from "../components/ui.jsx";

const HANDOFFS = [
  {
    from: "—",
    to: "P0",
    youProvide: "Raw notes, stakeholder interviews, competitor links",
    claudeProduces: "Discovery document (pain points, personas, KPIs, compliance)",
    gate: "Stakeholder sign-off on problem statement & personas",
    model: "Opus",
    accent: "#7c3aed",
  },
  {
    from: "P0",
    to: "P1",
    youProvide: "Approved Discovery document",
    claudeProduces: "PRD v1.0 with requirement IDs (PRD-XXX-NNN)",
    gate: "Product + engineering lead approval",
    model: "Opus",
    accent: "#8b5cf6",
  },
  {
    from: "P1",
    to: "P2",
    youProvide: "Approved PRD, existing architecture constraints",
    claudeProduces: "ERD + 6–10 RFCs + migration scripts + Mermaid diagrams",
    gate: "DB lead + 2+ reviewers per RFC",
    model: "Opus",
    accent: "#3b82f6",
  },
  {
    from: "P2",
    to: "P3",
    youProvide: "Approved PRD + ERD + all RFCs (relevant ones per spec)",
    claudeProduces: "Tech specs (TS interfaces, Zod schemas, errors, tests)",
    gate: "Eng + security reviewer signoff per spec",
    model: "Sonnet",
    accent: "#10b981",
  },
  {
    from: "P3",
    to: "P4",
    youProvide: "Approved specs + ERD tables + RFCs for each feature",
    claudeProduces: "Implementation code + tests + commits (spec ID referenced)",
    gate: "80%+ coverage, CI green, every commit traces to a spec",
    model: "Sonnet",
    accent: "#f59e0b",
  },
  {
    from: "P4",
    to: "P5",
    youProvide: "Launch candidate (green main, staging working)",
    claudeProduces: "Regression tests, load tests, OWASP audit, final review",
    gate: "All audits pass. Rollback tested. Monitoring live.",
    model: "Sonnet",
    accent: "#ef4444",
  },
];

export default function HandoffSection() {
  return (
    <div>
      <SectionBlock title="// THE HANDOFF IS THE METHODOLOGY" accent="#7c3aed">
        <p style={{ margin: "0 0 12px 0" }}>
          SDD only works if the baton passes cleanly between <strong style={{ color: "#c9d1d9" }}>you</strong> and{" "}
          <strong style={{ color: "#c9d1d9" }}>Claude</strong>. A phase ends with a signed-off artifact. The next phase
          begins by <strong style={{ color: "#c9d1d9" }}>loading that artifact as context</strong> before any new work
          happens.
        </p>
        <p style={{ margin: 0 }}>
          Claude never auto-promotes between phases. The human holds every gate. Artifacts are immutable after sign-off.
          Each prompt names the phase it's operating in.
        </p>
      </SectionBlock>

      <SectionBlock title="// THE UNIVERSAL HANDOFF PATTERN" accent="#3b82f6">
        <pre
          style={{
            background: "#161b22",
            padding: "16px",
            borderRadius: "6px",
            fontSize: "11px",
            lineHeight: 1.7,
            color: "#c9d1d9",
            overflow: "auto",
            margin: 0,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >{`┌───────────────────────────────────────────────┐
│  PHASE N                                      │
│                                               │
│  [YOU]     →  Provide inputs + prompt         │
│  [CLAUDE]  →  Produce deliverable             │
│  [YOU]     →  Review, revise (max 2 rounds)   │
│  [YOU]     →  Sign off at GATE                │
│                                               │
│  ━━━━━━━━  HANDOFF  ━━━━━━━━                  │
│                                               │
│  [YOU]     →  Load artifact as context        │
│  [YOU]     →  Start Phase N+1 with prompt     │
│                                               │
└───────────────────────────────────────────────┘`}</pre>
      </SectionBlock>

      <SectionBlock title="// ONE-PAGE HANDOFF MAP" accent="#10b981">
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
          <thead>
            <tr>
              <th
                style={{
                  padding: "8px 10px",
                  textAlign: "left",
                  borderBottom: "1px solid #21262d",
                  color: "#c9d1d9",
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.04em",
                  fontWeight: 700,
                  background: "#161b22",
                }}
              >
                FROM → TO
              </th>
              <th
                style={{
                  padding: "8px 10px",
                  textAlign: "left",
                  borderBottom: "1px solid #21262d",
                  color: "#c9d1d9",
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.04em",
                  fontWeight: 700,
                  background: "#161b22",
                }}
              >
                YOU PROVIDE
              </th>
              <th
                style={{
                  padding: "8px 10px",
                  textAlign: "left",
                  borderBottom: "1px solid #21262d",
                  color: "#c9d1d9",
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.04em",
                  fontWeight: 700,
                  background: "#161b22",
                }}
              >
                CLAUDE PRODUCES
              </th>
              <th
                style={{
                  padding: "8px 10px",
                  textAlign: "left",
                  borderBottom: "1px solid #21262d",
                  color: "#c9d1d9",
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.04em",
                  fontWeight: 700,
                  background: "#161b22",
                }}
              >
                MODEL
              </th>
            </tr>
          </thead>
          <tbody>
            {HANDOFFS.map((h, i) => (
              <tr key={i}>
                <td
                  style={{
                    padding: "10px",
                    borderBottom: "1px solid #21262d",
                    color: h.accent,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  {h.from} → {h.to}
                </td>
                <td
                  style={{
                    padding: "10px",
                    borderBottom: "1px solid #21262d",
                    color: "#8b949e",
                    fontSize: "11px",
                  }}
                >
                  {h.youProvide}
                </td>
                <td
                  style={{
                    padding: "10px",
                    borderBottom: "1px solid #21262d",
                    color: "#8b949e",
                    fontSize: "11px",
                  }}
                >
                  {h.claudeProduces}
                </td>
                <td style={{ padding: "10px", borderBottom: "1px solid #21262d" }}>
                  <ModelBadge model={h.model} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SectionBlock>

      <SectionBlock title="// GATES (what must be true before moving on)" accent="#f59e0b">
        {HANDOFFS.map((h, i) => (
          <div
            key={i}
            style={{
              marginBottom: "10px",
              display: "flex",
              gap: "12px",
              alignItems: "baseline",
              paddingLeft: "12px",
              borderLeft: "2px solid " + h.accent + "60",
            }}
          >
            <code
              style={{
                color: h.accent,
                fontSize: "11px",
                fontWeight: 700,
                whiteSpace: "nowrap",
                minWidth: "60px",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {h.from} → {h.to}
            </code>
            <span style={{ fontSize: "12px", color: "#c9d1d9" }}>{h.gate}</span>
          </div>
        ))}
      </SectionBlock>

      <SectionBlock title="// RULES OF THE HANDOFF" accent="#ef4444">
        {[
          ["No auto-promotion", "Claude never decides a phase is done. The human holds the gate."],
          ["No context leaks", "Each prompt loads only what's needed. Don't dump the entire repo every time."],
          ["Artifacts are immutable after sign-off", "Changes require a new version and propagation downstream."],
          ["Every prompt names the phase", "Starting with \"You are helping with Phase N of SDD\" frames Claude correctly."],
          ["Right model per task", "Sonnet for production, Opus for decisions, Haiku for scaffolding."],
          ["Max 2 review rounds", "If round 3 is needed, something earlier is broken. Regress, don't iterate."],
          ["Opus reviews Sonnet's work at critical gates", "Specs (P3) and launch audit (P5) benefit from a deeper check."],
        ].map(([title, desc], i) => (
          <div key={i} style={{ marginBottom: i < 6 ? "10px" : 0 }}>
            <strong style={{ color: "#ef4444", fontSize: "12px" }}>
              {"0" + (i + 1) + ". " + title}
            </strong>
            <br />
            <span style={{ fontSize: "12px", color: "#8b949e" }}>{desc}</span>
          </div>
        ))}
      </SectionBlock>
    </div>
  );
}
