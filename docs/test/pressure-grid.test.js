import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.netTimeout = ms => AbortSignal.timeout(ms);   // v8.76: net.js
const src = readFileSync(new URL('../js/fronts.js', import.meta.url), 'utf8');
const a = src.indexOf('const _PG_N='), b = src.indexOf('function maybeFetchPressureGrid');
const load = fetch => new Function('fetch', 'console', src.slice(a, b) + ';return fetchPressureGrid')(fetch, { log() {} });
const reply = url => {
  const vars = new URL(url).searchParams.get('hourly').split(',');
  const hourly = { time: ['2026-12-23T18:00'] }; for (const v of vars) hourly[v] = [1];
  return { ok: true, status: 200, headers: new Headers(), json: async () => Array.from({ length: 361 }, () => ({ latitude: 30, longitude: -87, hourly })) };
};
const isFull = u => /wind_speed_500hPa/.test(decodeURIComponent(u));
test('the grid carries storm-level winds in one request', async () => {
  const seen = [], g = await load(async u => { seen.push(u); return reply(u) })(30, -87);
  assert.equal(seen.length, 1); assert.ok(g.wind_speed_500hPa && g.pressure_msl);
});
test('refused for budget: the surface-only grid is used, so the front map survives', async () => {
  for (const status of [503, 429]) {
    const seen = [], g = await load(async u => { seen.push(isFull(u)); return isFull(u) ? { ok: false, status, headers: new Headers() } : reply(u) })(30, -87);
    assert.deepEqual(seen, [true, false]); assert.ok(g.pressure_msl); assert.equal(g.wind_speed_500hPa, undefined);
  }
});
test('other failures are not retried', async () => {
  let n = 0; await assert.rejects(load(async () => { n++; return { ok: false, status: 400, headers: new Headers() } })(30, -87)); assert.equal(n, 1);
});
