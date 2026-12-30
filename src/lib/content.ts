import { getCollection, type CollectionEntry } from 'astro:content';

export type PageEntry = CollectionEntry<'pages'>;
export type ChallengeEntry = CollectionEntry<'challenges'>;
export type InitiativeEntry = CollectionEntry<'initiatives'>;

export const pagePath = (id: string) => (id === 'calculated-charity' ? '/calculated-charity/' : `/${id}/`);

export const entryPath = (collection: 'challenges' | 'initiatives', id: string) => `/${collection}/${id}/`;

export const markdownTwinFor = (path: string) => {
  const clean = path.replace(/\/+$/, '');
  return clean === '' ? '/index.md' : `${clean}.md`;
};

export const SECTION_HREF: Record<string, string> = {
  Problems: '/problems/',
  Thesis: '/calculated-charity/',
  Framework: '/framework/',
  Theology: '/theology/',
  Tensions: '/tensions/',
  About: '/about/',
};

export const SECTION_ORDER: Record<string, number> = {
  Problems: 1,
  Thesis: 2,
  Framework: 3,
  Tensions: 4,
  Theology: 5,
  About: 6,
};

export async function getPages(): Promise<PageEntry[]> {
  const pages = await getCollection('pages');
  return pages.sort((a, b) => {
    const sec = (SECTION_ORDER[a.data.section] ?? 9) - (SECTION_ORDER[b.data.section] ?? 9);
    if (sec !== 0) return sec;
    return a.data.order - b.data.order;
  });
}

export async function getChallenges(): Promise<ChallengeEntry[]> {
  const items = await getCollection('challenges');
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function getInitiatives(): Promise<InitiativeEntry[]> {
  const items = await getCollection('initiatives');
  return items.sort((a, b) => a.data.order - b.data.order);
}

export function prettyDate(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return date;
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

export function evidenceClass(e: string): string {
  return ['empirical', 'normative', 'theological', 'mixed', 'thesis'].includes(e) ? e : 'mixed';
}

export function evidenceLabel(e: string): string {
  const labels: Record<string, string> = {
    empirical: 'Empirical',
    normative: 'Normative',
    theological: 'Theological',
    mixed: 'Mixed',
    thesis: 'Contested thesis',
  };
  return labels[e] ?? e;
}

export function siblingsOf(pages: PageEntry[], entry: PageEntry): { prev?: PageEntry; next?: PageEntry } {
  const group = pages.filter((p) => p.data.sectionSlug === entry.data.sectionSlug);
  const idx = group.findIndex((p) => p.id === entry.id);
  return {
    prev: idx > 0 ? group[idx - 1] : undefined,
    next: idx >= 0 && idx < group.length - 1 ? group[idx + 1] : undefined,
  };
}

export const siteBase = (site: URL | undefined) => site ?? new URL('http://localhost:4321');
