'use strict';

const http = require('node:http');
const { createApp } = require('../server/app');

// Starts the app on a random port and returns a base URL plus a close function.
async function startServer(options = {}) {
  const server = http.createServer(createApp({ logger: { error() {} }, ...options }));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return { baseUrl: `http://127.0.0.1:${port}`, close: () => new Promise((resolve) => server.close(resolve)) };
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

// A fake upstream for Nominatim, Overpass and NVIDIA NIM.
function fakeUpstream({ modelContent, nimStatus = 200, places = 6 } = {}) {
  const calls = [];
  const elements = Array.from({ length: places }, (_, i) => ({
    type: 'node', id: i + 1, lat: 41.9 + i / 1000, lon: 12.49 + i / 1000,
    tags: { name: `Place ${i + 1}`, tourism: i % 2 ? 'museum' : 'attraction' }
  }));
  async function fetchImpl(url, options = {}) {
    calls.push({ url: String(url), options });
    if (String(url).includes('nominatim')) return jsonResponse([{ lat: '41.9', lon: '12.49', display_name: 'Rome, Italy' }]);
    if (String(url).includes('overpass')) return jsonResponse({ elements });
    if (String(url).includes('nvidia')) {
      if (nimStatus !== 200) return jsonResponse({ error: { message: 'upstream failure' } }, nimStatus);
      return jsonResponse({ choices: [{ message: { content: modelContent } }] });
    }
    throw new Error(`Unexpected URL ${url}`);
  }
  return { fetchImpl, calls };
}

module.exports = { startServer, fakeUpstream };
