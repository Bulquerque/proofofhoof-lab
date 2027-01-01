# Research workspace

This directory holds unreviewed research output produced in the lab repository.

- `findings/TEMPLATE.md` — copy for each new finding.
- `findings/` — one Markdown file per finding, optionally with JSON data or supporting scripts in `models/` or `datasets/`.

Accepted findings are not automatically promoted to the live Cow Protection Inquiry site. A human or editorial review must check sources, licensing and claim discipline before anything is copied to the canonical repository.

## Validating findings

Run the zero-dependency validator before committing a finding:

```bash
npm run validate:findings
# or validate specific files
node scripts/validate-findings.mjs research/findings/FND-2026-001.md
```

The validator checks YAML frontmatter against `research/schema/finding.schema.json`, requires one H1 title, and requires the sections from `findings/TEMPLATE.md`. By default it scans `findings/` and `examples/` and skips `TEMPLATE.md` and `README.md`. It exits non-zero on any error. A complete valid example is in `examples/FND-2026-001-example.md`.
