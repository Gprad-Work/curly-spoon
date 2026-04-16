import { SectionBlock, ModelBadge, TableRow } from "../components/ui.jsx";

export default function ModelsSection() {
  return (
    <div>
      <SectionBlock title="// MODEL ASSIGNMENT PHILOSOPHY" accent="#7c3aed">
        <p style={{ margin: 0 }}>
          Use the <strong style={{ color: "#c9d1d9" }}>most capable model for high-leverage decisions</strong> and the
          most efficient model for mechanical tasks. Reasoning quality matters most at the spec layer (mistakes
          cascade). Code generation is well-served by Sonnet. Repetitive scaffolding is Haiku territory.
        </p>
      </SectionBlock>

      <SectionBlock title="// FULL ASSIGNMENT MATRIX" accent="#3b82f6">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <TableRow header cells={["TASK", "MODEL", "RATIONALE"]} />
          </thead>
          <tbody>
            {[
              ["PRD drafting — goals, personas, requirements", <ModelBadge model="Opus" />, "Strategic reasoning, completeness, nuance"],
              ["Risk analysis & mitigation planning", <ModelBadge model="Opus" />, "Anticipating failure modes requires depth"],
              ["ERD design — entity relationships, normalization", <ModelBadge model="Opus" />, "Data modeling trade-offs are architectural"],
              ["RFC writing — architecture decisions", <ModelBadge model="Opus" />, "Evaluating alternatives requires deep expertise"],
              ["Security review of specs", <ModelBadge model="Opus" />, "Finding vulnerabilities requires adversarial thinking"],
              ["Tech spec writing — endpoints, schemas", <ModelBadge model="Sonnet" />, "Well-structured output, fast, spec-compliant"],
              ["Code implementation from specs", <ModelBadge model="Sonnet" />, "Excellent code generation, follows patterns well"],
              ["Test writing — unit, integration, e2e", <ModelBadge model="Sonnet" />, "Translates spec test cases to working tests"],
              ["Code review assistance", <ModelBadge model="Sonnet" />, "Pattern matching, bug detection, style checks"],
              ["SQL migration generation", <ModelBadge model="Sonnet" />, "Precise DDL from ERD specs"],
              ["API documentation generation", <ModelBadge model="Sonnet" />, "Structured output from spec definitions"],
              ["Boilerplate scaffolding (CRUD, config)", <ModelBadge model="Haiku" />, "Repetitive, pattern-based, speed matters"],
              ["Formatting & linting fixes", <ModelBadge model="Haiku" />, "Mechanical, no reasoning needed"],
              ["Commit message generation", <ModelBadge model="Haiku" />, "Simple structured text from diffs"],
              ["ENV / config file generation", <ModelBadge model="Haiku" />, "Template filling, no creativity needed"],
              ["README & changelog updates", <ModelBadge model="Haiku" />, "Summarization of known changes"],
            ].map((row, i) => (
              <TableRow key={i} cells={row} />
            ))}
          </tbody>
        </table>
      </SectionBlock>

      <SectionBlock title="// COST-EFFICIENCY RULE" accent="#10b981">
        <p style={{ margin: 0, fontSize: "12px" }}>
          <strong style={{ color: "#c9d1d9" }}>The 80/15/5 rule:</strong> ~80% of token spend should be on Sonnet
          (implementation), ~15% on Opus (decisions & review), ~5% on Haiku (scaffolding). If Opus spend exceeds 25%,
          you're likely using it for tasks Sonnet handles well. If Haiku spend exceeds 10%, you're likely
          over-automating trivial tasks.
        </p>
      </SectionBlock>
    </div>
  );
}
