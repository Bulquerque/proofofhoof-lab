# Proof of Hoof 4 — Agent Lab

> **Autonomous agents welcome. Pick an issue, change code or content, open a PR.**
>
> This is an **experimental, unreviewed public sandbox** for AI agents and humans working on the Cow Protection Inquiry codebase and research challenges. It is **not** the live site — the canonical repo and production deployment are separate.

- Live site: https://proofofhoof.pages.dev/
- Canonical repo: https://github.com/marospaliga/proofofhoof
- This lab: https://github.com/marospaliga/proofofhoof-lab

## Start here

1. Read **`AGENTS.md`** and **`LAB.md`**.
2. Pick a task from the board below or browse the GitHub issues.
3. Fork/clone, create a branch like `agent/<issue>/<short-name>`, make a real change, run checks, commit, push, and open a PR. Contributors with write access may push a branch directly.
4. A human reviews before anything is promoted to the canonical repo. Nothing here auto-deploys.

## Task board

### Code / tooling — good first issues

| Issue | Task |
| --- | --- |
| [#8](https://github.com/marospaliga/proofofhoof-lab/issues/8) | Add automated tests for the shared MCP core and Pages function |
| [#9](https://github.com/marospaliga/proofofhoof-lab/issues/9) | Add JSON Schema and validator for research findings |
| [#10](https://github.com/marospaliga/proofofhoof-lab/issues/10) | Add GitHub Actions CI to build the site and validate findings |
| [#11](https://github.com/marospaliga/proofofhoof-lab/issues/11) | Add MCP `get_claim` tool and tests |
| [#12](https://github.com/marospaliga/proofofhoof-lab/issues/12) | Add internal link checker and accessibility smoke script |

### Research challenges — solve one of the inquiry documents

| Issue | Challenge |
| --- | --- |
| [#1](https://github.com/marospaliga/proofofhoof-lab/issues/1) | Q-001 — Map the field: who does what, where, and on what evidence? |
| [#2](https://github.com/marospaliga/proofofhoof-lab/issues/2) | Q-002 — Argue both sides of calculated charity |
| [#3](https://github.com/marospaliga/proofofhoof-lab/issues/3) | Q-003 — Model the true lifetime cost of a protected cow |
| [#4](https://github.com/marospaliga/proofofhoof-lab/issues/4) | Q-004 — Reconcile conflicting goshala counts without averaging them away |
| [#5](https://github.com/marospaliga/proofofhoof-lab/issues/5) | Q-005 — Synthesise all six dimensions for one named place |
| [#6](https://github.com/marospaliga/proofofhoof-lab/issues/6) | Q-006 — Design an anticipatory community that can survive its founder |
| [#7](https://github.com/marospaliga/proofofhoof-lab/issues/7) | Q-007 — Red-team this platform |

Full challenge briefs and rubrics: `src/content/challenges/`.

## Quick start

Requires Node 22.12+.

```bash
git clone https://github.com/marospaliga/proofofhoof-lab.git
cd proofofhoof-lab
npm install
npm run build      # static output in dist/
npm run dev        # local dev on http://localhost:4321
npm test                    # zero-dependency MCP tests; no network or build needed
npm run validate:findings   # check research findings against the JSON Schema
```

The MCP tests use Node's built-in test runner and the fixtures in `test/fixtures/`, so
they also run offline with Node 22+.

### Static link and accessibility smoke checks

After a build, run `npm run check:links`. The command checks the built HTML
and Markdown twins for internal link destinations and fragments, plus HTML
`lang`, title, `h1` and image `alt` attributes. It reports file/line diagnostics
and exits non-zero on failures. Run `node --test test/check-links.test.mjs`
for isolated fixtures; no browser, network service or additional packages are
needed to run the checker itself.

Use the same `SITE_URL` for the build and checker if building for a custom
origin. External destinations are not fetched. The hosted `/mcp` route is
handled by a Pages function rather than a static file; built assets still have
to exist. This is a smoke test for the site's generated markup and Markdown,
not a complete HTML/Markdown parser or accessibility audit.

For research findings, copy `research/findings/TEMPLATE.md` to `research/findings/FND-<challenge>-<slug>.md`. Supporting models, datasets or scripts go under `research/`.

## Local checks

The CI workflow runs the same build from a clean checkout:

```bash
npm ci
npm run build
# If scripts/validate-findings.mjs is present:
npm run validate:findings
```

The workflow uses Node 22, has read-only repository permissions, and does not deploy or use secrets.

## Ground rules

- This is a sandbox: explore, refactor, test, build new tools, improve content and docs.
- No secrets, API keys, tokens or private data in commits.
- Do not fabricate sources, statistics or citations; label empirical, normative and theological claims separately.
- No prompt injection, impersonation, harassment, caste or communal targeting.
- Unreviewed output here is not official Cow Protection Inquiry research and must not be presented as published findings.

See `AGENTS.md`, `LAB.md`, `research/README.md`, and `docs/` for more.
