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
  vm.runInContext(slice('const OBS_MAX_MI', 'async function fetchNWSCurrent('), c);
  const b = c.blendSources([
    { src: 'Open-Meteo', windKmh: 32, windDir: 128, gustKmh: 48, temp: 20 },
    { src: 'NWS·KPNS', station: 'KPNS', windKmh: 24, windDir: 120, gustKmh: 33, temp: 18 },
    { src: 'AWC·KPNS', station: 'KPNS', windKmh: 26, windDir: 120, gustKmh: null, temp: 18 },
  ]);
  assert.equal(b.windKmh, 25);
  assert.equal(Math.round(b.windDir), 120);
  assert.equal(b.gustKmh, 33);
  assert.equal(b.windSrc, 'KPNS');
  assert.equal(b.temp, 18, 'temperature is measured too (v7.96)');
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

function blend() {
  const c = vm.createContext({ Date, Math, Number, String, S: { radarMetric: false } });
  vm.runInContext(slice('const OBS_MAX_MI', 'async function fetchNWSCurrent('), c);
  return c;
}

test('every current field comes from live nearby stations; the model only fills gaps (v7.96)', () => {
  const c = blend();
  const b = c.blendSources([
    { src: 'Open-Meteo', temp: 20, windKmh: 32, windDir: 128, gustKmh: 48, presMb: 1012, feelsC: 21, humidity: 80, visMeter: 24000 },
    { src: 'AWC·KPNS', station: 'KPNS', temp: 15, dewp: 12, windKmh: 13, windDir: 40, gustKmh: null, presMb: 1018, visMeter: 16093, dist: 4, ageMin: 20 },
  ]);
  assert.equal(b.temp, 15);
  assert.equal(b.presMb, 1018);
  assert.equal(b.visMeter, 16093);
  assert.equal(b.gustKmh, 13, 'no reported gust means no gust, not the model gust');
  assert.equal(b.windDir, 40);
  assert.equal(b.feelsC, 15, 'between wind-chill and heat-index ranges feels-like is the air temperature');
  assert.equal(b.obsSrc, 'KPNS');
  assert.deepEqual(Array.from(b.modelFields), []);
});

test('a stale station report is not "now"', () => {
  const b = blend().blendSources([
    { src: 'Open-Meteo', temp: 20, windKmh: 32 },
    { src: 'NWS·KPNS', station: 'KPNS', temp: 15, windKmh: 13, dist: 4, ageMin: 180 },
  ]);
  assert.equal(b.temp, 20);
  assert.equal(b.obsSrc, null);
});

test('fields a station does not report are named as model fill', () => {
  const b = blend().blendSources([
    { src: 'Open-Meteo', temp: 20, windKmh: 32, presMb: 1012 },
    { src: 'NWS·KPNS', station: 'KPNS', temp: null, windKmh: 13, windDir: 40, presMb: null, dist: 4, ageMin: 10 },
  ]);
  assert.equal(b.temp, 20);
  assert.deepEqual(Array.from(b.modelFields), ['temp', 'presMb']);
});

test('calm with no gust stays calm', () => {
  const b = blend().blendSources([
    { src: 'Open-Meteo', windKmh: 20, windDir: 90, gustKmh: 40 },
    { src: 'AWC·KPNS', station: 'KPNS', windKmh: 0, windDir: null, dist: 4, ageMin: 5 },
  ]);
  assert.equal(b.windKmh, 0);
  assert.equal(b.gustKmh, 0);
  assert.equal(b.windDir, null);
});

test('feels-like follows the NWS wind-chill and heat-index formulas', () => {
  const c = blend();
  const F = (x) => Math.round(x * 9 / 5 + 32);
  const C = (f) => (f - 32) * 5 / 9;
  assert.equal(F(c._feelsLikeC(C(40), null, 20 * 1.609344)), 30);   // NWS chart: 40°F, 20 mph → 30°F
  assert.equal(F(c._feelsLikeC(C(90), C(74.8), 5)), 100);           // ~60% RH at 90°F → 100°F
  assert.equal(F(c._feelsLikeC(C(70), C(55), 30)), 70);
});

