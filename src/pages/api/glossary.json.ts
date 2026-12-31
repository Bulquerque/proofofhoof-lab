import type { APIRoute } from 'astro';
import { GLOSSARY } from '../../data/glossary';
import { GLOSSARY_RELATED } from '../../data/crossrefs';
import { siteBase } from '../../lib/content';

export const GET: APIRoute = ({ site }) => {
  const base = siteBase(site);
  return new Response(
    JSON.stringify(
      {
        generated: '2026-12-30',
        license: 'CC BY 4.0',
        count: GLOSSARY.length,
        terms: GLOSSARY.map((g) => ({
          ...g,
          related: (GLOSSARY_RELATED[g.slug] ?? []).map((l) => ({ ...l, url: new URL(l.href, base).href })),
          url: new URL(`/glossary/#${g.slug}`, base).href,
        })),
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
};
