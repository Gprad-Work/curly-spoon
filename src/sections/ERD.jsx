import { SectionBlock, ModelBadge } from "../components/ui.jsx";

export default function ERDSection() {
  return (
    <div>
      <SectionBlock title="// ERD PURPOSE & PRINCIPLES" accent="#10b981">
        <p style={{ margin: "0 0 12px 0" }}>
          The ERD translates PRD requirements into a <strong style={{ color: "#c9d1d9" }}>data model</strong>. Every
          entity traces to a PRD requirement. Every relationship has a documented cardinality and business reason.
        </p>
        {[
          "Normalize to 3NF minimum — denormalize only with a written justification in the RFC",
          "Every table gets: id (UUID v7), created_at, updated_at, deleted_at (soft delete)",
          "Foreign keys are explicit. No implicit relationships via naming convention alone",
          "Indexes are spec'd in the ERD, not discovered in production",
          "Audit columns (created_by, updated_by) on all user-facing tables",
        ].map((rule, i) => (
          <div
            key={i}
            style={{
              marginBottom: "6px",
              paddingLeft: "16px",
              borderLeft: "2px solid #10b981",
              fontSize: "12px",
            }}
          >
            {rule}
          </div>
        ))}
      </SectionBlock>

      <SectionBlock title="// EXAMPLE ERD ENTITY SPEC" accent="#3b82f6">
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
        >{`┌─────────────────────────────────────┐
│  users                    [PRD-AUTH-001]
├─────────────────────────────────────┤
│  id           UUID v7     PK        │
│  email        VARCHAR(255) UNIQUE   │
│  password     VARCHAR(72)  bcrypt   │
│  role         ENUM         NOT NULL │
│  status       ENUM         DEFAULT  │
│  created_at   TIMESTAMPTZ           │
│  updated_at   TIMESTAMPTZ           │
│  deleted_at   TIMESTAMPTZ  NULL     │
├─────────────────────────────────────┤
│  IDX: email (unique)                │
│  IDX: status, role (composite)      │
│  IDX: deleted_at (partial, IS NULL) │
└─────────────────────────────────────┘`}</pre>
      </SectionBlock>

      <SectionBlock title="// AI MODEL USAGE FOR ERD" accent="#f59e0b">
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: "180px" }}>
            <ModelBadge model="Opus" />
            <p style={{ margin: "8px 0 0 0", fontSize: "12px" }}>
              Design entity relationships, cardinality decisions, normalization trade-offs, and cross-domain data flows.
            </p>
          </div>
          <div style={{ flex: 1, minWidth: "180px" }}>
            <ModelBadge model="Sonnet" />
            <p style={{ margin: "8px 0 0 0", fontSize: "12px" }}>
              Generate migration files, write DDL SQL, produce Mermaid/DBML diagrams, and validate constraints.
            </p>
          </div>
        </div>
      </SectionBlock>
    </div>
  );
}
