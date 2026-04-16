# Examples

Worked examples of SDD applied to real projects. Each example is a complete set of deliverables (PRD, ERD, RFC, Specs) that you can read end-to-end to see how the methodology works in practice.

## Contributing an example

We welcome complete example projects. To contribute:

1. Create a new folder: `/examples/your-project-name/`
2. Include:
   - `README.md` — overview of the example and what it demonstrates
   - `prd/PRD.md` — the full PRD
   - `erd/ERD.md` — the entity relationship design
   - `rfc/RFC-001.md`, `RFC-002.md`, ... — the architecture RFCs
   - `specs/SPEC-*.md` — at least 3 tech specs
3. Follow the templates in `/templates`
4. Submit a PR — see [CONTRIBUTING.md](../CONTRIBUTING.md)

## Planned examples

If you'd like to contribute one of these, open an issue to claim it:

- **E-commerce backend** — typical SaaS with auth, catalog, checkout
- **File-sharing platform** ("Project Drop") — uploads, sharing, real-time
- **Internal tool** — admin dashboard with RBAC and audit logs
- **Public API service** — versioning, rate limits, API keys
- **Real-time collaborative editor** — CRDTs, presence, conflict resolution
