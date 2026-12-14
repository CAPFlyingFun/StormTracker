// v8.00: "raining now until …" reads the rain field upstream, not one cell's pass.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const w = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
const a = w.indexOf('const _RCS_HALF_MI'), b = w.indexOf('function rainOverUserNow(', a);
function ctx(pts, line, steer = null) {
  const c = vm.createContext({ Math, Float32Array, S: { lat: 30.42, lon: -87.22, _rawScanPts: pts }, getRainFloorDbz: () => 25, lineMotionBest: () => line, steeringNow: () => steer });
  vm.runInContext(w.slice(a, b), c);
  return c;
}
// rain from 0 to `len` mi upstream (motion toward 63°, so upstream is 243°), with optional holes
function strip(len, holes = []) {
  const kx = 69.17 * Math.cos(30.42 * Math.PI / 180), ky = 69, th = 243 * Math.PI / 180, pts = [];
  for (let d = 0; d <= len; d += 2) {
    if (holes.some(([s, e]) => d >= s && d <= e)) continue;
    for (const off of [-1.5, 0, 1.5]) {
      const x = Math.sin(th) * d + Math.cos(th) * off, y = Math.cos(th) * d - Math.sin(th) * off;
      pts.push({ lat: 30.42 + y / ky, lng: -87.22 + x / kx, dbz: 35 });
    }
  }
  return pts;
}
const measured = { direction: 63, speed: 20, source: 'radar' };

test('a 60-mile shield at 20 mph lasts about three hours, not one cell pass', () => {
  const r = ctx(strip(60), measured)._rcShieldAhead(720);
  assert.ok(Math.abs(r.endMin - 183) <= 8, JSON.stringify(r));
});

test('small holes are not the end; a 10-minute gap is', () => {
  assert.ok(ctx(strip(60, [[20, 22]]), measured)._rcShieldAhead(720).endMin > 150);
  const r = ctx(strip(60, [[20, 30]]), measured)._rcShieldAhead(720);
  assert.ok(r.endMin < 70 && r.endMin > 50, JSON.stringify(r));
});

test('only a measured rain-area motion is used, never the wind guess', () => {
  assert.equal(ctx(strip(60), { direction: 63, speed: 50, source: 'corfidi' })._rcShieldAhead(720), null);
  assert.equal(ctx(strip(60), null)._rcShieldAhead(720), null);
});

test('v8.01: light fringes do not extend it, and the faster of rain-area and cell speed is used', () => {
  const pts = strip(60);
  for (const p of pts) p.dbz = 27;                                   // light rain only
  assert.equal(ctx(pts, measured)._rcShieldAhead(720), null, 'under 30 dBZ upstream is not "more rain"');
  const r = ctx(strip(60), measured, { speed: 40 })._rcShieldAhead(720);
  assert.ok(Math.abs(r.endMin - 92) <= 6, JSON.stringify(r));        // 61 mi at 40 mph
});
