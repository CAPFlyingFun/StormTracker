// v8.62: a rain band that will slide past gets no arrival time.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const s = fs.readFileSync(new URL('../js/storms.js', import.meta.url), 'utf8');
const src = s.slice(s.indexOf('const _FE_MIN_DBZ=30'), s.indexOf("if(typeof window!=='undefined')window.lineFrontEta"));
const LAT = 34, LON = -84, KX = 69.17 * Math.cos(LAT * Math.PI / 180);
// a band along the direction "axis" (deg), 120 mi long and 12 mi wide, centred at x,y miles from you
function band(x, y, axis) {
  const a = axis * Math.PI / 180, ux = Math.sin(a), uy = Math.cos(a), P = [];
  for (let l = -60; l <= 60; l += 3) for (let w = -6; w <= 6; w += 3) P.push({ lat: LAT + (y + l * uy - w * ux) / 69, lng: LON + (x + l * ux + w * uy) / KX, dbz: 40 });
  return P;
}
function run(pts, direction, speed) {
  const c = vm.createContext({ Math, Map, Set, S: { lat: LAT, lon: LON, _rawScanPts: pts }, lineMotionBest: () => ({ direction, speed, source: 'radar' }) });
  vm.runInContext(src, c);
  return c.lineFrontEta();
}
test('lodge, Dec 25: a band to the southeast sliding north-northeast gets no arrival', () => {
  const r = run(band(100, -110, 60), 32, 71);
  assert.ok(r.isLine && r.closingMph > 10, 'the endless-band maths would have given a time: ' + JSON.stringify(r));
  assert.equal(r.missesYou, true); assert.equal(r.etaMin, undefined);
});
test('a band coming straight at you keeps its time', () => {
  const r = run(band(-100, 0, 0), 90, 40);
  assert.equal(r.missesYou, undefined); assert.ok(Math.abs(r.etaMin - 141) <= 6, String(r.etaMin)); assert.ok(r.missMi <= 3);
});
test('a band whose end passes 40 mi away keeps its time (it can grow)', () => {
  const r = run(band(-100, 100, 0), 90, 40);
  assert.ok(r.missMi >= 35 && r.missMi <= 45, String(r.missMi)); assert.ok(r.etaMin > 0);
});
test('the same band passing 80 mi away does not', () => {
  assert.equal(run(band(-100, 140, 0), 90, 40).etaMin, undefined);
});
