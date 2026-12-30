import type { APIRoute } from 'astro';
import { getInitiatives, entryPath, siteBase } from '../../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const base = siteBase(site);
  const items = await getInitiatives();
  return new Response(
    JSON.stringify(
      {
        generated: '2026-12-30',
        license: 'CC BY 4.0',
        disclaimer:
          'Compiled from Valpey 2020 and public websites/documents. Not independently verified. Figures from Valpey 2020 are historical 2010s snapshots. Inclusion is not endorsement. No financial relationship exists between this site and any initiative.',
        count: items.length,
        initiatives: items.map((i) => ({
          id: i.id,
          ...i.data,
          url: new URL(entryPath('initiatives', i.id), base).href,
          markdown_url: new URL(`/initiatives/${i.id}.md`, base).href,
        })),
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
};
