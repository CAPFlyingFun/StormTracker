// v8.23: every layout labels feels-like the way the NWS does — "Wind Chill"
// at or below 50°F with wind over 3 mph, "Heat Index" at or above 80°F — and
// works it out from the same temperature, dew point and wind the app shows.
// Expected values are read off the NWS Wind Chill and Heat Index charts.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const weather = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
const slice = (a, b) => { const i = weather.indexOf(a), j = weather.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return weather.slice(i, j); };
const ctx = () => { const c = vm.createContext({}); vm.runInContext(slice('const OBS_MAX_MI', 'async function fetchNWSCurrent('), c); return c; };
const F = (x) => Math.round(x * 9 / 5 + 32);
const C = (f) => (f - 32) * 5 / 9;
const kmh = (mph) => mph * 1.609344;

test('wind chill: NWS chart values and label', () => {
  const c = ctx();
  for (const [t, w, want] of [[40, 10, 34], [30, 15, 19], [20, 25, 3], [0, 5, -11], [50, 5, 48]]) {
    const r = c.feelsInfo(C(t), null, kmh(w), null);
    assert.equal(r.label, 'Wind Chill', `${t}°F ${w} mph`);
    assert.equal(F(r.c), want, `${t}°F ${w} mph`);
  }
  // 3 mph or less, or above 50°F: no wind chill
  assert.equal(c.feelsInfo(C(40), null, kmh(3), null).label, 'Feels Like');
  assert.equal(c.feelsInfo(C(51), null, kmh(20), null).label, 'Feels Like');
  assert.equal(F(c.feelsInfo(C(51), null, kmh(20), null).c), 51);
});

test('heat index: NWS chart values from relative humidity or dew point', () => {
  const c = ctx();
  for (const [t, rh, want] of [[90, 60, 100], [96, 40, 101], [86, 90, 105], [100, 50, 118], [80, 40, 80]]) {
    const r = c.feelsInfo(C(t), null, kmh(5), rh);
    assert.equal(r.label, 'Heat Index', `${t}°F ${rh}%`);
    assert.ok(Math.abs(F(r.c) - want) <= 1, `${t}°F ${rh}% → ${F(r.c)} (chart ${want})`);
  }
  // the dew point gives the same answer as its relative humidity
  assert.equal(F(c.feelsInfo(C(90), C(74.8), kmh(5), null).c), 100);
  assert.equal(c.feelsInfo(C(79), C(70), kmh(5), null).label, 'Feels Like');
});

test('the blend works feels-like out from the shown values, not a station or model figure', () => {
  const c = ctx();
  const b = c.blendSources([
    { src: 'Open-Meteo', temp: C(45), windKmh: kmh(5), feelsC: C(60), humidity: 50 },
    { src: 'AWC·KNPA', station: 'KNPA', temp: C(40), dewp: C(30), windKmh: kmh(10), dist: 11, ageMin: 10 },
  ]);
  assert.equal(F(b.feelsC), 34, 'wind chill from the measured 40°F / 10 mph');
  const m = c.blendSources([{ src: 'Open-Meteo', temp: C(95), windKmh: kmh(5), feelsC: C(90), humidity: 50 }]);
  assert.ok(Math.abs(F(m.feelsC) - 105) <= 1, 'model-only: heat index from the model\'s own 95°F / 50%, not its apparent temperature');
});
