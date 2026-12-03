'use strict';

const fs = require('node:fs');

// Loads KEY=value lines from a .env file without overriding real environment variables.
function loadEnvironment(file, target = process.env) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (match && !target[match[1]]) target[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
  }
}

module.exports = { loadEnvironment };
