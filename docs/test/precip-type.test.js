// v8.25: rain vs snow. Built from the Dec 17 2026 lodge case (Clarkesville, GA):
// KAJR reported -SN, air 1.2 °C / dew -1.5 °C, and the app said "Rain nearby".
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const P = require('../js/ptype.js');

test('station present weather decides the type', () => {
  assert.equal(P.kindFromWx('-SN'), 'snow');
  assert.equal(P.kindFromWx('Light Snow'), 'snow');
  assert.equal(P.kindFromWx('Snow Showers'), 'snow');
  assert.equal(P.kindFromWx('-RA'), 'rain');
  assert.equal(P.kindFromWx('TSRA'), 'rain');
  assert.equal(P.kindFromWx('-RASN'), 'mix');
  assert.equal(P.kindFromWx('Light Rain and Snow'), 'mix');
  assert.equal(P.kindFromWx('PL'), 'mix');
  assert.equal(P.kindFromWx('-FZRA'), 'ice');
  assert.equal(P.kindFromWx('Freezing Drizzle'), 'ice');
  assert.equal(P.kindFromWx('Overcast'), null);
  assert.equal(P.kindFromWx('HZ'), null);
  assert.equal(P.kindFromWx('BR'), null);
});

test('wet-bulb: the lodge air (34 °F, dew 29 °F) is snow; warm humid air is rain', () => {
  const wb = (t, d) => P.wetBulbC(t, P.rhFromDew(t, d));
  assert.ok(wb(1.2, -1.5) <= 0, 'lodge wet-bulb ' + wb(1.2, -1.5).toFixed(2));
  assert.ok(wb(1.7, -1.1) > 0 && wb(1.7, -1.1) <= 1, 'Greenville (raining at 1.7/-1.1 °C) sits in the mix band, not snow: ' + wb(1.7, -1.1).toFixed(2));
  assert.ok(wb(10, 9) > 1);
  // Stull 2011 check value: 20 °C, 50 % RH -> 13.7 °C
  assert.ok(Math.abs(P.wetBulbC(20, 50) - 13.7) < 0.1);
});

function withS(S, fn) { globalThis.S = S; try { return fn(); } finally { delete globalThis.S; } }

test('precipKindNow: station report first, then wet-bulb, then model code', () => {
  // the lodge: KAJR -SN 2 min old, NWS "Overcast" older
  let k = withS({ _ptypeObs: [{ src: 'KAJR', wx: 'Light Snow', ageMin: 2 }], _lastWeatherData: { current: { temperature_2m: 1.2, _directDewC: -1.5, weather_code: 3 } } }, P.precipKindNow);
  assert.equal(k.kind, 'snow'); assert.equal(k.source, 'station');
  // no station precipitation report: wet-bulb from the measured air says snow
  k = withS({ _ptypeObs: [], _lastWeatherData: { current: { temperature_2m: 1.2, _directDewC: -1.5, weather_code: 3 } } }, P.precipKindNow);
  assert.equal(k.kind, 'snow'); assert.equal(k.source, 'wet-bulb');
  // a stale station report (2 h) is ignored
  k = withS({ _ptypeObs: [{ src: 'KAJR', wx: '-RA', ageMin: 120 }], _lastWeatherData: { current: { temperature_2m: 1.2, _directDewC: -1.5 } } }, P.precipKindNow);
  assert.equal(k.kind, 'snow');
  // Pensacola summer: rain
  k = withS({ _ptypeObs: [], _lastWeatherData: { current: { temperature_2m: 27, _directDewC: 23 } } }, P.precipKindNow);
  assert.equal(k.kind, 'rain');
  // observed rain with the wet-bulb above freezing stays rain (KGVL 1.7/-1.1 °C)
  k = withS({ _ptypeObs: [{ src: 'KGVL', wx: '-RA', ageMin: 10 }], _lastWeatherData: { current: { temperature_2m: 1.7, _directDewC: -1.1 } } }, P.precipKindNow);
  assert.equal(k.kind, 'rain');
  // KAJR 11:35 AM: AUTO sensor says drizzle at 1.1/-1.8 °C (wet-bulb -0.4) -> a mix, not rain
  k = withS({ _ptypeObs: [{ src: 'KAJR', wx: 'Light Drizzle', ageMin: 10 }], _lastWeatherData: { current: { temperature_2m: 1.1, _directDewC: -1.8 } } }, P.precipKindNow);
  assert.equal(k.kind, 'mix');
});

test('wording: rain -> snow / rain-snow / freezing rain, "Rain Clock" untouched', () => {
  assert.equal(P.ptypeText('RAIN NEARBY', 'snow'), 'SNOW NEARBY');
  assert.equal(P.ptypeText('Nearest rain', 'snow'), 'Nearest snow');
  assert.equal(P.ptypeText('🌧 RAINING NOW', 'snow'), '🌨 SNOWING NOW');
  assert.equal(P.ptypeText('The forecast model suggests rain around 13:59', 'mix'), 'The forecast model suggests rain/snow around 13:59');
  assert.equal(P.ptypeText('Open the Rain Clock for rain timing', 'snow'), 'Open the Rain Clock for snow timing');
  assert.equal(P.ptypeText('Radar rain window', 'ice'), 'Radar freezing rain window');
  assert.equal(P.ptypeText('Rain nearby', 'rain'), 'Rain nearby');
  assert.equal(P.ptypeText('🌦 RAIN MAY ARRIVE 3:40 PM', 'snow'), '🌨 SNOW MAY ARRIVE 3:40 PM');
  assert.equal(P.ptypeText('Training data', 'snow'), 'Training data', 'whole words only');
});

