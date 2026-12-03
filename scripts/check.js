'use strict';

// Syntax-checks every browser and server script without needing a bundler.
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const dirs = ['www/js', 'server', 'server/lib', 'test'];
let count = 0;
for (const dir of dirs) {
  for (const name of fs.readdirSync(path.join(root, dir))) {
    if (!name.endsWith('.js')) continue;
    execFileSync(process.execPath, ['--check', path.join(root, dir, name)], { stdio: 'inherit' });
    count += 1;
  }
}

// Every script referenced by www/index.html must exist.
const html = fs.readFileSync(path.join(root, 'www/index.html'), 'utf8');
for (const [, src] of html.matchAll(/<(?:script|link)[^>]+(?:src|href)="(?!https?:)([^"]+)"/g)) {
  if (!fs.existsSync(path.join(root, 'www', src))) throw new Error(`www/index.html references missing file: ${src}`);
}
console.log(`Checked ${count} scripts and all local references in www/index.html.`);
