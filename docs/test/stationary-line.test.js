// v8.01: a narrow heavy line that stays put across RainViewer frames is flagged.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const lm = fs.readFileSync(new URL('../js/linemotion.js', import.meta.url), 'utf8');
const c = vm.createContext({ Math, Date, Float32Array, Uint8Array, Number, console: { log() {} } });
vm.runInContext(lm.replace(/\(function _lmRestore\(\)\{[\s\S]*?\}\)\(\);/, ''), c);
const kx = 69.17 * Math.cos(30.42 * Math.PI / 180), ky = 69;
// a 24 x 4 mi band of 45 dBZ, axis NNE, 80 mi WSW; optionally drifting `mph`
function frames(mph, n = 5) {
  return Array.from({ length: n }, (_, f) => {
    const lat = [], lon = [], dbz = [], shift = mph * f * 10 / 60;
    for (let a = -12; a <= 12; a += 1) for (let w = -2; w <= 2; w += 1) {
      const th = 25 * Math.PI / 180, x = -77 + a * Math.sin(th) + w * Math.cos(th) + shift, y = -20 + a * Math.cos(th) - w * Math.sin(th);
      lat.push(30.42 + y / ky); lon.push(-87.22 + x / kx); dbz.push(45);
    }
    return { vt: f * 600000, lat: Float32Array.from(lat), lon: Float32Array.from(lon), dbz: Float32Array.from(dbz) };
  });
}

test('a line that stays in place for 40 min is found, with where and how long', () => {
  const r = c._lmStationaryLines(frames(0), 30.42, -87.22);
  assert.equal(r.length, 1);
  assert.ok(r[0].lengthMi >= 20 && r[0].widthMi <= 12, JSON.stringify(r[0]));
  assert.ok(Math.abs(r[0].bearing - 255) <= 10, JSON.stringify(r[0]));
  assert.equal(r[0].minutes, 40);
});

test('the same line moving 30 mph is not', () => {
  assert.equal(c._lmStationaryLines(frames(30), 30.42, -87.22).length, 0);
});

test('a big round area that stays put is not a line', () => {
  const blob = Array.from({ length: 5 }, (_, f) => {
    const lat = [], lon = [], dbz = [];
    for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) { lat.push(30 + y / ky); lon.push(-88 + x / kx); dbz.push(45); }
    return { vt: f * 600000, lat: Float32Array.from(lat), lon: Float32Array.from(lon), dbz: Float32Array.from(dbz) };
  });
  assert.equal(c._lmStationaryLines(blob, 30.42, -87.22).length, 0);
});
