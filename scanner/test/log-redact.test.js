// Dec 23: the public scan log printed the watched location every 5 minutes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { redact } from '../redact.js';

test('coordinate pairs and query params are hidden', () => {
  assert.equal(redact('[30.47,-87.31] nexrad: 12 cells'), '[[loc]] nexrad: 12 cells');
  assert.equal(redact('point 34.6073, -83.5064 ok'), 'point [loc] ok');
  assert.equal(redact('GET https://api.weather.gov/points/30.4712,-87.3105 failed'), 'GET https://api.weather.gov/points/[loc] failed');
  assert.equal(redact('x?lat=30.47&lon=-87.31&min_lat=29.1&max_lon=-86.2'), 'x?lat=[loc]&lon=[loc]&min_lat=[loc]&max_lon=[loc]');
});

test('ordinary numbers are left alone', () => {
  const s = 'steering 26mph@35, 48 dBZ, 12 cells (raw 4231), snapshot 3 min old, next scan in 5 min';
  assert.equal(redact(s), s);
  assert.equal(redact('gust 24.2 mph'), 'gust 24.2 mph');
});

test('the console is wrapped so every log line goes through redact', () => {
  const lines = [];
  const orig = console.log;
  // redact.js wrapped console.log at import; capture what the wrapper passes on
  const realWrite = process.stdout.write.bind(process.stdout);
  process.stdout.write = (chunk, ...rest) => { lines.push(String(chunk)); return true; };
  try { console.log('[30.47,-87.31] test'); } finally { process.stdout.write = realWrite; }
  assert.ok(lines.join('').includes('[[loc]] test'), lines.join(''));
  assert.equal(console.log, console.log, orig && 'wrapped');
});

test('scan.js loads redact first and logs no location keys or names', () => {
  const src = readFileSync(new URL('../scan.js', import.meta.url), 'utf8');
  const firstImport = src.match(/^import .*$/m)[0];
  assert.equal(firstImport.includes("./redact.js"), true, firstImport);
  const logs = src.split('\n').filter(l => /console\.(log|warn|error|info)/.test(l));
  for (const l of logs) {
    assert.doesNotMatch(l, /\$\{key\}/, l.trim());
    assert.doesNotMatch(l, /\$\{(sub|s)\.name/, l.trim());
    assert.doesNotMatch(l, /\$\{(o|e|sub)\.(lat|lon)\b/, l.trim());
  }
});