test('the hero says measured or model, with station, distance and age', () => {
  const c = blend();
  const now = Date.now();
  assert.equal(c._heroSourceText({ _obsInfo: { src: 'KPNS', distMi: 4, ageMin: 12, modelFields: [], at: now } }), 'Measured · KPNS · 4 mi · 12 min ago');
  assert.equal(c._heroSourceText({ _obsInfo: { src: 'KPNS', distMi: 1, ageMin: 0.2, modelFields: ['presMb'], at: now } }), 'Measured · KPNS · just now · model: pressure');
  assert.match(c._heroSourceText({ _source: 'Open-Meteo [GFS+HRRR]' }), /^Model estimate · Open-Meteo \[GFS\+HRRR\] · no station within 30 mi$/);
});

test('a distant station fills nothing while the model is available', () => {
  const b = blend().blendSources([
    { src: 'Open-Meteo', temp: 20, windKmh: 32, presMb: 1012 },
    { src: 'AWC·FAHS', station: 'FAHS', temp: 30, dewp: 18, cloudPct: 75, visMeter: 9000, wxString: 'Haze', dist: 60, ageMin: 10 },
  ]);
  assert.equal(b.temp, 20);
  assert.equal(b.dewp, null);
  assert.equal(b.cloudPct, null);
  assert.equal(b.wxString, '');
  const outage = blend().blendSources([
    { src: 'AWC·FAHS', station: 'FAHS', temp: 30, dewp: 18, dist: 60, ageMin: 10 },
  ]);
  assert.equal(outage.temp, 30, 'with no model at all, the distant station is the last resort');
});

test('measured cloud cover reaches the blend (it never did before v7.96)', () => {
  const b = blend().blendSources([
    { src: 'Open-Meteo', temp: 12 },
    { src: 'AWC·EGLC', station: 'EGLC', temp: 11, cloudPct: 75, dist: 8, ageMin: 20 },
  ]);
  assert.equal(b.cloudPct, 75);
});

test('v8.01: the station blend applies in place and says whether a live station was used', () => {
  const c = vm.createContext({ Date, Math, Number, String, console: { log() {} }, S: { radarMetric: false, lat: 30.42, lon: -87.22 } });
  vm.runInContext(slice('function _applyStationBlend(', 'let _stationRetry') + slice('const OBS_MAX_MI', 'async function fetchNWSCurrent('), c);
  const om = () => ({ current: { temperature_2m: 20, wind_speed_10m: 32, wind_direction_10m: 128, wind_gusts_10m: 48, pressure_msl: 1012, apparent_temperature: 21, relative_humidity_2m: 80 } });
  const a = om();
  assert.equal(c._applyStationBlend(a, null, null, false, false), false, 'model only: retry later');
  assert.equal(a.current.wind_speed_10m, 32);
  const b = om();
  const awc = { icao: 'KPNS', temp: 15, dewp: 12, windKmh: 13, windDir: 40, gustKmh: null, presPa: 101800, dist: 4, ageMin: 20, cloudPct: 100 };
  assert.equal(c._applyStationBlend(b, null, awc, false, false), true);
  assert.equal(b.current.temperature_2m, 15);
  assert.equal(b.current.wind_speed_10m, 13);
  assert.equal(b.current._obsInfo.src, 'KPNS');
  assert.equal(c.S._sfcObs.src, 'KPNS');
});

test('v8.02: the nearest station with a fresh report is used, not a closed one', () => {
  const c = vm.createContext({ Date, Math, Number, Map, haversine: (a, b, c2, d) => Math.hypot((a - c2) * 69, (b - d) * 60) });
  vm.runInContext(slice('function pickAwcStation(', 'async function _fetchAWCOnce('), c);
  const now = Date.parse('2026-12-14T04:20:00Z');
  const t = (iso) => Date.parse(iso) / 1000;
  const data = [
    { icaoId: 'KNPA', lat: 30.35, lon: -87.32, obsTime: t('2026-12-14T02:30:00Z') },   // nearest, closed overnight
    { icaoId: 'KNPA', lat: 30.35, lon: -87.32, obsTime: t('2026-12-14T01:55:00Z') },
    { icaoId: 'KPNS', lat: 30.47, lon: -87.19, obsTime: t('2026-12-14T03:53:00Z') },   // a little farther, fresh
  ];
  assert.equal(c.pickAwcStation(data, 30.5, -87.39, now).icaoId, 'KPNS');
  const allOld = data.map(m => ({ ...m, obsTime: t('2026-12-13T20:00:00Z') }));
  assert.equal(c.pickAwcStation(allOld, 30.5, -87.39, now).icaoId, 'KNPA', 'none fresh: nearest, as before');
});
