// v8.54: arrival times follow the rain itself, not the whole rain area.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const rd = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const Z = 7, TX = 33, TY = 50, W = 512, LAT = 34.7, LON = -83.5;
const noise = (() => { const g = []; let s = 7; for (let i = 0; i < 4096; i++) { s = (s * 1103515245 + 12345) % 2147483648; g.push(s / 2147483648); } return (x, y) => g[(((y >> 3) & 63) << 6) | ((x >> 3) & 63)]; })();
function setup() {
  const c = vm.createContext({ Math, Date, Float32Array, Uint8Array, Number, Map, Promise, setTimeout, isFinite, AbortSignal, console: { log() {} }, S: { scanRadius: 200, lat: LAT, lon: LON } });
  vm.runInContext(rd('motion.js'), c);
  vm.runInContext(rd('linemotion.js').replace(/\(function _lmRestore\(\)\{[\s\S]*?\}\)\(\);/, ''), c);
  return c;
}
// textured rain shifted 6 px east and 6 px north every 10 minutes
function frames(c, step) {
  const now = Math.floor(Date.now() / 1000), fr = [], byPath = {};
  for (let k = 0; k < 4; k++) {
    const g = new Uint8Array(W * W);
    for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) g[y * W + x] = 20 + Math.round(30 * noise(x - step * k + 4096, y + step * k + 4096));
    const f = { time: now - (3 - k) * 600, path: 'iem:' + k }; fr.push(f); byPath[f.path] = { g, W, H: W, tiles: 4 };
  }
  c._fmFetchGrid = async p => byPath[p] || null;
  return { fr, now };
}
test('rain moving northeast is measured from the frames', async () => {
  const c = setup(), { fr, now } = frames(c, 6);
  const e = await c._lmEchoFromFrames(fr, Z, TX, TY, 2, LAT, LON, now, 't');
  assert.ok(e, 'measured');
  const want = Math.hypot(6, 6) * c._fmMetresPerPx(LAT, Z) / 1609.34 * 6;
  assert.ok(Math.abs(e.speed - want) <= 3, e.speed + ' vs ' + want); assert.ok(Math.abs(e.direction - 45) <= 5, String(e.direction));
  assert.equal(c.rainMotionNow().speed, e.speed);
  c.S.lat = 30; assert.equal(c.rainMotionNow(), null, 'not reused at another place');
});
test('no rain, or an old answer, gives nothing', async () => {
  const c = setup(), { fr, now } = frames(c, 6);
  c._fmFetchGrid = async () => ({ g: new Uint8Array(W * W), W, H: W, tiles: 4 });
  assert.equal(await c._lmEchoFromFrames(fr, Z, TX, TY, 2, LAT, LON, now, 't'), null);
  const d = setup(), q = frames(d, 6);
  await d._lmEchoFromFrames(q.fr, Z, TX, TY, 2, LAT, LON, q.now - 3600, 't'); assert.equal(d.rainMotionNow(), null);
});
test('arrivals use the rain motion first and LINE only as the fallback', () => {
  const s = rd('storms.js'), a = s.indexOf('function rainMotionBest'), b = s.indexOf('function lineArrivalEstimate');
  const c = vm.createContext({ rainMotionNow: () => ({ direction: 50, speed: 52 }), lineMotionBest: () => ({ direction: 80, speed: 17, source: 'radar' }), nwsMotionBlend: () => null, _nwsNearby: () => [] });
  vm.runInContext(s.slice(a, b), c);
  assert.deepEqual([c.rainMotionBest().direction, c.rainMotionBest().speed], [50, 52]);
  c.rainMotionNow = () => null; assert.equal(c.rainMotionBest().speed, 17);
  assert.match(s, /function lineArrivalEstimate\(\)\{\s*const lm=rainMotionBest\(\)/);
});
