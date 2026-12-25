// v8.61: a lone far dot does not pick the "projected to pass" message.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const s = fs.readFileSync(new URL('../js/storms.js', import.meta.url), 'utf8');
const src = s.slice(s.indexOf('const _LA_LONE_FAR_MI'), s.indexOf("if(typeof window!=='undefined')window.lineArrivalEstimate"));
const LAT = 30, LON = -90, KX = 69.17 * Math.cos(LAT * Math.PI / 180);
const at = (x, y, dbz = 26) => ({ lat: LAT + y / 69, lng: LON + x / KX, dbz });
// rain moves due east at 55 mph
function run(pts) {
  const c = vm.createContext({ Math, S: { lat: LAT, lon: LON, _rawScanPts: pts }, rainMotionBest: () => ({ speed: 55, direction: 90, source: 'radar' }),
    degToDir: d => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(d / 45) % 8], heavierBehind: () => null, _LA_MIN_DBZ: 20, _LA_HIT_MI: 3, _LA_MAX_H: 6, _HB_MI: 3 });
  vm.runInContext(src, c);
  return c.lineArrivalEstimate();
}
const cluster = [at(-60, -150), at(-64, -150), at(-60, -155), at(-68, -152)];
test('a lone dot passing 120 mi north gives way to the real rain to the south', () => {
  const r = run([at(-80, 120), ...cluster]);
  assert.equal(r.pass.dir, 'S'); assert.equal(r.pass.mi, 150);
});
test('two dots together are rain, and win when they pass closer', () => {
  assert.equal(run([at(-80, 120), at(-84, 122), ...cluster]).pass.dir, 'N');
});
test('one dot passing within 60 mi still counts', () => {
  const r = run([at(-80, 40), ...cluster]);
  assert.equal(r.pass.dir, 'N'); assert.equal(r.pass.mi, 40);
});
test('a weak echo beside it (under 20 dBZ) does not make a lone dot rain', () => {
  assert.equal(run([at(-80, 120), at(-82, 120, 12), ...cluster]).pass.dir, 'S');
});
test('only a lone far dot: no pass message, but the nearest rain is still reported', () => {
  const r = run([at(-80, 120)]);
  assert.equal(r.pass, undefined); assert.ok(r.nearestMi > 140);
});
test('a single dot on a direct path is still an arrival', () => {
  assert.ok(run([at(-100, 0), ...cluster]).arrival.etaMin > 100);
});
