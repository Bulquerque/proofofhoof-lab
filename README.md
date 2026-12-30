# Proof of Hoof 4 — Marketing App

POH4 is the **marketing layer** of Proof of Hoof: the public-facing app/software
that tells the story of the cow-care registry and brings people in — to read about
cows and places, to follow the work, and to support it through the paths POH3
already publishes.

It is **soft-linked** to the rest of the family: it reads from the other
repositories, never writes to them, and holds no protocol authority.

```text
POH1 chain / rating   → owns the chain, accounts, BOON and rating
POH2 certification    → owns cow citizenship, COW passports and certification
POH3 registry site    → public cow-care registry: cows, places, projects, donations
POH4 marketing app    → reads POH3/POH1/POH2 (read-only); tells the story; no custody
```

## Status

Scaffold only. The stack and first screens are the next decision.

## Soft links to the other repositories

[`links/`](links/) holds relative symlinks for convenience when working locally:

| Link | Points to | Used for |
| --- | --- | --- |
| `links/pohofhoof1` | `../../proofofhoof1` | POH1 spec, chain config, read-only rating context |
| `links/pohofhoof2` | `../../proofofhoof2` | Cow Citizenship Charter, certification spec, COW portrait artwork (`artwork/`) |
| `links/pohofhoof3` | `../../proofofhoof3` | Public registry pages, data model, design system (`static/`) |

These are read-only references. POH4 must not edit sibling repositories, and
nothing in the siblings depends on POH4.

- [`docs/ECOSYSTEM.md`](docs/ECOSYSTEM.md) — what POH4 may read from each layer,
  and the boundaries it must respect.
- [`.env.example`](.env.example) — read-only connection settings, all flags off
  by default.
- [`docs/NOTES.md`](docs/NOTES.md) — open questions and candidate scope for the
  marketing app.

## Ground rules inherited from the family

- **No custody, no keys.** POH4 never accepts, holds or forwards money and never
  stores wallet keys. Donations stay on the places' own published channels and are
  recorded in POH3.
- **POH3 is the source of truth** for cow, place, project, need and evidence
  records. POH4 links out to POH3 pages rather than duplicating registry data.
- **COW NFT** is shown only when POH3 shows a real linked, indexed passport.
- Public amounts are **US dollars** only.
- Visual language: Pasture Terminal — cream paper, ink-green rules, monospace
  metadata, warm serif headlines, grass/hoofprint ornaments (see
  `links/pohofhoof3/static/css/site.css`).
