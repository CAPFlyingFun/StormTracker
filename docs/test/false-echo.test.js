// v8.66: weak scattered echoes under a clear, calm sky are not rain (home, Dec 25 2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const R = createRequire(import.meta.url)('../js/radar-shared.js');
const { falseEchoSky, falseEchoField, falseEchoReach, haversine, FE_RADIUS_MI } = R;
const LAT = 30, LON = -90, KX = 69 * Math.cos(LAT * Math.PI / 180);
const at = (x, y, dbz = 27) => ({ lat: LAT + y / 69, lng: LON + x / KX, dbz });
const clear = { cloudPct: 0, windKmh: 0, gustKmh: null, wx: 'Clear', ageMin: 30, dist: 11, src: 'KAAA' };
const specks = [at(20, 9), at(-22, 13, 33), at(41, -10), at(-44, 20), at(10, -47), at(-12, 50, 35), at(30, 40)];
const patch = []; for (let x = 10; x < 50; x += 3) for (let y = -10; y < 20; y += 3) patch.push(at(x, y, 24));
test('sky: every reading must be there and agree', () => {
  assert.equal(falseEchoSky([clear], true, false), true);
  assert.equal(falseEchoSky([{ ...clear, wx: 'Fog/Mist' }], true, false), true);
  for (const [why, s] of Object.entries({ cloud: { cloudPct: 44 }, 'cloud unknown': { cloudPct: null }, wind: { windKmh: 15 }, 'wind unknown': { windKmh: null }, snow: { wx: 'Light Snow' }, 'coded snow': { wx: '-SN' }, old: { ageMin: 120 }, far: { dist: 45 }, 'no distance': { dist: null } }))
    assert.equal(falseEchoSky([{ ...clear, ...s }], true, false), false, why);
  assert.equal(falseEchoSky([clear, { ...clear, cloudPct: 100 }], true, false), false, 'two stations disagree');
  assert.equal(falseEchoSky([clear], false, false), false); assert.equal(falseEchoSky([clear], null, false), false); assert.equal(falseEchoSky([clear], true, true), false);
  assert.equal(falseEchoSky([], true, false), false);
});
test('field: specks pass, a patch of light snow or one strong echo does not', () => {
  assert.equal(falseEchoField(specks, LAT, LON), true);
  assert.equal(falseEchoField(patch, LAT, LON), false);
  assert.equal(falseEchoField([...specks, at(30, 5, 44)], LAT, LON), false);
  assert.equal(falseEchoField([...specks, at(90, 5, 60)], LAT, LON), true);   // beyond 60 mi is not judged
});
test('reach: thin scatter everywhere goes; real rain farther out stays', () => {
  const farSpecks = [at(80, 9), at(-92, 13), at(120, -40)], farRain = patch.map(p => ({ ...p, lng: p.lng + 1.4 }));
  assert.equal(falseEchoReach([...specks, ...farSpecks], LAT, LON), Infinity);
  assert.equal(falseEchoReach([...specks, ...farRain], LAT, LON), 60);
  assert.equal(falseEchoReach(farSpecks, LAT, LON), 60);   // nothing near: nothing to remove
  assert.equal(falseEchoReach(patch, LAT, LON), 0);
});
// the app's own code, cut from radar.js
const s = fs.readFileSync(new URL('../js/radar.js', import.meta.url), 'utf8');
const src = s.slice(s.indexOf('function _falseEchoSkyNow'), s.indexOf('async function commitScanResults'));
function app(S) {
  const calls = [], c = vm.createContext({ Math, Date, console: { log() {}, warn() {} }, haversine, falseEchoSky, falseEchoField, falseEchoReach, FE_RADIUS_MI, commitScanResults: async (p, o) => { calls.push([p, o]); }, S });
  vm.runInContext(src, c); return { c, calls };
}
const hours = (p, pr) => ({ time: [0, 1, 2, 3, 4].map(h => new Date(Date.now() + h * 36e5 - 6e5).toISOString()), precipitation: [0, 0, p, 0, 0], precipitation_probability: [0, 0, pr, 0, 0] });
const state = o => ({ lat: LAT, lon: LON, weather: { precipitation: 0 }, _hourlyData: hours(0, 0), _skyObs: { lat: LAT, lon: LON, at: Date.now(), list: [clear] }, ...o });
test('the app hides them, keeps far echoes, and says so', () => {
  const S = state(), { c } = app(S), far = at(90, 5, 50);
  assert.equal(JSON.stringify(c._screenFalseEchoes([...specks, far])), JSON.stringify([far]));
  assert.equal(S._falseEcho.n, 7); assert.equal(S._scanAll.length, 8);
  assert.match(c.falseEchoNote(), /60 mi are likely false echoes: KAAA reports clear, calm weather/);
});
test('LINE is hidden with only specks left, and kept when real rain is farther out', () => {
  const lm = fs.readFileSync(new URL('../js/linemotion.js', import.meta.url), 'utf8');
  const line = pts => {
    const S = state(); app(S).c._screenFalseEchoes(pts);
    const c = vm.createContext({ Math, Date, Number, console: { log() {} }, setTimeout, S, corfidiVectors: () => null }); vm.runInContext(lm, c);
    c.r = { direction: 186, speed: 9, vt: Date.now(), refLat: LAT, refLon: LON, confidence: 0.8, blocks: 100 }; vm.runInContext('_LM.result=r;_LM.echo=r', c);
    return [c.lineMotionNow(), c.rainMotionNow()].map(x => x && x.speed);
  };
  const far = patch.map(p => ({ ...p, lng: p.lng + 1.4 }));
  assert.deepEqual(line(specks), [null, null]);
  assert.deepEqual(line([...specks, ...far]), [9, 9]);
  assert.deepEqual(line(patch), [9, 9]);
});
test('kept: rain in the forecast, lightning, another place, or the owner asks to see them', () => {
  for (const o of [{ _hourlyData: hours(0.4, 0) }, { _hourlyData: hours(0, 40) }, { _hourlyData: null }, { _ltgStrikes: { flashes: [{ lat: LAT, lon: LON }] } }, { _skyObs: { lat: 34, lon: LON, at: Date.now(), list: [clear] } }, { showClutter: true }]) {
    const S = state(o), { c } = app(S); assert.equal(c._screenFalseEchoes(specks).length, 7); assert.equal(c.falseEchoNote(), '');
  }
});
test('weather that lands after the scan is applied to it, once', () => {
  const S = state({ _skyObs: null, _radarAgeMs: 1000, scanTime: Date.now() }), { c, calls } = app(S);
  c._screenFalseEchoes(specks); S._lastCommitOpts = { lat: LAT, lon: LON, opts: {} };
  c.recheckFalseEchoes(); assert.equal(calls.length, 0);
  S._skyObs = state()._skyObs; c.recheckFalseEchoes(); c.recheckFalseEchoes();
  assert.equal(calls.length, 1); assert.equal(calls[0][0].length, 7); assert.equal(calls[0][1].rescreen, true);
});
