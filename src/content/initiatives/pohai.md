---
name: "Proof of a Hoof (PoHAI)"
shortName: "PoHAI"
location: "Born-digital project in the Proof of Hoof ecosystem (no single physical base)"
country: "International / online"
founded: "2026 (MVP)"
tradition: "Secular technology project; not a religious organisation"
kind: "technology"
philosophy: "A blockchain-based cow-record and reputation system: each cow gets an on-chain record, and reputation (Stasis) is earned through community staking, attestation and care work rather than bought. It aims to make real-world care, funding needs and attestations legible through bonded testimony."
funding: "Crypto-economic design: bonded reputation, a charitable GeneralPool with an automatic care round, per-cow care pools, escrowed charitable causes, and 'Rajas' action credits. The MVP is described as running first on an EVM testnet; it depends on participants, token/credit design and operator-run dispute resolution."
lifelong: "No direct animal-care policy. The protocol records real-world facts about identified cows — including care, sale, death and funding needs — so that external carers and attestors can document whether an animal is protected. Lifelong care would depend on the humans and institutions using it, not on the software."
verifiability: "Smart-contract rules and tests are open to inspection in principle; the MVP README describes 131 tests and an off-chain discussion server. However, claims about the real world enter through staked attestation by participants, and disputes are resolved by the pilot operator in the MVP. This is a design for verifiability, not an independent verification of any cow's care."
contribute: "Developers, attestors and researchers can engage with the PoHAI project through the Proof of Hoof repositories and community channels."
culturalRole: "An experimental attempt to make cow care and charitable funding legible and accountable through public cryptographic records; a test of whether technology can support trust in cow-care networks without centralising it."
statusNote: "Compiled from the PoHAI MVP README (local project document, consulted 2026) and Proof of Hoof ecosystem documentation. This is a self-description, not an independent audit. Listed as one entry among equals; inclusion is not endorsement, and no tokens, wallets, NFTs or ratings from this project are used elsewhere on this site as evidence."
sources:
  - "Proof of a Hoof — MVP README (contracts, Stasis, Attestation, GeneralPool, HerdCouncil, tests)"
order: 11
---

## What it does — as described by its makers

PoHAI is a blockchain application (an EVM testnet MVP) that gives cows on-chain records. Its README describes six Solidity contracts, an off-chain discussion server and a web frontend. Key mechanisms include:

- **Stasis** — a non-transferable reputation score that cannot be bought; gains are capped and losses uncapped.
- **Cow records** — permissionless minting of cow NFTs with two independent facts, `verified` and `deceased`, set by executed claims.
- **Attestation** — staked testimony about real-world events (care, revenue, sale, death, funding need, labour), with a quorum.
- **GeneralPool** — action credits, a charitable care pool, escrowed causes, an automatic care round weighted by rating and attested need, and a movement cycle.
- **HerdCouncil** — reputation-weighted proposals per herd.

## How it relates to this inquiry

PoHAI addresses one of the platform's open problems: [how to verify a goshala's claims](/frontier/#F-006) and make funding accountable. It is a **technology intervention** — experimental, not an established solution. It does not itself care for cows; its value depends on whether real carers, donors and attestors use it honestly and whether its incentives resist gaming. Its own README places money and rating in separate fields and describes disputes as resolved by the pilot operator at MVP stage.

## Caveats and honest comparison

- **Self-described, not audited.** Every statement here comes from the project's own documentation. No independent security audit, field deployment or welfare outcome is claimed.
- **No tokens for readers, no wallets needed here.** This site does not ask readers to use PoHAI, buy anything or connect a wallet. PoHAI is listed under the same directory fields as every other initiative.
- **Not a religious or care institution.** Unlike goshalas, it has no herd, no lifelong-care policy and no stand-alone cultural philosophy. Its cultural role is experimental.
- **What it would need to prove:** real-world use by carers, truthful attestation under adversarial conditions, protection of animals and workers from gamified incentives, and transparent governance beyond the operator.

*See [Frontier F-006](/frontier/#F-006), [Claim C-011](/evidence/#C-011), and [For agents](/for-agents/) for how to red-team technology claims.*
