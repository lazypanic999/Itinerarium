'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { startServer, fakeUpstream } = require('./helpers');

const request = { destination: 'Rome, Italy', startDate: '2026-12-24', dayCount: 1, language: 'en' };
const modelContent = JSON.stringify({ days: [{ activities: [
  { time: '09:00', placeId: 'node-1', title: 'Morning walk', category: 'gezi' },
  { time: '12:00', placeId: 'node-2', title: 'Museum', category: 'muze' }
] }] });

function post(baseUrl, body) {
  return fetch(`${baseUrl}/api/ai-itinerary`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body) });
}

test('health reports status and whether AI is configured', async (t) => {
  const server = await startServer({ env: {} });
  t.after(server.close);
  const response = await fetch(`${server.baseUrl}/api/health`);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.status, 'ok');
  assert.equal(body.ai, false);
});

test('static files are served with the right content types', async (t) => {
  const server = await startServer({ env: {} });
  t.after(server.close);
  const html = await fetch(`${server.baseUrl}/`);
  assert.equal(html.status, 200);
  assert.match(html.headers.get('content-type'), /text\/html/);
  const css = await fetch(`${server.baseUrl}/css/app.css`);
  assert.match(css.headers.get('content-type'), /text\/css/);
  const font = await fetch(`${server.baseUrl}/fonts/jost.woff`);
  assert.equal(font.headers.get('content-type'), 'font/woff');
  const js = await fetch(`${server.baseUrl}/js/main.js`);
  assert.match(js.headers.get('content-type'), /javascript/);
  assert.equal(js.headers.get('x-content-type-options'), 'nosniff');
});

test('path traversal and unknown API routes return 404', async (t) => {
  const server = await startServer({ env: {} });
  t.after(server.close);
  assert.equal((await fetch(`${server.baseUrl}/..%2fpackage.json`)).status, 404);
  assert.equal((await fetch(`${server.baseUrl}/api/nope`)).status, 404);
});

test('AI endpoint stays off unless enabled with a key', async (t) => {
  const server = await startServer({ env: { NVIDIA_API_KEY: 'only-a-key' } });
  t.after(server.close);
  const response = await post(server.baseUrl, request);
  assert.equal(response.status, 404);
});

test('AI endpoint validates input before calling upstream', async (t) => {
  const upstream = fakeUpstream({ modelContent });
  const server = await startServer({ env: { AI_ENABLED: '1', NVIDIA_API_KEY: 'test' }, fetchImpl: upstream.fetchImpl });
  t.after(server.close);
  assert.equal((await post(server.baseUrl, { ...request, dayCount: 0 })).status, 400);
  assert.equal((await post(server.baseUrl, '{broken')).status, 400);
  assert.equal(upstream.calls.length, 0);
});

test('AI endpoint returns a verified itinerary and keeps the key server-side', async (t) => {
  const upstream = fakeUpstream({ modelContent });
  const server = await startServer({ env: { AI_ENABLED: '1', NVIDIA_API_KEY: 'secret-key' }, fetchImpl: upstream.fetchImpl });
  t.after(server.close);
  const response = await post(server.baseUrl, request);
  assert.equal(response.status, 200);
  const text = await response.text();
  assert.ok(!text.includes('secret-key'));
  const plan = JSON.parse(text);
  assert.equal(plan.days[0].activities[0].place.name, 'Place 1');
  const nim = upstream.calls.find((c) => c.url.includes('nvidia'));
  assert.equal(nim.options.headers.Authorization, 'Bearer secret-key');
});

test('AI endpoint maps upstream failures to 502', async (t) => {
  const upstream = fakeUpstream({ nimStatus: 500 });
  const server = await startServer({ env: { AI_ENABLED: '1', NVIDIA_API_KEY: 'test' }, fetchImpl: upstream.fetchImpl });
  t.after(server.close);
  assert.equal((await post(server.baseUrl, request)).status, 502);
});

test('AI endpoint is rate limited per client', async (t) => {
  const upstream = fakeUpstream({ modelContent });
  const server = await startServer({ env: { AI_ENABLED: '1', NVIDIA_API_KEY: 'test', AI_RATE_LIMIT: '2' }, fetchImpl: upstream.fetchImpl });
  t.after(server.close);
  assert.equal((await post(server.baseUrl, request)).status, 200);
  assert.equal((await post(server.baseUrl, request)).status, 200);
  const limited = await post(server.baseUrl, request);
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get('retry-after')) > 0);
});

test('oversized bodies are rejected with 413', async (t) => {
  const server = await startServer({ env: { AI_ENABLED: '1', NVIDIA_API_KEY: 'test' }, fetchImpl: fakeUpstream({ modelContent }).fetchImpl });
  t.after(server.close);
  const response = await post(server.baseUrl, { ...request, interests: 'x'.repeat(200_000) }).catch((e) => e);
  assert.ok(response instanceof Error || response.status === 413);
});

test('weather proxy sends an identifying User-Agent and caches by rounded coordinates', async (t) => {
  let calls = 0, ua = '';
  const fetchImpl = async (url, opts) => {
    calls++; ua = opts.headers['User-Agent'];
    assert.match(String(url), /api\.met\.no\/weatherapi\/locationforecast\/2\.0\/compact\?lat=41\.890&lon=12\.480/);
    return { ok: true, status: 200, headers: { get: () => new Date(Date.now() + 3600e3).toUTCString() }, json: async () => ({ properties: { timeseries: [] } }) };
  };
  const server = await startServer({ env: {}, fetchImpl });
  t.after(() => server.close());
  const a = await fetch(`${server.baseUrl}/api/weather?lat=41.89012&lon=12.48001`);
  const b = await fetch(`${server.baseUrl}/api/weather?lat=41.8904&lon=12.4799`);
  assert.equal(a.status, 200); assert.equal(b.status, 200);
  assert.equal(calls, 1);
  assert.match(ua, /Itinerarium/);
});

test('weather proxy rejects missing coordinates', async (t) => {
  const server = await startServer({ env: {} });
  t.after(() => server.close());
  const r = await fetch(`${server.baseUrl}/api/weather?lat=abc`);
  assert.equal(r.status, 400);
});
