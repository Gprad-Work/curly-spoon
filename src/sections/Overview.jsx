import { SectionBlock } from "../components/ui.jsx";

export default function OverviewSection() {
  return (
    <div>
      <SectionBlock title="// WHAT IS SPEC-DRIVEN DEVELOPMENT?" accent="#7c3aed">
        <p style={{ margin: "0 0 12px 0" }}>
          Spec-Driven Development (SDD) is a methodology where{" "}
          <strong style={{ color: "#c9d1d9" }}>every line of code traces back to an approved specification</strong>.
          Nothing gets built without a written spec. Nothing gets merged without matching the spec. The spec is the
          single source of truth — not Slack messages, not meetings, not "the dev who knows."
        </p>
        <p style={{ margin: 0 }}>
          This project plan applies SDD rigorously: we produce the PRD first, derive the ERD from it, write an RFC for
          architecture decisions, then generate granular technical specs. Only after all four are reviewed do we write
          code.
        </p>
      </SectionBlock>

      <SectionBlock title="// DELIVERABLE CHAIN" accent="#3b82f6">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", marginBottom: "16px" }}>
          {["PRD", "→", "ERD", "→", "RFC", "→", "Tech Specs", "→", "Implementation", "→", "QA / Audit"].map((item, i) =>
            item === "→" ? (
              <span key={i} style={{ color: "#3b82f6", fontSize: "16px", fontWeight: 700 }}>
                →
              </span>
            ) : (
              <span
                key={i}
                style={{
                  padding: "6px 16px",
                  background: "#161b22",
                  border: "1px solid #30363d",
                  borderRadius: "6px",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#e6edf3",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {item}
              </span>
            )
          )}
        </div>
        <p style={{ margin: 0, fontSize: "12px" }}>
          Each deliverable <strong style={{ color: "#c9d1d9" }}>gates</strong> the next. No ERD without an approved PRD.
          No code without approved specs. Every decision is traceable.
        </p>
      </SectionBlock>

      <SectionBlock title="// CORE PRINCIPLES" accent="#f59e0b">
        {[
          ["Write before you build", "Every feature starts as a written spec, reviewed by stakeholders, before any code is written."],
          ["Traceability", "Every function, endpoint, and migration maps to a spec ID. Code reviews verify spec compliance."],
          ["Immutable decisions", "Architecture decisions live in RFCs with rationale. Changing a decision means writing a new RFC."],
          ["Security by default", "Auth, input validation, rate limiting, and encryption are in the spec — not bolted on after."],
          ["Model-appropriate AI usage", "Use the right AI model for each task: Opus for strategy, Sonnet for code, Haiku for boilerplate."],
        ].map(([title, desc], i) => (
          <div key={i} style={{ marginBottom: i < 4 ? "12px" : 0 }}>
            <strong style={{ color: "#f59e0b", fontSize: "12px" }}>{"0" + (i + 1) + ". " + title}</strong>
            <br />
            <span style={{ fontSize: "12px" }}>{desc}</span>
          </div>
        ))}
      </SectionBlock>
    </div>
  );
}
