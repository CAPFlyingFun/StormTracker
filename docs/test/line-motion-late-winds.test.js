// v8.64: the rain is measured before the winds aloft load. A clear 76-86 mph reading
// must survive that, and still be checked once the winds are there.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync(new URL('../js/linemotion.js', import.meta.url), 'utf8');
function load(echo, wind = 0) {
  const c = vm.createContext({ Math, Date, Number, console: { log() {} }, setTimeout, S: { lat: 34.7, lon: -83.5 }, wind,
    corfidiVectors: () => null });
  vm.runInContext('function steeringNow(){return wind?{speed:wind}:null}', c); vm.runInContext(src, c);
  c.e = { direction: 41, confidence: 0.8, blocks: 170, vt: Date.now(), refLat: 34.7, refLon: -83.5, ...echo };
  vm.runInContext('_LM.echo=e', c); return c;
}
test('84 mph measured before the winds load is kept', () => assert.equal(load({ speed: 84 }).rainMotionNow().speed, 84));
test('and still there once winds that allow it arrive', () => { const c = load({ speed: 84 }); c.wind = 74; assert.equal(c.rainMotionNow().speed, 84); });
test('winds that do not allow it rule it out, even if they come later', () => {
  const c = load({ speed: 84 }); c.wind = 30; assert.equal(c.rainMotionNow(), null); assert.equal(c._lmSpeedCap(), 55);
});
test('an unsure reading over 75 is not used without winds', () => {
  const c = load({ speed: 84, confidence: 0.4 }); assert.equal(c.rainMotionNow(), null); assert.equal(c._lmSpeedCap(), 75);
});
test('without winds the frame pairs may run a little above the rain, never over 100', () => {
  assert.equal(load({ speed: 76 })._lmSpeedCap(), 95); assert.equal(load({ speed: 90 })._lmSpeedCap(), 100);
  assert.equal(load({ speed: 40 })._lmSpeedCap(), 75, 'slow rain leaves the limit alone');
});
test('a reading from another place or an old one does not raise the limit', () => {
  assert.equal(load({ speed: 84, refLat: 30 })._lmSpeedCap(), 75); assert.equal(load({ speed: 84, vt: Date.now() - 3600e3 })._lmSpeedCap(), 75);
});
test('lodge, Dec 25 01:16Z: pairs of 5-13 mph over 46 blocks now read the rain, 77', () => {
  const c = load({ direction: 36, speed: 77, confidence: 0.56, blocks: 46 });
  assert.equal(c._lmLeftoverRain({ direction: 66, speed: 6 }, c.rainMotionNow()).speed, 77);
});
test('a LINE accepted without winds is dropped if the winds then rule it out', () => {
  const c = load({ speed: 84 }); vm.runInContext('_LM.result={speed:90,direction:41,vt:Date.now(),refLat:34.7,refLon:-83.5}', c);
  assert.equal(c.lineMotionNow().speed, 90); c.wind = 74; assert.equal(c.lineMotionNow().speed, 90); c.wind = 30; assert.equal(c.lineMotionNow(), null);
});
