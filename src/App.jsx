import { useState } from "react";
import OverviewSection from "./sections/Overview.jsx";
import HandoffSection from "./sections/Handoff.jsx";
import PRDSection from "./sections/PRD.jsx";
import ERDSection from "./sections/ERD.jsx";
import RFCSection from "./sections/RFC.jsx";
import SpecsSection from "./sections/Specs.jsx";
import SecuritySection from "./sections/Security.jsx";
import ModelsSection from "./sections/Models.jsx";
import PhasesSection from "./sections/Phases.jsx";

const SECTIONS = [
  { id: "overview", title: "Project Overview", icon: "◉", Component: OverviewSection },
  { id: "handoff", title: "Handoff Protocol", icon: "⇄", Component: HandoffSection },
  { id: "prd", title: "PRD — Product Requirements", icon: "◈", Component: PRDSection },
  { id: "erd", title: "ERD — Entity Relationship Design", icon: "◇", Component: ERDSection },
  { id: "rfc", title: "RFC — Architecture & Decisions", icon: "△", Component: RFCSection },
  { id: "specs", title: "Technical Specs", icon: "□", Component: SpecsSection },
  { id: "security", title: "Security & Best Practices", icon: "◆", Component: SecuritySection },
  { id: "models", title: "AI Model Assignment Matrix", icon: "⬡", Component: ModelsSection },
  { id: "phases", title: "Delivery Phases & Milestones", icon: "▹", Component: PhasesSection },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("overview");
  const Active = SECTIONS.find((s) => s.id === activeSection).Component;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#010409",
        color: "#e6edf3",
        fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif",
      }}
    >
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet" />

      {/* Header */}
      <div
        style={{
          padding: "32px 32px 24px",
          borderBottom: "1px solid #21262d",
          background: "linear-gradient(180deg, #0d1117 0%, #010409 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "6px", flexWrap: "wrap" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "22px",
              fontWeight: 800,
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "-0.02em",
              color: "#e6edf3",
            }}
          >
            SPEC-DRIVEN DEV
          </h1>
          <span
            style={{
              fontSize: "10px",
              fontWeight: 700,
              color: "#3b82f6",
              background: "#0a1628",
              padding: "3px 10px",
              borderRadius: "4px",
              border: "1px solid #1d4ed8",
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "0.1em",
            }}
          >
            GOLD STANDARD v1.0
          </span>
        </div>
        <p
          style={{
            margin: 0,
            fontSize: "12px",
            color: "#484f58",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          PRD → ERD → RFC → Specs → Code — nothing ships without a spec.
        </p>
      </div>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "4px",
          padding: "12px 32px",
          borderBottom: "1px solid #21262d",
          background: "#0d1117",
        }}
      >
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            style={{
              padding: "8px 14px",
              background: activeSection === s.id ? "#161b22" : "transparent",
              border: activeSection === s.id ? "1px solid #30363d" : "1px solid transparent",
              borderRadius: "6px",
              color: activeSection === s.id ? "#e6edf3" : "#484f58",
              fontSize: "11px",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "0.02em",
              transition: "all 0.15s ease",
            }}
          >
            <span style={{ marginRight: "6px", opacity: 0.6 }}>{s.icon}</span>
            {s.title}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "28px 32px", maxWidth: "960px" }}>
        <Active />
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "20px 32px",
          borderTop: "1px solid #21262d",
          color: "#30363d",
          fontSize: "10px",
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: "0.05em",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <span>SPEC-DRIVEN DEVELOPMENT — EVERY LINE OF CODE TRACES TO A SPEC</span>
        <span>MIT LICENSE — CONTRIBUTIONS WELCOME</span>
      </div>
    </div>
  );
}
