import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { getPages, getChallenges, getInitiatives, pagePath, entryPath, siteBase } from '../lib/content';

const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const rfc822 = (date: string) => new Date(`${date}T00:00:00Z`).toUTCString();

export const GET: APIRoute = async ({ site }) => {
  const base = siteBase(site);
  const pages = await getPages();
  const challenges = await getChallenges();
  const initiatives = await getInitiatives();

  const items: { title: string; link: string; description: string; date: string; category: string }[] = [];

  items.push({
    title: 'Changelog and updates',
    link: new URL('/changelog/', base).href,
    description: 'A dated public record of material changes to the Cow Protection Inquiry, its agent surface and its infrastructure.',
    date: SITE.updated,
    category: 'Updates',
  });

  for (const p of pages) {
    items.push({
      title: p.data.title,
      link: new URL(pagePath(p.id), base).href,
      description: p.data.description,
      date: p.data.updated,
      category: p.data.section,
    });
  }
  for (const c of challenges) {
    items.push({
      title: `${c.data.id} — ${c.data.title}`,
      link: new URL(entryPath('challenges', c.id), base).href,
      description: c.data.description,
      date: SITE.updated,
      category: 'Research challenges',
    });
  }
  for (const i of initiatives) {
    items.push({
      title: `${i.data.name} — initiative directory entry`,
      link: new URL(entryPath('initiatives', i.id), base).href,
      description: `${i.data.location}, ${i.data.country} · ${i.data.kind} · ${i.data.philosophy}`,
      date: i.data.updated,
      category: 'Initiatives',
    });
  }

  items.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

  const body = items
    .map(
      (item) => `    <item>
      <title>${esc(item.title)}</title>
      <link>${esc(item.link)}</link>
      <guid isPermaLink="true">${esc(item.link)}</guid>
      <description>${esc(item.description)}</description>
      <category>${esc(item.category)}</category>
      <pubDate>${rfc822(item.date)}</pubDate>
    </item>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE.name)} — Proof of Hoof 4</title>
    <link>${esc(base.href)}</link>
    <atom:link href="${esc(new URL('/rss.xml', base).href)}" rel="self" type="application/rss+xml" />
    <description>${esc(SITE.description)}</description>
    <language>en</language>
    <copyright>Content ${esc(SITE.licenseContent)} · Code ${esc(SITE.licenseCode)} · Proof of Hoof 4</copyright>
    <lastBuildDate>${rfc822(SITE.updated)}</lastBuildDate>
    <generator>Astro</generator>
${body}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
