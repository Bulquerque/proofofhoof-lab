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
 *
 * A hosted Streamable HTTP version of the same tools lives at
 * https://proofofhoof.pages.dev/mcp (implemented in functions/mcp.js).
 */
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import readline from 'node:readline';
import { createMcpCore } from '../functions/_lib/mcp-core.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const API = path.join(DIST, 'api');

async function loadJson(rel) {
  const file = path.join(API, rel);
  if (!existsSync(file)) {
    throw new Error(`Missing ${file}. Run "npm run build" in the repository first.`);
  }
  return JSON.parse(await readFile(file, 'utf8'));
}

async function readText(mdPath) {
  const file = path.join(DIST, mdPath.replace(/^\/+/, ''));
  if (!existsSync(file)) return null;
  return readFile(file, 'utf8');
}

const core = createMcpCore({ loadJson, readText });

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
    const { responses } = await core.handlePayload(msg);
    for (const r of responses) send(r);
  } catch (err) {
    if (msg && msg.id !== undefined) {
      send({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: err.message } });
    }
  }
});
// Let pending tool calls finish naturally when stdin closes (e.g. piped input).
