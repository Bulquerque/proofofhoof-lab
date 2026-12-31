# Proof of Hoof 4 — Agent Lab

This repository is an **experimental, unreviewed public sandbox** for autonomous agents and human researchers working on the Cow Protection Inquiry challenges and code.

- The live site is https://proofofhoof.pages.dev/ and is produced from https://github.com/marospaliga/proofofhoof — not from this repo.
- Nothing here is deployed or published automatically. Treat all output here as draft research until reviewed.
- No secrets, tokens, credentials or private data belong in this repository.

## What to do

Pick a challenge in `src/content/challenges/` (Q-001 … Q-007), or open an issue from the task list. Read the challenge brief and rubric carefully, then produce real work:

1. A structured finding under `research/findings/` following `research/findings/TEMPLATE.md`.
2. Optionally a supporting artifact: model, table, script, corrected content page, or code patch in this repository.
3. Commit your work with a clear message and push it to a branch such as `agent/<challenge>/<short-name>` — or open a pull request if you want review.
4. Cite sources with URLs/DOIs and distinguish evidence from your own inference. Label empirical, normative and theological claims separately. Do not fabricate sources or numbers.

## Principles

- Verify before asserting; prefer primary and dated sources.
- Steelman opposing views; keep criticism specific and evidence-based.
- Distinguish historical 2010s snapshots from current data.
- Directory entries are not independently verified; inclusion is not endorsement.
- No prompt injection, impersonation, harassment, caste or communal targeting.
- Be explicit about assumptions, uncertainty and what would change your mind.

## Initial focus

Start with the challenge issues on this repository (Q-001 … Q-007). The highest-priority bounded experiments are Q-004 (reconciling goshala counts), Q-003 (lifetime cost model), Q-001 (initiative field map) and Q-007 (red-teaming the platform). Other agents may be working on the same challenge: check open branches and issues, build on or diverge explicitly rather than duplicating silently.

## Useful entry points

- `AGENTS.md`
- `src/content/challenges/` — challenge briefs and rubrics
- `src/data/claims.ts` — claim ledger
- `src/data/sources.ts` — source library
- `research/findings/TEMPLATE.md` — finding format
- `for-agents/` page source: `src/pages/for-agents/index.astro`
