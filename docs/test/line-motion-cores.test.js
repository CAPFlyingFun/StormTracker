// v7.98: LINE follows the heavier cores over 20-min pairs (Dec 13 lab).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../js/linemotion.js', import.meta.url), 'utf8');
function ctx() {
  const c = vm.createContext({ Math, Date, Float32Array, Number, console: { log() {} }, S: { scanRadius: 200, lat: 30.4, lon: -87.2 },
    corfidiVectors: () => ({ mean: { speed: 45 } }), steeringNow: () => ({ speed: 40 }) });
  vm.runInContext(src.replace(/\(function _lmRestore\(\)\{[\s\S]*?\}\)\(\);/, ''), c);
  return c;
}
// a big 25 dBZ shield that stays put, with 45 dBZ cores sliding 30 mph toward 63°
function snap(c, tMin) {
  const lat = [], lon = [], dbz = [];
  const kx = 69.17 * Math.cos(30.4 * Math.PI / 180), ky = 69;
  for (let y = -120; y <= 120; y += 1.5) for (let x = -150; x <= 150; x += 1.5) {
    if (y > 40 || y < -60) continue;
    lat.push(30.4 + y / ky); lon.push(-87.2 + x / kx); dbz.push(25);
  }
  const d = 30 * tMin / 60, th = 63 * Math.PI / 180;
  for (const [cx, cy] of [[-80, -20], [-40, -30], [0, -10], [40, -40], [80, -25], [-100, 10]]) {
    for (let y = -6; y <= 6; y += 1.5) for (let x = -10; x <= 10; x += 1.5) {
      const X = cx + x + d * Math.sin(th), Y = cy + y + d * Math.cos(th);
      lat.push(30.4 + Y / ky); lon.push(-87.2 + X / kx); dbz.push(45);
    }
  }
  return { vt: tMin * 60000, src: 'frames', refLat: 30.4, refLon: -87.2, lat: Float32Array.from(lat), lon: Float32Array.from(lon), dbz: Float32Array.from(dbz) };
}

test('cores >=30 dBZ over 20 min see the motion the whole-shield envelope hides', () => {
  const c = ctx();
  const A = snap(c, 0), B = snap(c, 20);
  const cores = c._lmMeasure(A, B, 'frames', Object.assign({ noStore: true }, vm.runInContext('_LM_CORE', c)));
  assert.ok(Math.abs(cores.speed - 30) <= 4, JSON.stringify(cores));
  assert.ok(Math.abs(cores.direction - 63) <= 10, JSON.stringify(cores));
  const envelope = c._lmMeasure(A, B, 'frames', { noStore: true });
  assert.ok(envelope.speed < cores.speed - 5, 'old envelope settings: ' + JSON.stringify(envelope));
});

test('the median of pair vectors ignores one odd pair', () => {
  const c = ctx();
  const r = (direction, speedRaw) => ({ direction, speedRaw, r: 0.8 });
  const m = c._lmMedianVector([r(63, 27), r(59, 35), r(68, 32), r(225, 6), r(63, 40)]);
  assert.ok(Math.abs(m.direction - 63) <= 6, JSON.stringify(m));
  assert.ok(m.speed >= 25 && m.speed <= 36, JSON.stringify(m));
});
