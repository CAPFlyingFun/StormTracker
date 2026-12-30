// v8.28: LINE frames come from the IEM NEXRAD composite in the US, and a pair
// whose rain jumps >3x between frames is skipped (Dec 20 RainViewer frames).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const lm = fs.readFileSync(new URL('../js/linemotion.js', import.meta.url), 'utf8');
const mo = fs.readFileSync(new URL('../js/motion.js', import.meta.url), 'utf8');
function ctx(extra) {
  const logs = [];
  const c = vm.createContext(Object.assign({ Math, Date, Float32Array, Uint8Array, Number, String, isNaN, AbortSignal, netTimeout: ms => AbortSignal.timeout(ms), Map,
    console: { log: m => logs.push(m) }, S: { scanRadius: 200, lat: 30.4, lon: -87.2 },
    corfidiVectors: () => ({ mean: { speed: 45 } }), steeringNow: () => ({ speed: 40 }) }, extra || {}));
  vm.runInContext(mo, c);
  vm.runInContext(lm.replace(/\(function _lmRestore\(\)\{[\s\S]*?\}\)\(\);/, ''), c);
  c.logs = logs;
  return c;
}
function blob(n, shiftMi) {
  const lat = [], lon = [], dbz = [];
  const kx = 69.17 * Math.cos(30.4 * Math.PI / 180), ky = 69;
  let k = 0;
  for (let y = -40; y <= 40 && k < n; y += 2) for (let x = -60; x <= 60 && k < n; x += 2, k++) {
    lat.push(30.4 + y / ky); lon.push(-87.2 + (x + shiftMi) / kx); dbz.push(35);
  }
  return { src: 'frames', refLat: 30.4, refLon: -87.2, lat: Float32Array.from(lat), lon: Float32Array.from(lon), dbz: Float32Array.from(dbz) };
}

test('a pair whose rain jumps more than 3x is skipped, not measured', () => {
  const c = ctx();
  const core = vm.runInContext('_LM_CORE', c);
  const A = Object.assign(blob(1200, 0), { vt: 0 }), B = Object.assign(blob(150, 8), { vt: 20 * 60000 });
  const r = c._lmMeasure(A, B, 'frames', Object.assign({ noStore: true, maxRatio: 3 }, core));
  assert.equal(r, null);
  assert.ok(c.logs.some(l => /rain jumped .* pair skipped/.test(l)), c.logs.join('\n'));
});

test('a steady pair still measures with the guard on', () => {
  const c = ctx();
  const core = vm.runInContext('_LM_CORE', c);
  const A = Object.assign(blob(1200, 0), { vt: 0 }), B = Object.assign(blob(1200, 10), { vt: 20 * 60000 });
  const r = c._lmMeasure(A, B, 'frames', Object.assign({ noStore: true, maxRatio: 3 }, core));
  assert.ok(r && r.ok, JSON.stringify(r) + '\n' + c.logs.join('\n'));
  assert.ok(Math.abs(r.direction - 90) <= 15, JSON.stringify(r));
});

test('NEXRAD frame list: IEM scans thinned to 10-min steps from the newest', async () => {
  const now = Date.now(), t0 = Math.floor(now / 300000) * 300000 - 5 * 60000;
  const scans = [];
  for (let m = 80; m >= 0; m -= 5) scans.push({ ts: new Date(t0 - m * 60000).toISOString() });
  let url = '';
  const c = ctx({ fetch: async u => { url = u; return { ok: true, json: async () => ({ scans }) }; } });
  const fr = await c._lmIemFrames();
  assert.match(url, /radar=USCOMP&product=N0Q&start=/);
  assert.ok(fr.length >= 7, JSON.stringify(fr));
  const newest = fr[fr.length - 1];
  assert.equal(newest.time, t0 / 1000);
  for (const f of fr) {
    assert.match(f.path, /^iem:\d{12}$/);
    assert.equal(((newest.time - f.time) / 60) % 10, 0);
  }
});

