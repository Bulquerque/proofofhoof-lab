import type { APIRoute } from 'astro';
import { FRONTIER } from '../../data/frontier';
import { siteBase } from '../../lib/content';

export const GET: APIRoute = ({ site }) => {
  const base = siteBase(site);
  return new Response(
    JSON.stringify(
      {
        generated: '2026-12-30',
        license: 'CC BY 4.0',
        count: FRONTIER.length,
        frontier: FRONTIER.map((f) => ({
          ...f,
          url: new URL(`/frontier/#${f.id}`, base).href,
          links: f.links.map((l) => ({ ...l, url: new URL(l.href, base).href })),
        })),
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
};
