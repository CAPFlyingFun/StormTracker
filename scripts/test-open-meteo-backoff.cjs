// Main weather feed retains the v7.73 Open-Meteo retry/fallback behavior.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('docs/js/weather.js', 'utf8');
const start = source.indexOf('async function _fetchOMModels(');
const end = source.indexOf('function _buildPartialOmData()', start);
const block = source.slice(start, end);
const urls = [];
let mode = 'api-success';
const c = vm.createContext({
  S: { _locReqId: 7 },
  AbortSignal: { timeout: () => ({}) },
  _blendOMModels: gfs => gfs,
  setTimeout: fn => { fn(); return 1; },
  fetch: async url => {
    const value = String(url);
    urls.push(value);
    if (value.includes('customer-api.open-meteo.com')) {
      return mode === 'fallback-401'
        ? { ok: false, status: 401 }
        : { ok: true, status: 200, text: async () => JSON.stringify({ current: { ok: true } }) };
    }
    if (mode === 'api-success') {
      return { ok: true, status: 200, text: async () => JSON.stringify({ current: { ok: true } }) };
    }
    return { ok: false, status: 429 };
  },
  console: { log() {}, warn() {} },
});
vm.runInContext(block, c);

(async () => {
  const primary = await c._fetchOMSequence('?latitude=41&longitude=-87', true, 7);
  assert.equal(primary.host, 'api');
  assert.equal(urls.length, 2, 'use both public model requests first');
  assert.ok(urls.every(url => url.includes('api.open-meteo.com')));

  urls.length = 0;
  mode = 'fallback-success';
  const recovered = await c._fetchOMSequence('?latitude=41&longitude=-87', true, 7);
  assert.equal(recovered.host, 'customer-api');
  assert.equal(urls.length, 6, 'retry public models once, then try customer host');
  assert.ok(urls.slice(0, 4).every(url => url.includes('api.open-meteo.com')));
  assert.ok(urls.slice(4).every(url => url.includes('customer-api.open-meteo.com')));

  urls.length = 0;
  mode = 'fallback-401';
  assert.equal(await c._fetchOMSequence('?latitude=41&longitude=-87', true, 7), null);
  assert.equal(urls.length, 6, 'a failed sibling host returns cleanly');

  urls.length = 0;
  c.S._locReqId = 8;
  assert.equal(await c._fetchOMSequence('?latitude=41&longitude=-87', true, 7), null);
  assert.equal(urls.length, 0, 'a stale location request makes no provider calls');
  console.log('PASS Open-Meteo: v7.73 public retry and sibling fallback restored for main weather only');
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
