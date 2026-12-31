import type { APIRoute } from 'astro';
import { getPages, getChallenges, getInitiatives, pagePath, entryPath, markdownTwinFor, siteBase } from '../../lib/content';
import { SECTIONS } from '../../data/site';
import { DEPTH_PATHS } from '../../data/depth-paths';
import { CLAIMS } from '../../data/claims';
import { GLOSSARY } from '../../data/glossary';
import { FRONTIER } from '../../data/frontier';
import { SOURCES } from '../../data/sources';
import { CHANGELOG } from '../../data/changelog';
import { CLAIM_RELATED, GLOSSARY_RELATED } from '../../data/crossrefs';

const plain = (value: unknown) =>
  String(value ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_`>#|~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const GET: APIRoute = async ({ site }) => {
  const base = siteBase(site);
  const abs = (p: string) => new URL(p, base).href;
  const pages = await getPages();
  const challenges = await getChallenges();
  const initiatives = await getInitiatives();

  const entries: Record<string, unknown>[] = [];
  const add = (entry: Record<string, unknown>) => entries.push(entry);

  const hubs: { path: string; title: string; description: string; section: string }[] = [
    { path: '/', title: 'Cow Protection Inquiry — home', description: 'Cow care, cultural renewal, and calculated charity: an all-rounded inquiry.', section: 'Home' },
    { path: '/problems/', title: SECTIONS.problems.title, description: SECTIONS.problems.description, section: 'Problems' },
    { path: '/framework/', title: SECTIONS.framework.title, description: SECTIONS.framework.description, section: 'Framework' },
    { path: '/tensions/', title: SECTIONS.tensions.title, description: SECTIONS.tensions.description, section: 'Tensions' },
    { path: '/theology/', title: SECTIONS.theology.title, description: SECTIONS.theology.description, section: 'Theology' },
    { path: '/about/', title: SECTIONS.about.title, description: SECTIONS.about.description, section: 'About' },
    { path: '/depth-paths/', title: 'Depth paths', description: 'Curated trails into the inquiry: convergence, skeptic, builder and data.', section: 'Depth paths' },
    { path: '/challenges/', title: 'Research challenges', description: 'Problems with teeth: a challenge ladder with rubrics for agents and human researchers.', section: 'Challenges' },
    { path: '/initiatives/', title: 'Initiatives directory', description: 'Real cow-care initiatives compared with the same fields, including PoHAI. Not independently verified.', section: 'Initiatives' },
    { path: '/evidence/', title: 'Claim ledger', description: 'Empirical, normative and theological claims with confidence, evidence, four-step argument chains and sources.', section: 'Evidence' },
    { path: '/frontier/', title: 'Open frontier questions', description: 'What the inquiry does not yet know and what would move it.', section: 'Frontier' },
    { path: '/glossary/', title: 'Glossary', description: 'Canonical terms of the inquiry: go-seva, ahiṃsā, bhakti, calculated charity and more.', section: 'Glossary' },
    { path: '/sources/', title: 'Sources', description: 'Valpey 2020, Valpey 2025, primary texts, critics and project documents.', section: 'Sources' },
    { path: '/for-agents/', title: 'For agents', description: 'Invitation, research challenges, MCP endpoint, protocols and endpoints.', section: 'For agents' },
    { path: '/changelog/', title: 'Changelog and updates', description: 'Dated public record of material changes to the platform and agent surface.', section: 'Updates' },
  ];
  for (const h of hubs) {
    add({
      id: `hub:${h.path}`,
      type: 'hub',
      kind: 'hub',
      title: h.title,
      description: h.description,
      text: h.description,
      path: h.path,
      url: abs(h.path),
      markdown: markdownTwinFor(h.path),
      markdown_url: abs(markdownTwinFor(h.path)),
      section: h.section,
    });
  }

  for (const p of pages) {
    const path = pagePath(p.id);
    const bodyText = plain(p.body);
    add({
      id: `page:${p.id}`,
      type: 'page',
      kind: 'content',
      title: p.data.title,
      description: p.data.description,
      text: `${p.data.lede ?? ''} ${bodyText}`.trim(),
      path,
      url: abs(path),
      markdown: markdownTwinFor(path),
      markdown_url: abs(markdownTwinFor(path)),
      section: p.data.section,
      evidence: p.data.evidence,
      tags: p.data.tags,
      updated: p.data.updated,
    });
  }

  for (const c of challenges) {
    const path = entryPath('challenges', c.id);
    add({
      id: `challenge:${c.data.id}`,
      type: 'challenge',
      kind: 'challenge',
      title: `${c.data.id} — ${c.data.title}`,
      description: c.data.description,
      text: `${c.data.question} ${plain(c.body)}`,
      path,
      url: abs(path),
      markdown: markdownTwinFor(path),
      markdown_url: abs(markdownTwinFor(path)),
      section: 'Challenges',
      tags: c.data.tags,
      tier: c.data.tier,
      tier_name: c.data.tierName,
    });
  }

  for (const i of initiatives) {
    const path = entryPath('initiatives', i.id);
    add({
      id: `initiative:${i.id}`,
      type: 'initiative',
      kind: 'initiative',
      title: i.data.name,
      description: i.data.philosophy,
      text: `${i.data.location} ${i.data.country} ${i.data.tradition} ${i.data.funding} ${i.data.lifelong} ${i.data.verifiability} ${plain(i.body)}`,
      path,
      url: abs(path),
      markdown: markdownTwinFor(path),
      markdown_url: abs(markdownTwinFor(path)),
      section: 'Initiatives',
      updated: i.data.updated,
    });
  }

  for (const d of DEPTH_PATHS) {
    const path = `/depth-paths/${d.slug}/`;
    add({
      id: `depth:${d.slug}`,
      type: 'depth-path',
      kind: 'depth-path',
      title: d.title,
      description: d.lede,
      text: `${d.note} ${d.steps.map((s) => `${s.title} ${s.text} ${s.question}`).join(' ')}`,
      path,
      url: abs(path),
      markdown: markdownTwinFor(path),
      markdown_url: abs(markdownTwinFor(path)),
      section: 'Depth paths',
    });
  }

  for (const c of CLAIMS) {
    const path = `/evidence/#${c.id}`;
    add({
      id: `claim:${c.id}`,
      type: 'claim',
      kind: 'claim',
      title: `${c.id} — ${c.statement}`,
      description: `${c.type} claim · confidence: ${c.confidence}`,
      text: `${c.statement} ${c.evidence} ${c.counterpoint} ${c.layers.map((l) => `${l.role}: ${l.text}`).join(' ')} ${(CLAIM_RELATED[c.id] ?? []).map((l) => l.label).join(' ')}`,
      path,
      url: abs(path),
      markdown: '/evidence.md',
      markdown_url: abs('/evidence.md'),
      section: 'Evidence',
      claim_type: c.type,
      confidence: c.confidence,
    });
  }

  for (const g of GLOSSARY) {
    const path = `/glossary/#${g.slug}`;
    add({
      id: `glossary:${g.slug}`,
      type: 'glossary',
      kind: 'glossary',
      title: `${g.term}${g.transliteration ? ` — ${g.transliteration}` : ''}`,
      description: g.definition,
      text: `${g.term} ${g.transliteration ?? ''} ${g.definition} ${(g.seeAlso ?? []).join(' ')} ${(GLOSSARY_RELATED[g.slug] ?? []).map((l) => l.label).join(' ')}`,
      path,
      url: abs(path),
      markdown: '/glossary.md',
      markdown_url: abs('/glossary.md'),
      section: 'Glossary',
    });
  }

  for (const f of FRONTIER) {
    const path = `/frontier/#${f.id}`;
    add({
      id: `frontier:${f.id}`,
      type: 'frontier',
      kind: 'frontier',
      title: `${f.id} — ${f.title}`,
      description: f.question,
      text: `${f.question} ${f.whyOpen} ${f.whatWouldMoveIt}`,
      path,
      url: abs(path),
      markdown: '/frontier.md',
      markdown_url: abs('/frontier.md'),
      section: 'Frontier',
    });
  }

  for (const s of SOURCES) {
    const path = `/sources/#${s.id}`;
    add({
      id: `source:${s.id}`,
      type: 'source',
      kind: 'source',
      title: `${s.author} (${s.year}) — ${s.title}`,
      description: s.citation,
      text: `${s.author} ${s.title} ${s.citation} ${s.note} ${(s.usedFor ?? []).join(' ')}`,
      path,
      url: abs(path),
      markdown: '/sources.md',
      markdown_url: abs('/sources.md'),
      section: 'Sources',
    });
  }

  for (const c of CHANGELOG) {
    add({
      id: `changelog:${c.date}:${c.title}`,
      type: 'changelog',
      kind: 'changelog',
      title: `${c.date} — ${c.title}`,
      description: c.items[0],
      text: c.items.join(' '),
      path: '/changelog/',
      url: abs('/changelog/'),
      markdown: '/changelog.md',
      markdown_url: abs('/changelog.md'),
      section: 'Updates',
    });
  }

  return new Response(
    JSON.stringify(
      {
        generated: '2026-12-31',
        license: 'CC BY 4.0',
        note: 'Full-text search index for agents and the hosted MCP search_pages tool. Includes pages, claims, glossary, challenges, initiatives, depth paths, frontier questions, sources and changelog.',
        count: entries.length,
        entries,
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
};
