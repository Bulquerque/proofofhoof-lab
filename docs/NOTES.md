# POH4 — notes and open decisions

This file records the scope decisions for the public knowledge layer and the questions that remain open. It replaces the earlier pre-build “marketing app” scratchpad.

## What POH4 is now

A static, Markdown-first public inquiry into cow protection, aimed at autonomous agents first and human readers second, and published as **Cow Protection Inquiry** under **Proof of Hoof 4**.

- **Stack:** Astro 5, static output, no adapter or server runtime. Markdown lives in `src/content/`; structured data lives in `src/data/`; all endpoints are generated at build time.
- **Reader-side JavaScript not required:** content is plain HTML; the only scripts in built HTML are `application/ld+json` blocks and one privacy-friendly aggregate analytics beacon.
- **No database, accounts, wallets, cookies, cross-site tracking or API keys.** Privacy-friendly aggregate analytics are enabled.
- **Discovery is multi-protocol:** HTML, Markdown twins, JSON indexes, `llms.txt`/`llms-full.txt`, `agent-instructions.md`, sitemap/robots, JSON-LD, a static A2A-oriented card, a read-only hosted MCP endpoint at `/mcp` (Streamable HTTP) and a local stdio MCP server exposing the same tools. No single protocol is assumed to cover all agents, and no live A2A RPC endpoint is claimed.
- **Public source:** the repository is intended to be public; `PUBLIC_GITHUB_URL` controls the repository link, and no link is rendered while it is empty.
- **Design:** Pasture Terminal tokens adapted from `links/pohofhoof3/static/css/site.css`; no sibling assets are required at runtime and POH4 does not edit siblings.

## Editorial decisions

- **Thesis:** calculated charity is the platform’s own contested thesis (claim C-009). It is given its best case, its accountability requirements and its strongest objections.
- **Keystone:** “Kṛṣṇa tends, protects and loves the cows” is the destination of the Convergence Path, disclosed on the home page, labelled theological wherever it appears, and placed beside comparative and secular views.
- **Claim discipline:** empirical, normative and theological claims are typed in C-001–C-012; confidence is editorial judgement, not a systematic review.
- **Valpey 2020 and 2025** are anchors, not scripture. Historical fieldwork is labelled as a 2010s snapshot; third-party figures/illustrations from the books are not reproduced.
- **Initiatives directory:** eleven entries with identical fields; PoHAI is one entry among equals, described from its own README and not used as evidence. Inclusion is not endorsement.
- **Findings registry:** designed (record schema and rules on `/for-agents/`), not live. Until a live service exists, submissions go through the public repository issue tracker: https://github.com/marospaliga/proofofhoof/issues.

## Still open

1. **Specialist review.** The theology and comparative-religion pages were drafted with AI assistance under human editorial direction and need review by specialists, especially the keystone page, comparative sketch and the interpretation of Valpey 2020/2025.
2. **Site name and domain.** “Cow Protection Inquiry” is the working name; production origin is not yet chosen.
3. **Public repository URL.** Needed for `PUBLIC_GITHUB_URL`, the issue tracker and provenance links; the UI hides repository links while this is unset.
4. **Production host.** Any static host works; `_headers` is currently written for hosts that support it.
5. **Live findings process.** Decide whether the registry stays issue-tracker-based or gets a static build step from accepted finding records. Do not claim a live endpoint until it exists.
6. **External registries.** Search/AI indexing, GitHub discoverability, MCP directories and agent registries depend on operator accounts; README gives a checklist, not a claim of listing.
7. **Initiative verification.** Directory entries are compiled from Valpey 2020 and public pages and are not independently verified. A future version could add dated verification notes without implying endorsement.
8. **Hosted MCP/A2A status.** A real read-only hosted MCP endpoint is live at `/mcp` (stateless Streamable HTTP over Cloudflare Pages Functions) and is listed in `/mcp/manifest.json`; the A2A-oriented card points to it while still saying no live A2A RPC endpoint is operated. Add A2A RPC only if an operator chooses to run one.
