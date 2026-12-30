// v8.78: failed radar images are asked for once more, then filled from RainViewer.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const radar = fs.readFileSync(new URL('../js/radar.js', import.meta.url), 'utf8');
const weather = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
const src = radar.slice(radar.indexOf('const RADAR_RETRY_MS'), radar.indexOf('async function runRadarScan'));
const lonToTileX = (lon, z) => Math.floor((lon + 180) / 360 * 2 ** z);
const latToTileY = (lat, z) => { const r = lat * Math.PI / 180; return Math.floor((1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * 2 ** z); };
const mid = (tx, ty, z) => ({ lng: (tx + .5) * 360 / 2 ** z - 180, lat: Math.atan(Math.sinh(Math.PI * (1 - 2 * (ty + .5) / 2 ** z))) * 180 / Math.PI });
const load = (rvTile, over = {}) => {
  const asked = [], S = { _corruptTiles: 2 };
  const c = vm.createContext({ S, Date, Map, Set, Math, Promise, lonToTileX, latToTileY, rvToDbz: 'rv', setTimeout: f => setTimeout(f, 0), netWaitMs: ms => ms, radarMaxNative: () => 7,
    _fetchRvScanFrames: async () => ({ tilePath: '/v2/radar/1' }),
    scanTileForPoints: async (url, x, y, z, fn) => { asked.push({ url, x, y, z, fn }); return rvTile(x, y, z); }, ...over });
  vm.runInContext(src, c); return { c, S, asked };
};
const o = { minDbz: 15, radiusMi: 200, step: 2, lat: 34.6, lon: -83.5 };
test('only the failed images are asked again, once', async () => {
  const { c, S } = load(() => []), again = [], res = [[], null, [1], null];
  const n = await c._retryFailedTiles(['a', 'b', 'c', 'd'], res, Date.now(), async (t, second) => { again.push(t + second); return t === 'b' ? [7] : null; });
  assert.equal(n, 1); assert.deepEqual(again, ['btrue', 'dtrue']); assert.deepEqual(res, [[], [7], [1], null]); assert.equal(S._corruptTiles, 0);
});
test('no second try when nothing failed, everything failed, or the failures were slow', async () => {
  const { c } = load(() => []), no = async () => { throw new Error('asked again'); };
  assert.equal(await c._retryFailedTiles(['a'], [[]], Date.now(), no), 0);
  assert.equal(await c._retryFailedTiles(['a', 'b'], [null, null], Date.now(), no), 0);
  assert.equal(await c._retryFailedTiles(['a', 'b'], [null, []], Date.now() - 13000, no), 0);
});
test('RainViewer fills only the missing squares', async () => {
  const rain = [mid(68, 102, 8), mid(69, 102, 8), mid(68, 103, 8)];   // all inside RainViewer 7/34/51
  const { c, S, asked } = load((x, y) => (x === 34 && y === 51 ? rain : []));
  const r = await c._fillRadarHoles([{ tx: 68, ty: 102 }, { tx: 70, ty: 100 }], 8, o);
  assert.equal(r.points.length, 1); assert.equal(r.points[0], rain[0]); assert.equal(r.missing.length, 0);
  assert.equal(asked.length, 2); assert.match(asked[0].url, /tilecache\.rainviewer\.com\/v2\/radar\/1\/256\/7\/34\/51\//); assert.equal(asked[0].fn, 'rv');
  assert.equal(S._corruptTiles, 2, 'a garbled RainViewer image is not blamed on NOAA');
});
test('four neighbours share one RainViewer image, also at the deep overhead zoom', async () => {
  const { c, asked } = load(() => []);
  await c._fillRadarHoles([{ tx: 68, ty: 102 }, { tx: 69, ty: 102 }, { tx: 68, ty: 103 }, { tx: 69, ty: 103 }], 8, o); assert.equal(asked.length, 1);
  await c._fillRadarHoles([{ tx: 68 * 8 + 3, ty: 102 * 8 + 1 }], 11, o); assert.deepEqual([asked[1].x, asked[1].y, asked[1].z], [34, 51, 7]);
});
test('squares RainViewer cannot give stay missing', async () => {
  const { c } = load((x) => (x === 34 ? null : []));
  assert.equal(JSON.stringify((await c._fillRadarHoles([{ tx: 68, ty: 102 }, { tx: 70, ty: 100 }], 8, o)).missing), '[{"tx":68,"ty":102}]');
  const down = load(() => [], { _fetchRvScanFrames: async () => null });
  assert.equal((await down.c._fillRadarHoles([{ tx: 1, ty: 1 }], 8, o)).missing.length, 1);
});
test('the scan uses both, and the card says so', () => {
  const run = radar.slice(radar.indexOf('async function runRadarScan'), radar.indexOf('async function runRadarScan') + 12000);
  assert.ok(run.indexOf('_retryFailedTiles(') < run.indexOf('_fillRadarHoles(') && run.indexOf('_fillRadarHoles(') < run.indexOf('lightningContradictsRadar('));
  assert.match(weather, /RainViewer radar fills those areas/);
  assert.equal((radar.match(/filledTiles:result\.filledTiles/g) || []).length, 3);
});
