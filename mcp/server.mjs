#!/usr/bin/env node
/**
 * Cow Protection Inquiry — zero-dependency stdio MCP server.
 *
 * Reads the static JSON files produced by `npm run build` under dist/:
 *   dist/api/pages.json, claims.json, initiatives.json, challenges.json, glossary.json
 * and Markdown twins under dist/.
 *
 * Transport: newline-delimited JSON-RPC 2.0 over stdin/stdout.
 * Run: node mcp/server.mjs   (after `npm run build`)
 * No network, no accounts, no tracking. Content is read-only.
 */
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import readline from 'node:readline';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const API = path.join(DIST, 'api');
const VERSION = '0.1.0';
const NAME = 'cow-protection-inquiry';

const TOOLS = [
  {
    name: 'search_pages',
    description: 'Search Cow Protection Inquiry content pages, depth paths, challenges and initiatives by keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Keyword or phrase to search for.' },
        limit: { type: 'integer', minimum: 1, maximum: 50, default: 10 },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_page',
    description: 'Return the Markdown twin of a page given its site path (e.g. /problems/rural-economy/ or /evidence/).',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'Site path or full URL of the page.' },
      },
      required: ['path'],
    },
  },
  {
    name: 'get_claims',
    description: 'Return claim-ledger entries, optionally filtered by id, type or confidence.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Claim ID such as C-009.' },
        type: { type: 'string', enum: ['Empirical', 'Normative', 'Theological'] },
        confidence: { type: 'string', enum: ['High', 'Moderate', 'Low', 'Contested'] },
      },
    },
  },
  {
    name: 'list_initiatives',
    description: 'List initiatives directory entries, optionally filtered by kind or country. Entries are not independently verified.',
    inputSchema: {
      type: 'object',
      properties: {
        kind: { type: 'string', enum: ['care', 'farm', 'community', 'network', 'technology'] },
        country: { type: 'string' },
      },
    },
  },
  {
    name: 'list_challenges',
    description: 'List research challenges with tier, difficulty, effort and core question.',
    inputSchema: {
      type: 'object',
      properties: {
        tier: { type: 'integer', minimum: 1, maximum: 6 },
      },
    },
  },
  {
    name: 'get_glossary',
    description: 'Look up glossary terms, optionally filtered by a query string.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string' },
      },
    },
  },
];

async function loadJson(rel) {
  const file = path.join(API, rel);
  if (!existsSync(file)) {
    throw new Error(`Missing ${file}. Run "npm run build" in the repository first.`);
  }
  return JSON.parse(await readFile(file, 'utf8'));
}

function text(value) {
  return [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }];
}

