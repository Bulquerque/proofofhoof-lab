/**
 * Zero-dependency tests for the hosted Cloudflare Pages MCP endpoint.
 *
 * Run with Node 22+:
 *   npm test
 *
 * A tiny in-memory ASSETS binding serves the committed fixtures, so the tests
 * exercise the real handler without network access, a build step or a deploy.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { onRequest } from '../functions/mcp.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FIXTURES = path.join(ROOT, 'test', 'fixtures');
const ENDPOINT = 'https://proofofhoof.pages.dev/mcp';

const assets = {
  async fetch(url) {
    const pathname = new URL(url).pathname;
    const relative = pathname.startsWith('/api/')
      ? path.join('api', pathname.slice('/api/'.length))
      : path.join('markdown', pathname.replace(/^\/+/, ''));
    try {
      const body = await readFile(path.join(FIXTURES, relative), 'utf8');
      return new Response(body, {
        status: 200,
        headers: { 'content-type': relative.endsWith('.json') ? 'application/json' : 'text/plain' },
      });
    } catch (error) {
      if (error.code === 'ENOENT') return new Response('', { status: 404 });
      throw error;
    }
  },
};

function request(body, { method = 'POST', headers = {} } = {}) {
  const init = {
    method,
    headers: { 'content-type': 'application/json', ...headers },
  };
  if (body !== undefined) init.body = typeof body === 'string' ? body : JSON.stringify(body);
  return new Request(ENDPOINT, init);
}

function context(req, env = { ASSETS: assets }) {
  return { request: req, env };
}

async function jsonResponse(response) {
  assert.match(response.headers.get('content-type'), /application\/json/);
  return response.json();
}

test('POST initialize returns a JSON-RPC result', async () => {
  const response = await onRequest(
    context(request({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} })),
  );

  assert.equal(response.status, 200);
  const body = await jsonResponse(response);
  assert.equal(body.jsonrpc, '2.0');
  assert.equal(body.id, 1);
  assert.equal(body.result.serverInfo.name, 'cow-protection-inquiry');
  assert.deepEqual(body.result.capabilities, { tools: {}, resources: {} });
});

test('POST tools/call reads JSON through the ASSETS binding', async () => {
  const response = await onRequest(
    context(
      request({
        jsonrpc: '2.0',
        id: 2,
        method: 'tools/call',
        params: { name: 'search_pages', arguments: { query: 'ahimsa' } },
      }),
    ),
  );

  assert.equal(response.status, 200);
  const body = await jsonResponse(response);
  const result = JSON.parse(body.result.content[0].text);
  assert.equal(result.count, 1);
  assert.equal(result.results[0].id, 'page:cow-care');
});

test('POST resources/read reads Markdown through the ASSETS binding', async () => {
  const response = await onRequest(
    context(
      request({
        jsonrpc: '2.0',
        id: 3,
        method: 'resources/read',
        params: { uri: 'proofofhoof://resource/evidence.md' },
      }),
    ),
  );

  assert.equal(response.status, 200);
  const body = await jsonResponse(response);
  assert.equal(body.result.contents[0].uri, 'proofofhoof://resource/evidence.md');
  assert.match(body.result.contents[0].text, /C-001/);
});

test('POST invalid JSON returns a parse error', async () => {
  const response = await onRequest(context(request('{"jsonrpc":')));

  assert.equal(response.status, 400);
  const body = await jsonResponse(response);
  assert.equal(body.error.code, -32700);
  assert.equal(body.error.message, 'Parse error');
});

test('POST a notification is accepted with 202 and no body', async () => {
  const response = await onRequest(
    context(request({ jsonrpc: '2.0', method: 'notifications/initialized' })),
  );

  assert.equal(response.status, 202);
  assert.equal(await response.text(), '');
});

test('POST a batch returns an array', async () => {
  const response = await onRequest(
    context(
      request([
        { jsonrpc: '2.0', id: 4, method: 'ping' },
        { jsonrpc: '2.0', id: 5, method: 'tools/list' },
      ]),
    ),
  );

  assert.equal(response.status, 200);
  const body = await jsonResponse(response);
  assert.ok(Array.isArray(body));
  assert.equal(body.length, 2);
  assert.equal(body[0].result !== undefined, true);
  assert.equal(body[1].result.tools.length > 0, true);
});

test('POST rejects a body larger than the limit', async () => {
  const response = await onRequest(
    context(
      request({ jsonrpc: '2.0', id: 6, method: 'ping' }, { headers: { 'content-length': '100001' } }),
    ),
  );

  assert.equal(response.status, 413);
  const body = await jsonResponse(response);
  assert.equal(body.error.code, -32600);
});

test('POST reports a missing ASSETS binding', async () => {
  const response = await onRequest(
    context(request({ jsonrpc: '2.0', id: 7, method: 'tools/list' }), {}),
  );

  assert.equal(response.status, 500);
  const body = await jsonResponse(response);
  assert.equal(body.error.code, -32603);
  assert.match(body.error.message, /Static asset binding/);
});

test('GET returns 405 and advertises POST and OPTIONS', async () => {
  const response = await onRequest(context(request(undefined, { method: 'GET' })));

  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'POST, OPTIONS');
  assert.match(await response.text(), /Method Not Allowed/);
});

test('OPTIONS returns 204 with CORS headers', async () => {
  const response = await onRequest(context(request(undefined, { method: 'OPTIONS' })));

  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), '*');
  assert.equal(response.headers.get('access-control-allow-methods'), 'POST, OPTIONS');
  assert.equal(await response.text(), '');
});

test('other HTTP methods return 405', async () => {
  const response = await onRequest(context(request(undefined, { method: 'DELETE' })));

  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'POST, OPTIONS');
});
