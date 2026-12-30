import type { APIRoute } from 'astro';
import { SOURCES } from '../../data/sources';
import { siteBase } from '../../lib/content';

export const GET: APIRoute = ({ site }) => {
  const base = siteBase(site);
  return new Response(
    JSON.stringify(
      {
        generated: '2026-12-30',
        license: 'CC BY 4.0 (original annotations); quoted works remain attributable to their authors',
        count: SOURCES.length,
        sources: SOURCES.map((s) => ({ ...s, url: new URL(`/sources/#${s.id}`, base).href })),
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
};
