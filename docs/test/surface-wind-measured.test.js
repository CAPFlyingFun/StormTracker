// v7.95: surface wind is what a station measures; the model fills in only when
// no station reports, and the SURFACE corner says which it is.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const weather = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
const slice = (a, b) => { const i = weather.indexOf(a), j = weather.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return weather.slice(i, j); };

test('wind uses the stations alone when any station reports', () => {
  const c = vm.createContext({});
  vm.runInContext(slice('const WIND_OBS_MAX_MI', 'async function fetchNWSCurrent('), c);
  const b = c.blendSources([
    { src: 'Open-Meteo', windKmh: 32, windDir: 128, gustKmh: 48, temp: 20 },
    { src: 'NWS·KPNS', station: 'KPNS', windKmh: 24, windDir: 120, gustKmh: 33, temp: 18 },
    { src: 'AWC·KPNS', station: 'KPNS', windKmh: 26, windDir: 120, gustKmh: null, temp: 18 },
  ]);
  assert.equal(b.windKmh, 25);
  assert.equal(Math.round(b.windDir), 120);
  assert.equal(b.gustKmh, 33);
  assert.equal(b.windSrc, 'KPNS');
  assert.equal(b.temp, (20 + 18 + 18) / 3, 'other fields keep their blend');
  const far = c.blendSources([
    { src: 'Open-Meteo', windKmh: 32, windDir: 128, gustKmh: 48 },
    { src: 'AWC·FAQB', station: 'FAQB', windKmh: 5, windDir: 300, dist: 140 },
  ]);
  assert.equal(far.windKmh, 32, 'a station 140 mi away is not your wind');
  assert.equal(far.windSrc, null);
  const near = c.blendSources([{ src: 'Open-Meteo', windKmh: 32 }, { src: 'AWC·EGLC', station: 'EGLC', windKmh: 18, windDir: 250, dist: 6 }]);
  assert.equal(near.windKmh, 18);
  assert.equal(near.windDistMi, 6);
  const model = c.blendSources([{ src: 'Open-Meteo', windKmh: 32, windDir: 128, gustKmh: 48 }]);
  assert.equal(model.windKmh, 32);
  assert.equal(model.windSrc, null);
});

function corner(sfcObs, now = Date.now()) {
  const c = vm.createContext({
    Date, Math, Number, String,
    S: { lat: 30.42, lon: -87.22, radarMetric: false, _sfcObs: sfcObs, _aloftProviderInfo: { label: 'Open-Meteo', fetchedAt: now }, _aloftData: [{ p: 1013, isSfc: true }] },
  });
  vm.runInContext(slice('function _scopeSurfaceObs(', 'function _renderScopeKeyBands('), c);
  return c;
}

test('a recent station report for this location is used; stale or elsewhere is not', () => {
  const at = Date.now();
  assert.equal(corner({ kmh: 24, dir: 120, src: 'KPNS', at, lat: 30.42, lon: -87.22 })._scopeSurfaceObs().src, 'KPNS');
  assert.equal(corner({ kmh: 24, dir: 120, src: 'KPNS', at: at - 2 * 3600e3, lat: 30.42, lon: -87.22 })._scopeSurfaceObs(), null);
  assert.equal(corner({ kmh: 24, dir: 120, src: 'KJAN', at, lat: 32.3, lon: -90.2 })._scopeSurfaceObs(), null);
  assert.equal(corner(null)._scopeSurfaceObs(), null);
});

test('source note names the station when measured', () => {
  const c = corner({ kmh: 24, dir: 120, src: 'KPNS', at: Date.now(), lat: 30.42, lon: -87.22 });
  const notes = c._scopeMotionProvenance([{ lbl: 'surface', obs: 'KPNS' }]).join(' ');
  assert.match(notes, /SURFACE: measured at KPNS · fetched under 1m ago/);
  assert.doesNotMatch(notes, /share the winds-aloft profile/);
});
