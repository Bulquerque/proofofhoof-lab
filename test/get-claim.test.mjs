import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createMcpCore, TOOLS } from '../functions/_lib/mcp-core.mjs';

const claim = {
  id: 'C-009',
  statement: 'Example statement',
  type: 'Normative',
  confidence: 'Contested',
  evidence: 'Example evidence',
  counterpoint: 'Example objection',
  layers: ['Reply', 'Counter-reply', 'Synthesis'].map((role) => ({ role, text: role })),
  related: [{ label: 'Related claim', href: '/evidence/#C-008' }],
  sources: ['second', 'first'],
};
const first = { id: 'first', citation: 'First citation' };
const second = { id: 'second', citation: 'Second citation' };
const api = {
  'claims.json': { note: 'Read in context', claims: [{ id: 'C-001' }, claim] },
  'sources.json': { sources: [first, { id: 'unrelated' }, second] },
};
const core = createMcpCore({ loadJson: async (file) => api[file] });

test('get_claim requires an id in both discovery surfaces', async () => {
  const manifest = JSON.parse(await readFile(new URL('../public/mcp/manifest.json', import.meta.url), 'utf8'));
  const schema = (tools) => tools.find((tool) => tool.name === 'get_claim')?.inputSchema;
  assert.deepEqual(schema(TOOLS)?.required, ['id']);
  assert.deepEqual(schema(manifest.tools), schema(TOOLS));
});

test('get_claim preserves the full ledger entry and resolves only its sources in citation order', async () => {
  const response = await core.handle({
    jsonrpc: '2.0', id: 1, method: 'tools/call',
    params: { name: 'get_claim', arguments: { id: ' c-009 ' } },
  });
  assert.deepEqual(JSON.parse(response.result.content[0].text), {
    note: 'Read in context', claim, sources: [second, first],
  });
});

test('get_claim reports missing and unknown ids as tool errors', async () => {
  for (const args of [{}, { id: '  ' }, { id: 9 }, { id: 'C-999' }]) {
    const result = await core.callTool('get_claim', args);
    assert.equal(result.isError, true);
    assert.match(result.content[0].text, args.id === 'C-999' ? /C-999/ : /id is required/i);
  }
});

test('an unresolved citation stays visible in its original position', async () => {
  const incomplete = createMcpCore({
    loadJson: async (file) => file === 'sources.json' ? { sources: [first] } : api[file],
  });
  const result = await incomplete.callTool('get_claim', { id: claim.id });
  assert.deepEqual(JSON.parse(result.content[0].text).sources, [{ id: 'second', missing: true }, first]);
});
