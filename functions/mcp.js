/**
 * Hosted MCP endpoint for Cow Protection Inquiry — proofofhoof.pages.dev/mcp
 *
 * Transport: stateless Streamable HTTP (JSON-RPC 2.0 POST, JSON responses).
 * Read-only. No accounts, cookies, keys or tracking.
 */
import { createMcpCore } from './_lib/mcp-core.mjs';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id, Authorization',
  'Access-Control-Max-Age': '86400',
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...CORS,
    },
  });
}

function rpcError(id, code, message) {
  return { jsonrpc: '2.0', id: id ?? null, error: { code, message } };
}

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS });
  }

  if (request.method === 'GET') {
    // No server-initiated SSE stream is offered; MCP Streamable HTTP clients use POST.
    return new Response('Method Not Allowed. POST JSON-RPC 2.0 messages to /mcp (stateless Streamable HTTP, JSON responses).', {
      status: 405,
      headers: {
        Allow: 'POST, OPTIONS',
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
        ...CORS,
      },
    });
  }

  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', {
      status: 405,
      headers: { Allow: 'POST, OPTIONS', ...CORS },
    });
  }

  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > 100_000) {
    return json(rpcError(null, -32600, 'Request body too large'), 413);
  }

  let msg;
  try {
    msg = await request.json();
  } catch {
    return json(rpcError(null, -32700, 'Parse error'), 400);
  }

  if (!env.ASSETS) {
    return json(rpcError(msg?.id, -32603, 'Static asset binding is unavailable'), 500);
  }

  const assetUrl = (path) => new URL(path, request.url).toString();

  const core = createMcpCore({
    loadJson: async (rel) => {
      const res = await env.ASSETS.fetch(assetUrl(`/api/${rel}`));
      if (!res.ok) throw new Error(`Missing /api/${rel}`);
      return res.json();
    },
    readText: async (mdPath) => {
      const res = await env.ASSETS.fetch(assetUrl(mdPath));
      return res.ok ? res.text() : null;
    },
  });

  try {
    const { responses, isBatch } = await core.handlePayload(msg);
    if (responses.length === 0) {
      // JSON-RPC notifications (e.g. notifications/initialized) are accepted with no body.
      return new Response(null, { status: 202, headers: { 'Cache-Control': 'no-store', ...CORS } });
    }
    return json(isBatch ? responses : responses[0]);
  } catch (err) {
    return json(rpcError(Array.isArray(msg) ? null : msg?.id, -32603, err?.message || 'Internal error'), 500);
  }
}
