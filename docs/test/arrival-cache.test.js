// v8.50: saved arrival times never outlive the scan or the place they were made for
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const rd = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const storms = rd('storms.js'), radar = rd('radar.js'), geo = rd('geo.js');
const cut = (s, a, b) => s.slice(s.indexOf(a), s.indexOf(b, s.indexOf(a)));
const ctx = () => { const c = vm.createContext({ Date, Math, Object, S: { scanTime: Date.now() }, stormKey: s => s.lat + ',' + s.lng, radarAgeMin: () => 5 }); vm.runInContext(cut(storms, 'function clearStormArrivals(', 'function steeringNow(').replace(/if\(typeof window[^\n]*/g, ''), c); return c; };
test('after a move, the same rain gets a time for the new place (95 mi away is not 4 minutes)', () => {
  const c = ctx(), here = { lat: 30, lng: -88 };
  assert.equal(Math.round(c.stormArrivalMin({ ...here, _eta: { eta: 10 } })), 5);
  c.S._stormTiers = { direct: [1] }; c.S._rainClockData = { ready: true };
  c.clearStormArrivals(true);
  assert.equal(c.S._stormTiers, null); assert.equal(c.S._rainClockData, null);
  assert.equal(Math.round(c.stormArrivalMin({ ...here, _eta: { eta: 98 } })), 93);
});
test('a rescan in place keeps the rain clock on screen but not the old times', () => {
  const c = ctx(); c.S._rainClockData = { ready: true }; c.stormArrivalMin({ lat: 1, lng: 1, _eta: { eta: 20 } });
  c.clearStormArrivals();
  assert.equal(Object.keys(c.S._stormETAs).length, 0); assert.ok(c.S._rainClockData);
});
test('called where new storms land and at both location changes', () => {
  assert.match(radar, /S\.storms=spacingFilter\([^\n]*\n\s*if\(typeof clearStormArrivals==='function'\)clearStormArrivals\(\);/);
  assert.equal(geo.split('clearStormArrivals(true)').length - 1, 2);
});
