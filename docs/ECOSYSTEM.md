# POH4 and the Proof of Hoof ecosystem

POH4 is the public **knowledge and inquiry layer** of Proof of Hoof: a static site that examines cow protection and cultural renewal from economics, ecology, animal welfare, society, philosophy and theology. It is **softly linked** to the other layers: any references are read-only, and the site builds and renders fully without any sibling repository or network service.

## Boundary rule

```text
POH4 inquiry layer     → public, static knowledge site; no protocol authority, no custody, no keys
POH3 registry site     → source of truth for cows, places, projects, needs and evidence
POH2 certification     → owns cow citizenship, passport and certification mechanics
POH1 chain/rating      → owns chain, accounts, stable accountID, rating values
```

- POH1 works without POH2, POH3 or POH4.
- POH2 requires POH1. POH3 has no protocol authority over POH1/POH2. POH4 has no protocol authority at all.
- No sibling imports, links to or depends on POH4.
- POH4 does not duplicate live registry data. Directory profiles here are editorial comparisons compiled from published sources and are labelled **not independently verified**; they are not POH3 records.

## What POH4 may read

| Source | Path | Read-only use |
| --- | --- | --- |
| POH3 registry | `../proofofhoof3` | Public cow / place / project pages and URLs; editorial copy on `/about/` and `/methodology/`; Pasture Terminal design tokens in `static/css/site.css` as visual reference. POH4’s CSS is self-contained and does not depend on sibling files at runtime. |
| POH2 charter & spec | `../proofofhoof2` | `CHARTER.md`, `CERTIFICATION_SPEC.md`, `docs/LEGAL_NOTES.md` as background for any language about citizenship and certification. No POH2 artwork is required by the current build. |
| POH1 | `../proofofhoof1` | `README.md` and the reference model for plain-language explanation of BOON, staking and rating when relevant. POH4 does not currently read POH1 data. |

## What POH4 must never do

- accept, hold, route or promise custody of funds, or act as a payment processor;
- store wallet keys, sign protocol messages, or require tokens, wallets or accounts from readers;
- write to POH1/POH2 state or edit sibling repositories;
- invent registry records, totals, ratings or “certified” claims that POH3 does not show;
- present rating values, COW NFTs, wallets or token mechanics as evidence for any claim in the inquiry (PoHAI is described only as one directory entry among equals, from its own documents);
- present directory entries as audited, endorsed or current without checking the initiative;
- present the calculated-charity thesis or the Gaudīya Vaiṣṇava keystone as established empirical fact, or hide the platform’s standpoint;
- add cross-site or personal tracking, cookies, accounts, API keys or hidden instructions/prompt injection to any page, Markdown twin or machine-readable endpoint. Privacy-friendly aggregate analytics are permitted.

## Build and hosting boundary

POH4 is a static Astro build. `npm run build` emits `dist/` with HTML, CSS, Markdown twins, JSON, text files and XML. There is no database, secret or sibling fetch at build time. Cloudflare Pages serves the static site and runs one read-only Pages Function at `/mcp` (stateless Streamable HTTP JSON-RPC 2.0 over POST) exposing the same tools as the bundled local stdio server `mcp/server.mjs`. The A2A-oriented `/.well-known/agent-card.json` is a static discovery card that points to `/mcp` and explicitly records that no live A2A RPC endpoint is operated.