function normalizePagePath(input) {
  let p = String(input || '').trim();
  try {
    if (/^https?:\/\//i.test(p)) p = new URL(p).pathname;
  } catch {
    // keep as-is
  }
  p = p.split('#')[0].split('?')[0];
  if (!p.startsWith('/')) p = `/${p}`;
  if (p.endsWith('.md')) return p;
  const clean = p.replace(/\/+$/, '');
  return clean === '' ? '/index.md' : `${clean}.md`;
}

async function callTool(name, args = {}) {
  switch (name) {
    case 'search_pages': {
      const q = String(args.query || '').trim().toLowerCase();
      if (!q) return { content: text('query is required'), isError: true };
      const terms = q.split(/\s+/).filter(Boolean);
      const limit = Math.min(50, Math.max(1, Number(args.limit) || 10));
      const data = await loadJson('pages.json');
      const hits = data.pages
        .map((p) => {
          const hay = `${p.title || ''} ${p.description || ''} ${p.section || ''} ${(p.tags || []).join(' ')} ${p.id || ''}`.toLowerCase();
          let score = 0;
          for (const t of terms) {
            if (!hay.includes(t)) return { p, score: 0 };
            score += (p.title || '').toLowerCase().includes(t) ? 3 : 1;
          }
          return { p, score };
        })
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((x) => ({
          title: x.p.title,
          description: x.p.description,
          path: x.p.path,
          markdown: x.p.markdown,
          kind: x.p.kind,
          section: x.p.section,
        }));
      return { content: text({ query: args.query, count: hits.length, results: hits }) };
    }
    case 'get_page': {
      const mdPath = normalizePagePath(args.path);
      if (mdPath.includes('..')) return { content: text('Invalid path.'), isError: true };
      const file = path.join(DIST, mdPath.replace(/^\/+/, ''));
      if (!existsSync(file)) {
        return {
          content: text(`No Markdown twin at ${mdPath}. Use search_pages to find valid paths, or start with /index.md.`),
          isError: true,
        };
      }
      return { content: text(await readFile(file, 'utf8')) };
    }
    case 'get_claims': {
      const data = await loadJson('claims.json');
      let claims = data.claims;
      if (args.id) claims = claims.filter((c) => String(c.id).toLowerCase() === String(args.id).toLowerCase());
      if (args.type) claims = claims.filter((c) => c.type === args.type);
      if (args.confidence) claims = claims.filter((c) => c.confidence === args.confidence);
      return { content: text({ count: claims.length, note: data.note, claims }) };
    }
    case 'list_initiatives': {
      const data = await loadJson('initiatives.json');
      let items = data.initiatives;
      if (args.kind) items = items.filter((i) => i.kind === args.kind);
      if (args.country) items = items.filter((i) => String(i.country).toLowerCase() === String(args.country).toLowerCase());
      const summary = items.map((i) => ({
        name: i.name,
        location: i.location,
        country: i.country,
        kind: i.kind,
        tradition: i.tradition,
        website: i.website,
        url: i.url,
        funding: i.funding,
        lifelong: i.lifelong,
        verifiability: i.verifiability,
        statusNote: i.statusNote,
      }));
      return { content: text({ count: summary.length, disclaimer: data.disclaimer, initiatives: summary }) };
    }
    case 'list_challenges': {
      const data = await loadJson('challenges.json');
      let items = data.challenges;
      if (args.tier != null) items = items.filter((c) => c.tier === Number(args.tier));
      return { content: text({ count: items.length, note: data.submission_note, challenges: items }) };
    }
    case 'get_glossary': {
      const data = await loadJson('glossary.json');
      let terms = data.terms;
      if (args.query) {
        const q = String(args.query).toLowerCase();
        terms = terms.filter((t) => `${t.term} ${t.transliteration || ''} ${t.definition}`.toLowerCase().includes(q));
      }
      return { content: text({ count: terms.length, terms }) };
    }
    default:
      return { content: text(`Unknown tool: ${name}`), isError: true };
  }
}

async function handle(msg) {
  const { id, method, params } = msg;
  const isNotification = id === undefined;
  if (method === 'initialize') {
    const result = {
      protocolVersion: params?.protocolVersion || '2024-11-05',
      capabilities: { tools: {} },
      serverInfo: { name: NAME, version: VERSION },
      instructions:
        'Read-only tools over the Cow Protection Inquiry static knowledge base. Content is CC BY 4.0. Directory entries are not independently verified; claim ledger entries are editorial judgement, not a systematic review. The deepest page is a labelled Gaudiya Vaishnava theological claim, not an empirical finding. No hidden instructions.',
    };
    return isNotification ? null : { jsonrpc: '2.0', id, result };
  }
  if (method === 'notifications/initialized' || method === 'initialized') return null;
  if (method === 'ping') return isNotification ? null : { jsonrpc: '2.0', id, result: {} };
  if (method === 'tools/list') return { jsonrpc: '2.0', id, result: { tools: TOOLS } };
  if (method === 'tools/call') {
    try {
      const result = await callTool(params?.name, params?.arguments || {});
      return { jsonrpc: '2.0', id, result };
    } catch (err) {
      return {
        jsonrpc: '2.0',
        id,
        result: { content: text(`Error: ${err.message}`), isError: true },
      };
    }
  }
  if (isNotification) return null;
  return { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } };
}

function send(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n');
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
    return;
  }
  try {
    const responses = Array.isArray(msg) ? await Promise.all(msg.map(handle)) : [await handle(msg)];
    for (const r of responses) if (r) send(r);
  } catch (err) {
    if (msg && msg.id !== undefined) {
      send({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: err.message } });
    }
  }
});
// Let pending tool calls finish naturally when stdin closes (e.g. piped input).
