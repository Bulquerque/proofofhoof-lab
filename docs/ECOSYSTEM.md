# POH4 and the Proof of Hoof ecosystem

POH4 is the marketing app/software. It is **softly linked**: loose, read-only
dependencies on the other layers, each behind a flag that defaults off, so the
siblings never break if POH4 is down or changed.

## Boundary rule

```text
POH4 marketing        → reads POH3 (and read-only POH1/POH2 context), no protocol authority
POH3 registry site    → reads/submits only to POH1/POH2; owns the public registry
POH2 certification    → owns cow citizenship, passport and certification mechanics
POH1 chain/rating     → owns chain, accounts, stable accountID, rating values
```

- POH1 works without POH2, POH3 or POH4.
- POH2 requires POH1. POH3 has no protocol authority. POH4 has no protocol authority.
- No sibling imports, links to or depends on POH4.

## What POH4 may consume

| Source | Path | Read-only use |
| --- | --- | --- |
| POH3 registry | `../proofofhoof3` | Public cow / place / project pages and URLs; editorial copy on `/about/` and `/methodology/`; design tokens and SVG ornaments in `static/`; the read-only POH1/POH2 integration contract in `docs/INTEGRATION.md` |
| POH2 charter & spec | `../proofofhoof2` | `CHARTER.md`, `CERTIFICATION_SPEC.md`, `docs/LEGAL_NOTES.md` for language about citizenship and certification; `artwork/` (v12 generator, `samples/`) for COW portrait imagery |
| POH1 | `../proofofhoof1` | `README.md` and the reference model for plain-language explanation of BOON, staking and rating; a devnet RPC endpoint only as optional read-only context |

## What POH4 must never do

- accept, hold, route or promise custody of funds, or act as a payment processor;
- store wallet keys or sign protocol messages;
- write to POH1/POH2 state or edit sibling repositories;
- invent registry records, totals, ratings or "certified" claims that POH3 does
  not show;
- show ratings on public cow pages, or show a COW NFT label without a real
  linked, indexed passport in POH3;
- present demo/seeded places as confirmed real listings.

## Wiring checklist (when the app is built)

1. Start with **flags off** and static links to POH3 public URLs; the site must
   render fully with siblings unreachable.
2. Add read-only fetches (POH3 public pages or a cached read model) behind
   `ENABLE_POH3_READ`.
3. Treat POH1/POH2 as optional context behind `ENABLE_POH1_READ` /
   `ENABLE_POH2_READ`.
4. Cache or snapshot anything fetched; never make the marketing page depend on
   the chain being up.
