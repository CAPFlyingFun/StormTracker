// v8.82: EPA AirNow's public file -> compact copy -> Worker -> the areas near a place.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import worker from '../index.js';
import { parseAreas } from '../../scanner/airnow.js';
const text = readFileSync(new URL('../../scanner/test/fixtures/airnow-sample.dat', import.meta.url), 'utf8');
const NOW = Date.UTC(2027, 0, 1, 12, 21), areas = parseAreas(text, NOW), by = n => areas.find(a => a.n === n);
test('observed rows only, every pollutant, times to UTC from the local zone', () => {
  const p = by('Pensacola'); assert.equal(p.s, 'FL'); assert.deepEqual([p.v.pm25[0], p.v.pm10[0], p.v.o3[0]], [173, 73, 19]);
  assert.equal(p.v.pm25[1] * 1000, Date.UTC(2027, 0, 1, 12), '6:00 CST'); assert.equal(by('Gainesville').v.pm25[1] * 1000, Date.UTC(2027, 0, 1, 12), '7:00 EST');
  assert.equal(by('Altoona').v.pm25[0], 57, 'not the forecast 45'); assert.equal(by('Somewhere'), undefined, 'unknown zone');
});
test('old rows and broken lines are left out', () => {
  assert.equal(parseAreas(text, NOW + 7 * 36e5).length, 0);
  assert.deepEqual(parseAreas('x|y\n\n01/01/27|01/01/27|7:00|EST|0|O|Y|A|GA|||PM2.5|50\n01/01/27|01/01/27|7:00|EST|0|O|Y|A|GA|34|-84|PM2.5||Good', NOW), []);
});
const rows = new Map();
const DB = { prepare(sql) { let a = []; return { bind(...x) { a = x; return this; }, async first() { return rows.has(a[0]) ? { value: rows.get(a[0]) } : null; }, async run() { if (/^INSERT/.test(sql)) rows.set(a[0], a[1]); return {}; } }; } };
const call = (path, opt) => worker.fetch(new Request('https://w' + path, opt), { DB, SCANNER_SECRET: 's' }, { waitUntil() {} });
const post = (body, secret) => call('/airnow-ingest', { method: 'POST', headers: { 'x-scanner-secret': secret }, body });
test('the Worker keeps it, needs the secret, and serves only nearby areas', async () => {
  const body = JSON.stringify({ fetched: NOW / 1000, areas });
  assert.equal((await call('/airnow?lat=30.4&lon=-87.2')).status, 404);
  assert.equal((await post(body, 'wrong')).status, 401); assert.equal((await post('{}', 's')).status, 400); assert.equal((await post('nope', 's')).status, 400); assert.equal(rows.size, 0);
  assert.equal((await post(body, 's')).status, 200);
  const r = await call('/airnow?lat=30.4&lon=-87.2'), j = await r.json();
  assert.equal(r.headers.get('Access-Control-Allow-Origin'), '*'); assert.deepEqual(j.areas.map(a => a.n).sort(), ['Mobile', 'Pensacola']);
  assert.deepEqual((await (await call('/airnow?lat=34.6&lon=-83.5')).json()).areas.map(a => a.n), ['Gainesville']);
  assert.deepEqual((await (await call('/airnow?lat=45&lon=-110')).json()).areas, []);
  assert.deepEqual(await (await call('/airnow?status=1')).json(), { fetched: NOW / 1000, areas: areas.length });
  assert.equal((await call('/airnow')).status, 400);
});
