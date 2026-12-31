import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const stripExt = (path: string) =>
  path
    .replace(/\.mdx?$/, '')
    .replace(/\/index$/, '');

const pages = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/pages',
    generateId: ({ entry }) => stripExt(entry),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.enum([
      'Problems',
      'Thesis',
      'Framework',
      'Theology',
      'Tensions',
      'About',
    ]),
    sectionSlug: z.string(),
    order: z.number().default(50),
    kicker: z.string().optional(),
    lede: z.string().optional(),
    tags: z.array(z.string()).default([]),
    evidence: z
      .enum(['empirical', 'normative', 'theological', 'mixed', 'thesis'])
      .default('mixed'),
    updated: z.string().default('2026-12-30'),
    faq: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        }),
      )
      .optional(),
  }),
});

const challenges = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/challenges',
    generateId: ({ entry }) => stripExt(entry),
  }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    tier: z.number().min(1).max(6),
    tierName: z.string(),
    difficulty: z.enum(['Introductory', 'Moderate', 'Hard', 'Very hard', 'Flagship']),
    effort: z.string(),
    question: z.string(),
    tags: z.array(z.string()).default([]),
    order: z.number().default(50),
  }),
});

const initiatives = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/initiatives',
    generateId: ({ entry }) => stripExt(entry),
  }),
  schema: z.object({
    name: z.string(),
    shortName: z.string().optional(),
    location: z.string(),
    country: z.string(),
    founded: z.string().optional(),
    tradition: z.string(),
    kind: z.enum(['care', 'farm', 'community', 'network', 'technology']),
    website: z.string().url().optional(),
    philosophy: z.string(),
    funding: z.string(),
    lifelong: z.string(),
    verifiability: z.string(),
    contribute: z.string(),
    culturalRole: z.string(),
    statusNote: z.string(),
    sources: z.array(z.string()).default([]),
    order: z.number().default(50),
    updated: z.string().default('2026-12-30'),
  }),
});

export const collections = { pages, challenges, initiatives };
