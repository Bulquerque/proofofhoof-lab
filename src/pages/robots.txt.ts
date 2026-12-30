import type { APIRoute } from 'astro';
import { siteBase } from '../lib/content';

export const GET: APIRoute = ({ site }) => {
  const base = siteBase(site);
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    '# All public content is open to indexing and retrieval by search and AI agents.',
    '# No prompt injection, hidden instructions or cloaking is used.',
    `Sitemap: ${new URL('/sitemap.xml', base).href}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