test('blend: the newer precipitation report beats an older sky report, codes decoded', () => {
  const weather = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
  const i = weather.indexOf('function _wxWords'), j = weather.indexOf('function blendSources', i);
  const station = fs.readFileSync(new URL('../js/station.js', import.meta.url), 'utf8');
  const a = station.indexOf('function _extractMetarWx'), b = station.indexOf('\nfunction ', a + 10);
  const c = vm.createContext({ kindFromWx: P.kindFromWx });
  vm.runInContext(station.slice(a, b) + weather.slice(i, j), c);
  const obs = [{ src: 'NWS·KAJR', station: 'KAJR', wxString: 'Overcast', ageMin: 40 }, { src: 'AWC·KAJR', station: 'KAJR', wxString: '-SN', ageMin: 2 }];
  assert.equal(c._blendWxString(obs, [], []), 'Light Snow');
  assert.equal(c._blendWxString([{ wxString: 'Overcast', ageMin: 5 }], [], []), 'Overcast');
});

test('snow counts from 15 dBZ only when precipitation is actually falling or due', () => {
  const cur = { temperature_2m: 1.2, _directDewC: -1.5, weather_code: 3 };
  // station reports snow -> lower floor
  assert.equal(withS({ _ptypeObs: [{ src: 'KAJR', wx: 'Light Snow', ageMin: 5 }], _lastWeatherData: { current: cur } }, P.snowFloorDbz), 15);
  // cold, but nothing falling or due -> keep the rain floor (no clutter on clear nights)
  assert.equal(withS({ _ptypeObs: [], _lastWeatherData: { current: cur } }, P.snowFloorDbz), null);
  // cold and Pirate Weather has precipitation now -> lower floor
  assert.equal(withS({ _ptypeObs: [], _lastWeatherData: { current: cur }, _pirate: { data: { currently: { precipIntensity: 0.003 } } } }, P.snowFloorDbz), 15);
  // rain -> never lowered
  assert.equal(withS({ _ptypeObs: [{ src: 'KPNS', wx: 'Light Rain', ageMin: 5 }], _lastWeatherData: { current: { temperature_2m: 20 } } }, P.snowFloorDbz), null);
  // Z = 75 S^2 at 15 dBZ -> about 0.6 mm/h melted snow
  assert.ok(Math.abs(Math.sqrt(Math.pow(10, 1.5) / 75) - 0.65) < 0.05);
});

test('v8.58: snow coded in warm air is a faulty sensor and is dropped; real cold snow stays', () => {
  assert.equal(P.wxCredible('Light Snow', 12), false);
  assert.equal(P.wxCredible('-SN', 8), false);
  assert.equal(P.wxCredible('-SN', 6.5), true);
  assert.equal(P.wxCredible('-RA', 12), true);
  assert.equal(P.wxCredible('Light Snow', null), true, 'no temperature: keep the report');
  const w = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
  assert.ok(w.indexOf('!wxCredible(') < w.indexOf('S._ptypeObs=sources'), 'dropped before the report is used');
});

test('v8.58: the lodge on Dec 24 gets a sleet note while the wording stays rain', () => {
  const time = [-1, 0, 1].map(h => new Date(Date.now() + h * 3600000).toISOString());
  const base = (o = {}) => ({ _ptypeObs: o.obs || [], _hourlyData: { time, freezing_level_height: [1380, o.fl ?? 990, o.next ?? 850] },
    _lastWeatherData: { elevation: o.el === undefined ? 447 : o.el, current: { temperature_2m: o.t ?? 6.25, _directDewC: o.d ?? 1 } },
    _rainClockData: { ready: true, rainingNow: false, windows: o.w || [{ startMin: 11, endMin: 30 }] } });
  const hint = o => withS(base(o), P.mixHint);
  assert.match(hint(), /Sleet or wet snow could mix in: the freezing level is only about 1,800 ft above you/);
  assert.equal(withS(base(), P.precipKindNow).kind, 'rain');
  assert.equal(hint({ fl: 2250, next: 2100 }), '', 'freezing level high');
  assert.match(hint({ fl: 1260, next: 910, el: 435, t: 6.55 }), /is dropping to about 1,600 ft above you within the hour/, 'the live lodge numbers');
  assert.equal(hint({ t: 12, d: 9 }), '', 'warm air');
  assert.equal(hint({ w: [] }), '', 'nothing due');
  assert.equal(hint({ el: null }), '', 'unknown ground height');
  assert.equal(hint({ obs: [{ src: 'KAJR', wx: 'Light Snow', ageMin: 3 }] }), '', 'a station already says snow');
});
