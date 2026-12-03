'use strict';

const http = require('node:http');
const path = require('node:path');
const { loadEnvironment } = require('./lib/env');
const { createApp } = require('./app');

loadEnvironment(path.join(__dirname, '..', '.env'));

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '0.0.0.0';
const server = http.createServer(createApp());

server.listen(port, host, () => console.log(`Itinerarium is running at http://localhost:${port}`));

function shutdown(signal) {
  console.log(`${signal} received, closing server.`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10_000).unref();
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
