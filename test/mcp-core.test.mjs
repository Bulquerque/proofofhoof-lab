/**
 * Zero-dependency tests for the shared MCP core.
 *
 * Run with Node 22+:
 *   npm test
 *
 * The tests read the committed fixtures under test/fixtures, so they need no
 * network access, no build step and no external packages.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  NAME,
  RESOURCES,
  TOOLS,
  VERSION,
  createMcpCore,
  normalizePagePath,
} from '../functions/_lib/mcp-core.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API_DIR = path.join(ROOT, 'test', 'fixtures', 'api');
const MARKDOWN_DIR = path.join(ROOT, 'test', 'fixtures', 'markdown');

async function loadJson(name) {
  return JSON.parse(await readFile(path.join(API_DIR, name), 'utf8'));
}

async function readText(mdPath) {
  const relative = mdPath.replace(/^\/+/, '');
  try {
    return await readFile(path.join(MARKDOWN_DIR, relative), 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

const core = createMcpCore({ loadJson, readText });

function payload(result) {
  assert.equal(result.isError, undefined, result.content?.[0]?.text);
  return JSON.parse(result.content[0].text);
}

test('initialize reports the server identity and capabilities', async () => {
  const response = await core.handle({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-03-26' },
  });

  assert.equal(response.id, 1);
  assert.equal(response.result.protocolVersion, '2025-03-26');
  assert.deepEqual(response.result.capabilities, { tools: {}, resources: {} });
  assert.deepEqual(response.result.serverInfo, { name: NAME, version: VERSION });
  assert.match(response.result.instructions, /Read-only/);
});

test('initialize falls back to the default protocol version', async () => {
  const response = await core.handle({ jsonrpc: '2.0', id: 'init', method: 'initialize' });
  assert.equal(response.result.protocolVersion, '2024-11-05');
});

test('tools/list returns every declared tool', async () => {
  const response = await core.handle({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  assert.deepEqual(response.result.tools, TOOLS);
  assert.deepEqual(
    response.result.tools.map((tool) => tool.name),
    [
      'search_pages',
      'get_page',
      'get_claims',
      'get_claim',
      'list_initiatives',
      'list_challenges',
      'get_glossary',
      'list_depth_paths',
      'list_sources',
      'list_frontier',
    ],
  );
});

test('resources/list and resources/templates/list return the resource surface', async () => {
  const list = await core.handle({ jsonrpc: '2.0', id: 3, method: 'resources/list' });
  assert.deepEqual(list.result.resources, RESOURCES);

  const templates = await core.handle({ jsonrpc: '2.0', id: 4, method: 'resources/templates/list' });
  assert.deepEqual(templates.result.resourceTemplates, []);
});

test('resources/read returns every declared resource', async () => {
  for (const resource of RESOURCES) {
    const response = await core.handle({
      jsonrpc: '2.0',
      id: resource.uri,
      method: 'resources/read',
      params: { uri: resource.uri },
    });

    assert.equal(response.error, undefined, resource.uri);
    assert.equal(response.result.contents.length, 1);
    assert.equal(response.result.contents[0].uri, resource.uri);
    assert.equal(response.result.contents[0].mimeType, resource.mimeType);
    assert.ok(response.result.contents[0].text.length > 0, resource.uri);
  }
});

test('resources/read rejects invalid, unknown and unavailable resources', async () => {
  const invalid = await core.handle({
    jsonrpc: '2.0',
    id: 5,
    method: 'resources/read',
    params: { uri: 'https://example.org/not-a-resource' },
  });
  assert.equal(invalid.error.code, -32602);

  const unknown = await core.handle({
    jsonrpc: '2.0',
    id: 6,
    method: 'resources/read',
    params: { uri: 'proofofhoof://resource/missing.md' },
  });
  assert.equal(unknown.error.code, -32002);
});

test('search_pages searches the fixture index and returns snippets', async () => {
  const result = payload(await core.callTool('search_pages', { query: 'ahimsa' }));
  assert.equal(result.count, 1);
  assert.equal(result.results[0].id, 'page:cow-care');
  assert.equal(result.results[0].type, 'page');
  assert.equal(result.results[0].path, '/problems/cow-care/');
  assert.match(result.results[0].snippet, /Ahimsa/);
  assert.equal(result.results[0].matched_terms, 1);
  assert.ok(result.results[0].score > 0);

  const limited = payload(await core.callTool('search_pages', { query: 'cow care', limit: 1 }));
  assert.equal(limited.count, 1);
  assert.equal(limited.results[0].id, 'page:cow-care');
});

test('search_pages falls back to pages.json when the search index is absent', async () => {
  const fallback = createMcpCore({
    loadJson: async (name) => {
      if (name === 'search-index.json') throw new Error('not built');
      return loadJson(name);
    },
    readText,
  });

  const result = payload(await fallback.callTool('search_pages', { query: 'veterinary' }));
  assert.equal(result.count, 1);
  assert.equal(result.results[0].id, undefined);
  assert.equal(result.results[0].path, '/problems/cow-care/');
});

test('search_pages rejects a missing query', async () => {
  const result = await core.callTool('search_pages', { query: '   ' });
  assert.equal(result.isError, true);
  assert.match(result.content[0].text, /query is required/);
});

test('get_page normalizes site paths, URLs and Markdown twins', async () => {
  for (const value of [
    '/problems/cow-care/',
    '/problems/cow-care',
    'problems/cow-care/',
    'https://proofofhoof.pages.dev/problems/cow-care/?utm=1#top',
    '/problems/cow-care.md',
  ]) {
    const result = await core.callTool('get_page', { path: value });
    assert.equal(result.isError, undefined, value);
    assert.match(result.content[0].text, /Cow care means shelter/, value);
  }

  assert.equal(normalizePagePath(''), '/index.md');
  assert.equal(normalizePagePath('https://example.org/evidence/#C-001'), '/evidence.md');
});

test('get_page reports missing and invalid paths', async () => {
  const missing = await core.callTool('get_page', { path: '/does-not-exist/' });
  assert.equal(missing.isError, true);
  assert.match(missing.content[0].text, /No Markdown twin/);

  const invalid = await core.callTool('get_page', { path: '/../secrets/' });
  assert.equal(invalid.isError, true);
  assert.match(invalid.content[0].text, /Invalid path/);
});

test('get_claims returns all claims and filters by id, type and confidence', async () => {
  const all = payload(await core.callTool('get_claims', {}));
  assert.equal(all.count, 3);
  assert.match(all.note, /Editorial reading/);

  const byId = payload(await core.callTool('get_claims', { id: 'c-002' }));
  assert.equal(byId.count, 1);
  assert.equal(byId.claims[0].id, 'C-002');

  const byType = payload(await core.callTool('get_claims', { type: 'Empirical' }));
  assert.deepEqual(byType.claims.map((claim) => claim.id), ['C-001', 'C-003']);

  const byConfidence = payload(await core.callTool('get_claims', { confidence: 'High' }));
  assert.deepEqual(byConfidence.claims.map((claim) => claim.id), ['C-001']);
});

test('list_initiatives filters by kind and country', async () => {
  const all = payload(await core.callTool('list_initiatives', {}));
  assert.equal(all.count, 2);
  assert.match(all.disclaimer, /not independently verified/);

  const byKind = payload(await core.callTool('list_initiatives', { kind: 'farm' }));
  assert.deepEqual(byKind.initiatives.map((item) => item.name), ['Goshala One']);

  const byCountry = payload(await core.callTool('list_initiatives', { country: 'india' }));
  assert.equal(byCountry.count, 2);
  assert.equal(byCountry.initiatives[0].statusNote, 'Example directory entry.');
});

test('list_challenges filters by tier', async () => {
  const all = payload(await core.callTool('list_challenges', {}));
  assert.equal(all.count, 2);

  const tierTwo = payload(await core.callTool('list_challenges', { tier: 2 }));
  assert.equal(tierTwo.count, 1);
  assert.equal(tierTwo.challenges[0].id, 'Q-002');
});

test('get_glossary returns and filters terms', async () => {
  const all = payload(await core.callTool('get_glossary', {}));
  assert.equal(all.count, 2);

  const filtered = payload(await core.callTool('get_glossary', { query: 'service' }));
  assert.equal(filtered.count, 1);
  assert.equal(filtered.terms[0].slug, 'go-seva');
});

test('list_depth_paths returns steps and supports the slug filter', async () => {
  const all = payload(await core.callTool('list_depth_paths', {}));
  assert.equal(all.count, 2);

  const convergence = payload(await core.callTool('list_depth_paths', { slug: 'convergence' }));
  assert.equal(convergence.count, 1);
  assert.equal(convergence.paths[0].steps[0].label, '01 · The symptom');
  assert.match(convergence.paths[0].steps[0].url, /cultural-renewal/);
});

test('list_sources filters by kind and keyword', async () => {
  const all = payload(await core.callTool('list_sources', {}));
  assert.equal(all.count, 2);

  const articles = payload(await core.callTool('list_sources', { kind: 'article' }));
  assert.equal(articles.count, 1);
  assert.equal(articles.sources[0].id, 'article-2024');

  const byNote = payload(await core.callTool('list_sources', { query: 'ventilation' }));
  assert.equal(byNote.count, 1);
  assert.equal(byNote.sources[0].id, 'article-2024');

  const byAuthor = payload(await core.callTool('list_sources', { query: 'valpey' }));
  assert.equal(byAuthor.count, 1);
  assert.equal(byAuthor.sources[0].id, 'valpey2020');
});

test('list_frontier filters by id and keyword', async () => {
  const all = payload(await core.callTool('list_frontier', {}));
  assert.equal(all.count, 2);

  const byId = payload(await core.callTool('list_frontier', { id: 'f-001' }));
  assert.equal(byId.count, 1);
  assert.equal(byId.frontier[0].id, 'F-001');

  const byQuery = payload(await core.callTool('list_frontier', { query: 'cost' }));
  assert.equal(byQuery.count, 1);
  assert.equal(byQuery.frontier[0].id, 'F-002');
});

test('unknown tools and methods return JSON-RPC errors', async () => {
  const tool = await core.callTool('no_such_tool', {});
  assert.equal(tool.isError, true);
  assert.match(tool.content[0].text, /Unknown tool/);

  const method = await core.handle({ jsonrpc: '2.0', id: 7, method: 'no/such/method' });
  assert.equal(method.error.code, -32601);

  const invalid = await core.handle(null);
  assert.equal(invalid.error.code, -32600);
});

test('handlePayload supports batches and suppresses notification responses', async () => {
  const batch = await core.handlePayload([
    { jsonrpc: '2.0', id: 8, method: 'ping' },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { jsonrpc: '2.0', id: 9, method: 'tools/list' },
  ]);
  assert.equal(batch.isBatch, true);
  assert.equal(batch.responses.length, 2);
  assert.deepEqual(batch.responses[0], { jsonrpc: '2.0', id: 8, result: {} });
  assert.equal(batch.responses[1].id, 9);

  const notification = await core.handlePayload({
    jsonrpc: '2.0',
    method: 'notifications/initialized',
  });
  assert.equal(notification.isBatch, false);
  assert.deepEqual(notification.responses, []);

  const emptyBatch = await core.handlePayload([]);
  assert.deepEqual(emptyBatch, { responses: [], isBatch: true });
});
