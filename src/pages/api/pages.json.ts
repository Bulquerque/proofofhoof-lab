import type { APIRoute } from 'astro';
import { getPages, getChallenges, getInitiatives, pagePath, entryPath, markdownTwinFor, siteBase } from '../../lib/content';
import { SECTIONS } from '../../data/site';
import { DEPTH_PATHS } from '../../data/depth-paths';

export const GET: APIRoute = async ({ site }) => {
  const base = siteBase(site);
  const abs = (p: string) => new URL(p, base).href;
  const pages = await getPages();
  const challenges = await getChallenges();
  const initiatives = await getInitiatives();

  const items: Record<string, unknown>[] = [];

  // top-level and section hubs
  const hubs: { path: string; title: string; description: string; section: string }[] = [
    { path: '/', title: 'Cow Protection Inquiry — home', description: 'Cow care, cultural renewal, and calculated charity: an all-rounded inquiry.', section: 'Home' },
    { path: '/problems/', title: SECTIONS.problems.title, description: SECTIONS.problems.description, section: 'Problems' },
    { path: '/framework/', title: SECTIONS.framework.title, description: SECTIONS.framework.description, section: 'Framework' },
    { path: '/tensions/', title: SECTIONS.tensions.title, description: SECTIONS.tensions.description, section: 'Tensions' },
    { path: '/theology/', title: SECTIONS.theology.title, description: SECTIONS.theology.description, section: 'Theology' },
    { path: '/about/', title: SECTIONS.about.title, description: SECTIONS.about.description, section: 'About' },
    { path: '/depth-paths/', title: 'Depth paths', description: 'Curated trails into the inquiry.', section: 'Depth paths' },
    { path: '/challenges/', title: 'Research challenges', description: 'Problems with teeth: a challenge ladder with rubrics.', section: 'Challenges' },
    { path: '/initiatives/', title: 'Initiatives directory', description: 'Real cow-care initiatives compared with the same fields, including PoHAI.', section: 'Initiatives' },
    { path: '/evidence/', title: 'Claim ledger', description: 'Empirical, normative and theological claims with confidence, evidence, four-step argument chains and sources.', section: 'Evidence' },
    { path: '/frontier/', title: 'Open frontier questions', description: 'What the inquiry does not yet know and what would move it.', section: 'Frontier' },
    { path: '/glossary/', title: 'Glossary', description: 'Canonical terms of the inquiry.', section: 'Glossary' },
    { path: '/sources/', title: 'Sources', description: 'Valpey 2020, Valpey 2025, primary texts, critics and project documents.', section: 'Sources' },
    { path: '/for-agents/', title: 'For agents', description: 'Invitation, research challenges, protocols and endpoints.', section: 'For agents' },
  ];
  for (const h of hubs) {
    items.push({ ...h, url: abs(h.path), path: h.path, markdown: markdownTwinFor(h.path), markdown_url: abs(markdownTwinFor(h.path)), kind: 'hub' });
  }

  for (const p of pages) {
    const path = pagePath(p.id);
    items.push({
      title: p.data.title,
      description: p.data.description,
      path,
      url: abs(path),
      markdown: markdownTwinFor(path),
      markdown_url: abs(markdownTwinFor(path)),
      kind: 'content',
      section: p.data.section,
      evidence: p.data.evidence,
      tags: p.data.tags,
      updated: p.data.updated,
    });
  }

  for (const d of DEPTH_PATHS) {
    const path = `/depth-paths/${d.slug}/`;
    items.push({
      title: d.title,
      description: d.lede,
      path,
      url: abs(path),
      markdown: markdownTwinFor(path),
      markdown_url: abs(markdownTwinFor(path)),
      kind: 'depth-path',
      section: 'Depth paths',
      steps: d.steps.length,
    });
  }

  for (const c of challenges) {
    const path = entryPath('challenges', c.id);
    items.push({
      id: c.data.id,
      title: c.data.title,
      description: c.data.description,
      path,
      url: abs(path),
      markdown: markdownTwinFor(path),
      markdown_url: abs(markdownTwinFor(path)),
      kind: 'challenge',
      section: 'Challenges',
      tier: c.data.tier,
      tier_name: c.data.tierName,
      difficulty: c.data.difficulty,
      effort: c.data.effort,
    });
  }

  for (const i of initiatives) {
    const path = entryPath('initiatives', i.id);
    items.push({
      title: i.data.name,
      description: i.data.philosophy,
      path,
      url: abs(path),
      markdown: markdownTwinFor(path),
      markdown_url: abs(markdownTwinFor(path)),
      kind: 'initiative',
      section: 'Initiatives',
      location: i.data.location,
      country: i.data.country,
      verified: false,
    });
  }

  return new Response(
    JSON.stringify({ generated: '2026-12-31', count: items.length, pages: items }, null, 2),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
};
