import type { APIRoute } from 'astro';
import { DEPTH_PATHS } from '../../data/depth-paths';
import { siteBase } from '../../lib/content';

export const GET: APIRoute = ({ site }) => {
  const base = siteBase(site);
  return new Response(
    JSON.stringify(
      {
        generated: '2026-12-30',
        license: 'CC BY 4.0',
        count: DEPTH_PATHS.length,
        paths: DEPTH_PATHS.map((p) => ({
          slug: p.slug,
          title: p.title,
          eyebrow: p.eyebrow,
          lede: p.lede,
          note: p.note,
          url: new URL(`/depth-paths/${p.slug}/`, base).href,
          markdown_url: new URL(`/depth-paths/${p.slug}.md`, base).href,
          steps: p.steps.map((s) => ({ ...s, url: new URL(s.href, base).href })),
        })),
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
};
