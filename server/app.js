'use strict';

const path = require('node:path');
const { HttpError } = require('./lib/errors');
const { normalizeRequest, createItineraryService } = require('./lib/itinerary');
const { createRateLimiter } = require('./lib/rate-limit');
const { createStaticHandler } = require('./lib/static');

const MAX_BODY_BYTES = 100_000;

function readJson(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    request.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new HttpError(413, 'Request body is too large.'));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on('end', () => {
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); } catch { reject(new HttpError(400, 'Invalid JSON request.')); }
    });
    request.on('error', reject);
  });
}

function clientKey(request, trustProxy) {
  const forwarded = trustProxy && request.headers['x-forwarded-for'];
  return (forwarded ? String(forwarded).split(',')[0].trim() : request.socket.remoteAddress) || 'unknown';
}

// Builds the request handler. Dependencies are injectable so tests can run without network access.
function createApp({
  env = process.env,
  fetchImpl = fetch,
  webRoot = path.join(__dirname, '..', 'www'),
  now = Date.now,
  logger = console
} = {}) {
  const createItinerary = createItineraryService({ env, fetchImpl });
  const serveStatic = createStaticHandler(webRoot);
  const aiLimiter = createRateLimiter({ limit: Number(env.AI_RATE_LIMIT || 10), windowMs: 60 * 60 * 1000, now });
  const trustProxy = env.TRUST_PROXY === '1';
  const startedAt = now();

  function sendJson(response, status, body, headers = {}) {
    response.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Cache-Control': 'no-store',
      ...headers
    });
    response.end(status === 204 ? undefined : JSON.stringify(body));
  }

  return async function handle(request, response) {
    const { pathname } = new URL(request.url, 'http://localhost');

    if (request.method === 'OPTIONS') return sendJson(response, 204);

    if (pathname === '/api/health') {
      if (request.method !== 'GET') return sendJson(response, 405, { error: 'Method not allowed.' }, { Allow: 'GET' });
      return sendJson(response, 200, { status: 'ok', ai: Boolean(env.NVIDIA_API_KEY), uptimeSeconds: Math.round((now() - startedAt) / 1000) });
    }

    if (pathname === '/api/ai-itinerary') {
      if (request.method !== 'POST') return sendJson(response, 405, { error: 'Method not allowed.' }, { Allow: 'POST' });
      const limit = aiLimiter(clientKey(request, trustProxy));
      if (!limit.allowed) {
        return sendJson(response, 429, { error: 'Too many AI requests. Please try again later.' }, { 'Retry-After': String(limit.retryAfter) });
      }
      try {
        const plan = await createItinerary(normalizeRequest(await readJson(request)));
        return sendJson(response, 200, plan);
      } catch (error) {
        const status = error instanceof HttpError ? error.status : 502;
        if (status >= 500) logger.error(`[ai-itinerary] ${error.message}`);
        return sendJson(response, status, { error: error.message || 'Unable to generate itinerary.' });
      }
    }

    if (pathname.startsWith('/api/')) return sendJson(response, 404, { error: 'Not found.' });
    if (request.method === 'GET' || request.method === 'HEAD') return serveStatic(request, response);
    return sendJson(response, 405, { error: 'Method not allowed.' });
  };
}

module.exports = { createApp };
