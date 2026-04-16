# Contributing

Thank you for considering contributing to Spec-Driven Development! This repo exists to be a reference for teams adopting SDD, so contributions that improve clarity, add real-world examples, or extend the methodology are especially welcome.

## What we welcome

### Excellent fits
- **Example projects** in `/examples` — real or realistic PRDs, ERDs, RFCs, and specs for different domains
- **Translations** of templates and guides into other languages
- **Tooling** that enforces SDD (linters, CI checks, spec validators)
- **Improvements to the AI model assignment matrix** as models evolve
- **Case studies** of teams using SDD in the wild

### Generally good fits
- **Clarifications and typo fixes** in documentation
- **Additional sections** in the interactive app (covered real SDD needs not yet addressed)
- **Alternative template variants** for specific use cases (e.g., PRD for internal tools vs. public products)

### Probably not a fit
- Adding heavy dependencies to the interactive app (we want it to stay lightweight)
- Opinionated prescriptions that conflict with the "one clear way" philosophy of the repo
- Tool integrations that tie SDD to a specific vendor

## Workflow

1. **Open an issue first** for non-trivial changes. This saves you from writing a PR that doesn't match the direction.
2. **Fork** and create a branch named `feat/your-change` or `docs/your-change`.
3. **Make your change.** Keep PRs focused — one topic per PR.
4. **Run locally** to verify (`npm run dev` and `npm run lint`).
5. **Open a PR** with a clear description: what, why, how tested.

## Style guide

### Documentation
- Write in second person ("you") or imperative ("write tests," not "one writes tests")
- Prefer concrete examples over abstract principles
- Tables and checklists beat prose for reference material
- No emoji in headings; sparingly elsewhere

### Code (the interactive app)
- Keep components small and focused
- Don't add dependencies without discussion
- Match the existing dark-mode aesthetic — JetBrains Mono for headings, monochrome with accent colors
- Use inline styles to keep the repo dependency-free

### Templates
- Every template field should have a reason for existing
- Prefer "required sections" over "optional sections" — if it's optional, it gets skipped
- Include worked examples in template comments where useful

## Code of conduct

Be kind, be specific, be constructive. Disagree with ideas, not people. We're all trying to help the same community ship better software.

## License

By contributing, you agree that your contributions are licensed under the MIT License (same as the repo).
