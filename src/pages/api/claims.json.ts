import type { APIRoute } from 'astro';
import { CLAIMS } from '../../data/claims';
import { CLAIM_RELATED } from '../../data/crossrefs';
import { siteBase } from '../../lib/content';

export const GET: APIRoute = ({ site }) => {
  const base = siteBase(site);
  const claims = CLAIMS.map((c) => ({
    ...c,
    related: (CLAIM_RELATED[c.id] ?? []).map((l) => ({ ...l, url: new URL(l.href, base).href })),
    url: new URL(`/evidence/#${c.id}`, base).href,
    page_url: new URL(c.page, base).href,
    sources_url: c.sources.map((s) => new URL(`/sources/#${s}`, base).href),
  }));
  return new Response(
    JSON.stringify(
      {
        generated: '2026-12-31',
        license: 'CC BY 4.0',
        note: 'Confidence is the platform’s reading of the cited evidence, not a formal systematic review. Historical figures from Valpey 2020 are 2010s snapshots.',
        count: claims.length,
        claims,
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
};