test('tile URL and decoder switch on the iem: prefix', () => {
  const c = vm.createContext({ Math, console: { log() {} }, nexradToDbz: () => 1, rvToDbz: () => 2 });
  vm.runInContext(mo, c);
  assert.equal(c._fmTileUrl('iem:202612201350', 7, 32, 52),
    'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612201350/7/32/52.png');
  assert.match(c._fmTileUrl('/v2/radar/abc', 7, 32, 52), /^https:\/\/tilecache\.rainviewer\.com\/v2\/radar\/abc\/256\/7\/32\/52\/2\/1_1\.png$/);
});

test('US frames come from NEXRAD; abroad or on a failed list, RainViewer', async () => {
  const scans = [];
  const t0 = Math.floor(Date.now() / 300000) * 300000;
  for (let m = 60; m >= 0; m -= 5) scans.push({ ts: new Date(t0 - m * 60000).toISOString() });
  const rv = { frames: [{ time: 1, path: '/v2/radar/a' }, { time: 601, path: '/v2/radar/b' }] };
  let listOk = true;
  const c = ctx({ fetch: async () => listOk ? { ok: true, json: async () => ({ scans }) } : { ok: false },
    _fetchRvScanFrames: async () => rv, isUSLocation: (lat) => lat > 24 && lat < 50 });
  const us = await c._fmObservedFrames(30.4, -87.2, 60);
  assert.equal(us.src, 'NEXRAD mosaic');
  assert.ok(us.frames.every(f => /^iem:/.test(f.path)));
  const abroad = await c._fmObservedFrames(51.5, -0.1, 60);
  assert.equal(abroad.src, 'RainViewer');
  listOk = false;
  vm.runInContext('_fmIemListCache = {}', c);
  const fallback = await c._fmObservedFrames(30.4, -87.2, 60);
  assert.equal(fallback.src, 'RainViewer');
});

test('regional trend reports which frames it came from', () => {
  const c = ctx();
  const now = Date.now(), rows = [0, 10, 20].map(m => ({ time: Math.floor((now - (20 - m) * 60000) / 1000), peak: 40, area30: 100, area40: 10 }));
  assert.equal(c._fmRegionalTrend(rows, now, 'NEXRAD mosaic').source, 'NEXRAD mosaic');
  assert.equal(c._fmRegionalTrend(rows, now).source, 'RainViewer');
});

test('pairs that disagree on direction are not a measurement; agreeing pairs are', () => {
  const c = ctx();
  const r = (direction, speedRaw) => ({ direction, speedRaw, r: 0.8 });
  // (the lodge clutter 342/6, 119/1, 303/2 is now stopped by the v8.31
  // minimum-movement rule, tested below, not by direction agreement)
  const pns = c._lmMedianVector([r(82, 37), r(82, 43), r(81, 36)]);
  assert.ok(pns.agree > 0.95, JSON.stringify(pns));
  const oneOdd = c._lmMedianVector([r(63, 27), r(59, 35), r(68, 32), r(225, 6), r(63, 40)]);
  assert.ok(oneOdd.agree >= vm.runInContext('_LMF_MIN_AGREE', c), JSON.stringify(oneOdd));
});

test('v8.31: slow pairs do not vote; the rest vote by speed', () => {
  const c = ctx();
  const r = (direction, speed) => ({ direction, speed, speedRaw: speed, r: 0.8 });
  const MIN = vm.runInContext('_LMF_MIN_AGREE', c), MOVE = vm.runInContext('_LMF_MIN_MOVE_MPH', c);
  const moving = a => a.filter(x => x.speed >= MOVE);
  // Pensacola 19:17Z: three agree, one slower odd pair — kept
  const pns = c._lmMedianVector(moving([r(232, 13), r(72, 37), r(67, 26), r(47, 32)]));
  assert.ok(pns.agree >= MIN, JSON.stringify(pns));
  assert.ok(pns.direction > 40 && pns.direction < 90, JSON.stringify(pns));
  // lodge 17:18Z and 18:18Z: under two moving pairs — no measurement
  assert.ok(moving([r(342, 6), r(119, 1), r(303, 2)]).length < 2);
  assert.equal(moving([r(329, 0), r(246, 3), r(297, 2)]).length, 0);
  // lodge 19:18Z: two moving pairs pointing opposite ways — rejected
  const lodge = c._lmMedianVector(moving([r(261, 1), r(102, 0), r(70, 7), r(271, 18)]));
  assert.ok(lodge.agree < MIN, JSON.stringify(lodge));
});
