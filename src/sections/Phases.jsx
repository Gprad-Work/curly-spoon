import { SectionBlock, Tag, ModelBadge } from "../components/ui.jsx";

const PHASES = [
  {
    phase: "PHASE 0 — DISCOVERY",
    duration: "Week 1",
    accent: "#7c3aed",
    model: "Opus",
    tasks: [
      "Stakeholder interviews & pain point inventory",
      "Competitive analysis & market positioning",
      "Define user personas (primary, secondary, edge)",
      "Draft success metrics & KPI targets",
      "Identify regulatory / compliance constraints",
    ],
    gate: "Stakeholder sign-off on problem statement & personas",
  },
  {
    phase: "PHASE 1 — PRD",
    duration: "Week 2",
    accent: "#8b5cf6",
    model: "Opus",
    tasks: [
      "Write full PRD with requirement IDs",
      "Define scope boundaries (in/out/future)",
      "Map user journeys for each persona",
      "List non-functional requirements (perf, a11y, i18n)",
      "PRD review cycle (2 rounds max)",
    ],
    gate: "PRD approved by product + engineering leads",
  },
  {
    phase: "PHASE 2 — ERD + RFC",
    duration: "Weeks 3–4",
    accent: "#3b82f6",
    model: "Opus + Sonnet",
    tasks: [
      "Design ERD from approved PRD requirements",
      "Write RFC-001 through RFC-008 (or as needed)",
      "Peer review all RFCs (min 2 reviewers)",
      "Generate migration scripts from ERD (Sonnet)",
      "Create Mermaid diagrams for visual review (Sonnet)",
    ],
    gate: "All RFCs approved. ERD signed off by DB lead.",
  },
  {
    phase: "PHASE 3 — TECH SPECS",
    duration: "Weeks 5–6",
    accent: "#10b981",
    model: "Sonnet + Opus (review)",
    tasks: [
      "Write SPEC for every endpoint / feature",
      "Define TypeScript interfaces for all DTOs",
      "Write Zod validation schemas per spec",
      "Map test cases per spec (happy + failure)",
      "Opus security review of all specs",
      "Spec review cycle (2 rounds max)",
    ],
    gate: "All SPECs approved. Test plan signed off.",
  },
  {
    phase: "PHASE 4 — IMPLEMENTATION",
    duration: "Weeks 7–12",
    accent: "#f59e0b",
    model: "Sonnet + Haiku",
    tasks: [
      "Sprint 1: Auth + user management (SPEC-AUTH-*)",
      "Sprint 2: Core domain features (SPEC-CORE-*)",
      "Sprint 3: Integrations + payments (SPEC-INT-*)",
      "Sprint 4: Admin, analytics, polish (SPEC-ADMIN-*)",
      "Continuous: PR reviews, test coverage, CI green",
      "Haiku: scaffolding, config, boilerplate as needed",
    ],
    gate: "All SPECs implemented. 80%+ test coverage. CI green.",
  },
  {
    phase: "PHASE 5 — QA + LAUNCH",
    duration: "Weeks 13–14",
    accent: "#ef4444",
    model: "Sonnet + Opus (audit)",
    tasks: [
      "Full regression test suite pass",
      "Security audit — OWASP Top 10 checklist",
      "Performance testing — load + stress",
      "Accessibility audit — WCAG 2.1 AA",
      "Opus: Final architecture review & risk assessment",
      "Staging deploy → smoke tests → prod deploy",
    ],
    gate: "All audits pass. Prod deployed. Monitoring active.",
  },
];

export default function PhasesSection() {
  return (
    <div>
      {PHASES.map((phase, i) => (
        <SectionBlock key={i} title={"// " + phase.phase} accent={phase.accent}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "12px",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >
            <Tag color={phase.accent}>{phase.duration}</Tag>
            <ModelBadge model={phase.model.split(" ")[0]} />
          </div>
          {phase.tasks.map((task, j) => (
            <div
              key={j}
              style={{
                fontSize: "12px",
                lineHeight: 1.8,
                paddingLeft: "14px",
                borderLeft: "2px solid " + phase.accent + "40",
                marginBottom: "2px",
              }}
            >
              {task}
            </div>
          ))}
          <div
            style={{
              marginTop: "14px",
              padding: "8px 12px",
              background: "#161b22",
              borderRadius: "4px",
              fontSize: "11px",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            <span style={{ color: phase.accent, fontWeight: 700 }}>GATE:</span>{" "}
            <span style={{ color: "#c9d1d9" }}>{phase.gate}</span>
          </div>
        </SectionBlock>
      ))}
    </div>
  );
}
