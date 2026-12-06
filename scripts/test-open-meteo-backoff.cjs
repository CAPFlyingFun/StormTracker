// Open-Meteo provider cooldown checks; mocked requests only.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('docs/js/weather.js', 'utf8');
const start = source.indexOf('async function _fetchOMModels(');
const end = source.indexOf('function _buildPartialOmData()', start);
const block = source.slice(start, end);
let now = 1000000;
const urls = [];
let rateLimited = true;
const c = vm.createContext({
  Date: class extends Date { static now() { return now; } },
  Math,
  S: { _locReqId: 7 },
  AbortSignal: { timeout: () => ({}) },
  _blendOMModels: gfs => gfs,
  fetch: async url => {
    urls.push(String(url));
    return rateLimited
      ? { ok: false, status: 429, headers: { get: () => '120' } }
      : { ok: true, status: 200, text: async () => JSON.stringify({ current: { ok: true } }) };
  },
  console: { log() {}, warn() {} },
});
vm.runInContext(block, c);

(async () => {
  assert.equal(await c._fetchOMSequence('?latitude=41&longitude=-87', true, 7), null);
  assert.equal(urls.length, 2, 'one attempt for each public model');
  assert.ok(urls.every(url => url.includes('api.open-meteo.com')));
  assert.ok(urls.every(url => !url.includes('customer-api.open-meteo.com')));
  assert.ok(c.S._omModelsRetryAt >= now + 5 * 60000);

  await c._fetchOMSequence('?latitude=41&longitude=-87', true, 7);
  assert.equal(urls.length, 2, 'cooldown suppresses repeated model requests');

  now = c.S._omModelsRetryAt;
  await c._fetchOMSequence('?latitude=41&longitude=-87', true, 7);
  assert.ok(c.S._omModelsRetryAt >= now + 10 * 60000, 'repeat 429 grows the cooldown');

  rateLimited = false;
  c.S._omModelsRetryAt = 0;
  const recovered = await c._fetchOMSequence('?latitude=41&longitude=-87', true, 7);
  assert.equal(recovered.host, 'api');
  assert.equal(c.S._omModelsRetryAt, 0);
  console.log('PASS Open-Meteo: no unauthorized customer host, exponential 429 cooldown, and recovery');
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
