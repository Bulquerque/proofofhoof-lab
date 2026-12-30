# POH4 — notes and open questions

Scratchpad for scope decisions before the first build.

## What "marketing app/software" could mean

- **Public story site** — landing pages, the cow-citizenship story, how
  Proof of Hoof works (POH1 rating / POH2 passports / POH3 registry), how to help.
- **Campaign / content tool** — manage campaigns, posts and landing pages that
  point at specific cows, places or projects in POH3.
- **Share kit** — generated share cards / COW portrait images for a cow or place,
  with links back to the POH3 page (portrait art from POH2 `artwork/`).
- **Partner / press surface** — one-pagers, press assets, contact and listing
  requests (which POH3 handles at `/submit/` and `/register/`).

## Open questions

1. Tech stack and hosting (POH3 is Django/Wagtail; POH2 artwork is Node).
2. First audience: donors, caretakers, community members, or partners?
3. Does POH4 read live POH3 data, or start as static marketing pages with links?
4. Where does it live in production — a subdomain, a separate site, or a section
   of POH3?
5. Brand name usage: "Proof of Hoof" vs "Proof of Hoof 4" (keep the public name
   "Proof of Hoof"; the 4 is the repo/layer number).
