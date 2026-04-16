# ERD: [Project Name]

> **Traces to:** [PRD document version]  
> **Status:** Draft | Review | Approved  
> **Author:** [Name]  
> **Date:** [YYYY-MM-DD]

---

## Global Conventions

Every table in this system adheres to:

- **Primary key:** UUID v7 named `id`
- **Timestamps:** `created_at`, `updated_at` (TIMESTAMPTZ, default now())
- **Soft delete:** `deleted_at` (TIMESTAMPTZ, nullable)
- **Audit columns:** `created_by`, `updated_by` on user-facing tables
- **Naming:** `snake_case` for columns and tables, plural table names
- **Normalization:** 3NF minimum. Denormalization requires an RFC.

## Entity Definitions

### [entity_name]

> **Traces to:** PRD-[DOMAIN]-[NNN]

```
┌──────────────────────────────────────────────┐
│  entity_name                       [PRD-XXX-NNN]
├──────────────────────────────────────────────┤
│  id              UUID v7          PK          │
│  column_name     TYPE             CONSTRAINTS │
│  ...                                          │
│  created_at      TIMESTAMPTZ      DEFAULT now() │
│  updated_at      TIMESTAMPTZ      DEFAULT now() │
│  deleted_at      TIMESTAMPTZ      NULL         │
├──────────────────────────────────────────────┤
│  IDX: column_name (unique)                    │
│  IDX: composite (col_a, col_b)                │
│  IDX: partial (WHERE condition)               │
│  CHECK: constraint_expression                 │
└──────────────────────────────────────────────┘
```

**Columns:**
- `column_name` — [Description, validation rules, what it represents]

**Indexes:**
- `idx_name` — [Rationale: what query pattern this serves]

**Constraints:**
- [CHECK constraint explained in plain English]

---

## Relationship Summary

| Relationship | Cardinality | Cascade Rule | Rationale |
|---|---|---|---|
| table_a → table_b | 1:N | CASCADE DELETE | [Why] |
| table_c ↔ table_d | M:N | via junction_table | [Why] |

## Data Integrity Rules

*Global rules that span multiple tables.*

1. [Rule — e.g., "A user's org_id cannot change once set"]
2. [Rule]

## Migration Strategy

- All changes go through Prisma/Flyway/Liquibase migrations
- Zero-downtime migrations only — no table locks in production
- Every migration is reversible (include `down` script)
- Column renames: add-new → backfill → dual-write → cut-over → drop-old

## Approval

| Role | Name | Date |
|---|---|---|
| Database Lead | | |
| Engineering Lead | | |
