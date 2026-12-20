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
  const c = vm.createContext(Object.assign({ Math, Date, Float32Array, Number, String, isNaN, AbortSignal,
    console: { log: m => logs.push(m) }, S: { scanRadius: 200, lat: 30.4, lon: -87.2 },
    corfidiVectors: () => ({ mean: { speed: 45 } }), steeringNow: () => ({ speed: 40 }) }, extra || {}));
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
