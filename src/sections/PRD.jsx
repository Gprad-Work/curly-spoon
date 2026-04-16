import { SectionBlock, ModelBadge } from "../components/ui.jsx";

export default function PRDSection() {
  return (
    <div>
      <SectionBlock title="// PRD TEMPLATE STRUCTURE" accent="#7c3aed">
        <p style={{ margin: "0 0 16px 0" }}>
          The PRD is the <strong style={{ color: "#c9d1d9" }}>north star document</strong>. It defines WHAT we build and
          WHY — never HOW. Every requirement gets a unique ID (e.g.,{" "}
          <code style={{ color: "#7c3aed", background: "#1a0a2e", padding: "1px 6px", borderRadius: "3px", fontSize: "11px" }}>
            PRD-AUTH-001
          </code>
          ) that propagates through all downstream docs.
        </p>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", lineHeight: 2, color: "#c9d1d9" }}>
          <div><span style={{ color: "#7c3aed" }}>01</span> — Executive Summary</div>
          <div><span style={{ color: "#7c3aed" }}>02</span> — Problem Statement & User Pain Points</div>
          <div><span style={{ color: "#7c3aed" }}>03</span> — Goals, Non-Goals, Anti-Goals</div>
          <div><span style={{ color: "#7c3aed" }}>04</span> — User Personas & Journey Maps</div>
          <div><span style={{ color: "#7c3aed" }}>05</span> — Functional Requirements (with IDs)</div>
          <div><span style={{ color: "#7c3aed" }}>06</span> — Non-Functional Requirements (perf, scale, a11y)</div>
          <div><span style={{ color: "#7c3aed" }}>07</span> — Success Metrics & KPIs</div>
          <div><span style={{ color: "#7c3aed" }}>08</span> — Risks & Mitigations</div>
          <div><span style={{ color: "#7c3aed" }}>09</span> — Out-of-Scope / Future Considerations</div>
          <div><span style={{ color: "#7c3aed" }}>10</span> — Approval Sign-Off Matrix</div>
        </div>
      </SectionBlock>

      <SectionBlock title="// REQUIREMENT ID SYSTEM" accent="#3b82f6">
        <p style={{ margin: "0 0 12px 0" }}>Every requirement follows this naming convention:</p>
        <code
          style={{
            color: "#3b82f6",
            background: "#0a1628",
            padding: "8px 14px",
            borderRadius: "4px",
            fontSize: "12px",
            display: "block",
            marginBottom: "12px",
          }}
        >
          PRD-[DOMAIN]-[NUMBER] → e.g., PRD-AUTH-003, PRD-PAY-012
        </code>
        <p style={{ margin: 0 }}>
          These IDs are referenced in ERD entities, RFC decisions, tech spec endpoints, test cases, and commit messages.
          If you can't trace a line of code to a PRD ID, it shouldn't exist.
        </p>
      </SectionBlock>

      <SectionBlock title="// AI MODEL USAGE FOR PRD" accent="#f59e0b">
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <ModelBadge model="Opus" />
            <p style={{ margin: "8px 0 0 0", fontSize: "12px" }}>
              Draft the full PRD. Opus excels at strategic thinking, identifying edge cases, writing precise
              requirements, and ensuring completeness. Use it for personas, risk analysis, and goal-setting.
            </p>
          </div>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <ModelBadge model="Haiku" />
            <p style={{ margin: "8px 0 0 0", fontSize: "12px" }}>
              Format cleanup, ID assignment, table generation, and converting stakeholder notes into structured
              requirement bullets.
            </p>
          </div>
        </div>
      </SectionBlock>
    </div>
  );
}
