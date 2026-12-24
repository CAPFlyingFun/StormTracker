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
function strip(len, holes = [], half = 12) {
  const kx = 69.17 * Math.cos(30.42 * Math.PI / 180), ky = 69, th = 243 * Math.PI / 180, pts = [];
  for (let d = 0; d <= len; d += 1) {
    if (holes.some(([s, e]) => d >= s && d <= e)) continue;
    for (let off = -half; off <= half; off += 1.5) {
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

test('v8.57: upstream rain counts from the user\'s own rain level, never under 20 dBZ', () => {
  const run = (dbz, floor) => { const pts = strip(60); for (const p of pts) p.dbz = dbz; const c = ctx(pts, measured); c.getRainFloorDbz = () => floor; return c._rcShieldAhead(720); };
  assert.ok(run(22, 15).endMin > 150, 'light rain counts at a 15 dBZ setting');
  assert.equal(run(22, 25), null, 'but not at the default 25');
  assert.equal(run(17, 15), null, 'faint echo under 20 never does');
});

test('v8.01: the faster of rain-area and cell speed is used', () => {
  const r = ctx(strip(60), measured, { speed: 40 })._rcShieldAhead(720);
  assert.ok(Math.abs(r.endMin - 92) <= 6, JSON.stringify(r));        // 61 mi at 40 mph
});

test('v8.57: a few degrees of change in the measured direction barely moves the end', () => {
  // an 8-mile-wide band, 60 mi long, along 243 degrees upstream
  const kx = 69.17 * Math.cos(30.42 * Math.PI / 180), ky = 69, th = 243 * Math.PI / 180, pts = [];
  for (let d = 0; d <= 60; d++) for (let off = -4; off <= 4; off++) {
    const x = Math.sin(th) * d + Math.cos(th) * off, y = Math.cos(th) * d - Math.sin(th) * off;
    pts.push({ lat: 30.42 + y / ky, lng: -87.22 + x / kx, dbz: 35 });
  }
  const end = dir => ctx(pts, { direction: dir, speed: 40, source: 'radar' })._rcShieldAhead(720).endMin;
  for (const d of [60, 62, 64, 66]) assert.ok(Math.abs(end(d) - end(63)) <= 10, d + ': ' + end(d) + ' vs ' + end(63));
});

test('v8.57: a streak too thin to stay on course ends early rather than promising hours', () => {
  const r = ctx(strip(60, [], 1.5), measured)._rcShieldAhead(720);
  assert.ok(r.endMin > 45 && r.endMin < 120, JSON.stringify(r));     // 3 mi wide, 60 mi long
});

test('v8.57: a normal scan with points 2.6 miles apart gives the same end as a close one', () => {
  const kx = 69.17 * Math.cos(30.42 * Math.PI / 180), th = 243 * Math.PI / 180;
  const area = sp => { const o = []; for (let y = -80; y <= 80; y += sp) for (let x = -80; x <= 80; x += sp) { const up = x * Math.sin(th) + y * Math.cos(th); if (up >= -5 && up <= 60) o.push({ lat: 30.42 + y / 69, lng: -87.22 + x / kx, dbz: 35 }); } return o; };
  const end = sp => ctx(area(sp), { direction: 63, speed: 40, source: 'radar' })._rcShieldAhead(720).endMin;
  assert.ok(Math.abs(end(2.6) - end(1)) <= 8, end(2.6) + ' vs ' + end(1));
});

test('v8.57: the rain\'s own motion joins the paths and its speed counts', () => {
  const c = ctx(strip(60), measured); c.rainMotionNow = () => ({ direction: 63, speed: 40 });
  const r = c._rcShieldAhead(720);
  assert.ok(Math.abs(r.endMin - 92) <= 8, JSON.stringify(r));
});
