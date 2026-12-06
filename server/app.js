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
  // The AI planner stays off unless explicitly enabled: the free NVIDIA trial API may not serve a public app.
  const aiEnabled = env.AI_ENABLED === '1' && Boolean(env.NVIDIA_API_KEY);
  const weatherLimiter = createRateLimiter({ limit: Number(env.WEATHER_RATE_LIMIT || 120), windowMs: 60 * 60 * 1000, now });
  const weatherCache = new Map();
  const userAgent = env.MET_USER_AGENT || 'Itinerarium/1.0 github.com/lazypanic999/Itinerarium';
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
      return sendJson(response, 200, { status: 'ok', ai: aiEnabled, uptimeSeconds: Math.round((now() - startedAt) / 1000) });
    }

    if (pathname === '/api/weather') {
      // Proxy for MET Norway's forecast: sends the identifying User-Agent MET requires and honours its Expires
      // header. Coordinates are rounded to ~100 m; nothing about the caller is stored.
      if (request.method !== 'GET') return sendJson(response, 405, { error: 'Method not allowed.' }, { Allow: 'GET' });
      const q = new URL(request.url, 'http://localhost').searchParams;
      const lat = Number(q.get('lat')), lon = Number(q.get('lon'));
      if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return sendJson(response, 400, { error: 'lat and lon are required.' });
      const key = `${lat.toFixed(3)},${lon.toFixed(3)}`;
      const hit = weatherCache.get(key);
      if (hit && hit.expires > now()) return sendJson(response, 200, hit.body, { 'Cache-Control': 'public, max-age=600' });
      const limit = weatherLimiter(clientKey(request, trustProxy));
      if (!limit.allowed) return sendJson(response, 429, { error: 'Too many requests.' }, { 'Retry-After': String(limit.retryAfter) });
      try {
        const res = await fetchImpl(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat.toFixed(3)}&lon=${lon.toFixed(3)}`, { headers: { 'User-Agent': userAgent }, signal: AbortSignal.timeout(10000) });
        if (!res.ok) throw new Error(`MET ${res.status}`);
        const body = await res.json();
        const exp = Date.parse(res.headers && res.headers.get ? res.headers.get('expires') : '') || now() + 30 * 60 * 1000;
        if (weatherCache.size > 2000) weatherCache.clear();
        weatherCache.set(key, { body, expires: Math.max(exp, now() + 10 * 60 * 1000) });
        return sendJson(response, 200, body, { 'Cache-Control': 'public, max-age=600' });
      } catch (error) {
        logger.error(`[weather] ${error.message}`);
        return sendJson(response, 502, { error: 'Weather is not available right now.' });
      }
    }

    if (pathname === '/api/ai-itinerary') {
      if (!aiEnabled) return sendJson(response, 404, { error: 'Not found.' });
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
