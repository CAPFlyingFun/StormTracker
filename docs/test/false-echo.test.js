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
  for (const [why, s] of Object.entries({ cloud: { cloudPct: 44 }, 'cloud unknown': { cloudPct: null }, wind: { windKmh: 15 }, gust: { gustKmh: 24 }, 'wind unknown': { windKmh: null }, snow: { wx: 'Light Snow' }, 'coded snow': { wx: '-SN' }, old: { ageMin: 120 }, far: { dist: 45 }, 'no distance': { dist: null } }))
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
// home, Dec 29 2026, 7:20 and 7:22 AM: echoes within 60 mi, 8 to 46 of them around the Mobile radar
const HOME = [30.5, -87.4], MOB = R.RADAR_SITES.find(r => r.id === 'MOB');
const dec29 = [[30.6379, -88.2642, 25], [30.7513, -88.2312, 35], [30.7371, -88.2312, 35], [30.7229, -88.2147, 36], [30.7088, -88.2147, 34], [30.6804, -88.1982, 26], [30.6521, -88.1653, 27], [30.5954, -88.1158, 27], [30.3681, -88.1158, 25], [30.5812, -88.0994, 35], [30.5528, -88.0994, 39], [30.5, -88.0994, 31]].map(([lat, lng, dbz]) => ({ lat, lng, dbz }));
test('field: a small bunch centred on a radar site is ground, the same bunch elsewhere is not', () => {
  assert.equal(falseEchoField(dec29, ...HOME), true); assert.equal(falseEchoReach(dec29, ...HOME) >= 60, true);
  const moved = dec29.map(p => ({ ...p, lng: p.lng + 48 / (69 * Math.cos(HOME[0] * Math.PI / 180)) }));   // 12 squares east, same shape
  assert.equal(falseEchoField(moved, ...HOME), false, 'no radar there');
  assert.equal(falseEchoField([...dec29, { lat: 30.6, lng: -88.1, dbz: 44 }], ...HOME), false, 'one strong echo');
});
test('field: real rain over or beside a radar site is kept', () => {
  const grid = (dx, dy, w) => { const o = []; for (let x = -w; x <= w; x += 3) for (let y = -w; y <= w; y += 3) o.push({ lat: MOB.lat + (y + dy) / 69, lng: MOB.lon + (x + dx) / 59.4, dbz: 28 }); return o; };
  assert.equal(falseEchoField(grid(0, 0, 21), ...HOME), false, 'wide rain right over the site');
  assert.equal(falseEchoField(grid(18, 0, 6), ...HOME), false, 'a shower 18 mi to one side');
  assert.equal(falseEchoField([...dec29, ...grid(40, 20, 8)], ...HOME), false, 'the bunch plus a real patch');
});
test('sky: few clouds pass, scattered clouds do not', () => {
  assert.equal(falseEchoSky([{ ...clear, cloudPct: 18, wx: 'Shallow Fog' }], true, false), true);
  assert.equal(falseEchoSky([{ ...clear, cloudPct: 44 }], true, false), false);
});
test('reach: thin scatter everywhere goes; real rain farther out stays', () => {
  const farSpecks = [at(80, 9), at(-92, 13), at(120, -40)], farRain = patch.map(p => ({ ...p, lng: p.lng + 1.4 }));
  assert.equal(falseEchoReach([...specks, ...farSpecks], LAT, LON), Infinity);
  assert.equal(falseEchoReach([...specks, ...farRain], LAT, LON), 60);
  assert.equal(falseEchoReach(farSpecks, LAT, LON), Infinity);   // v8.75: judged with nothing near too
  assert.equal(falseEchoReach(patch, LAT, LON), 0);
});
// v8.75: Dec 30 2026, both places clear with 0% rain chance, yet both showed an arrival time
test('sky: a light wind passes only when fully clear', () => {
  assert.equal(falseEchoSky([{ ...clear, windKmh: 9.25 }], true, false), true, '6 mph at home');
  assert.equal(falseEchoSky([{ ...clear, windKmh: 12.96, gustKmh: 19 }], true, false), true, '7 kt');
  assert.equal(falseEchoSky([{ ...clear, windKmh: 14.8 }], true, false), false, '8 kt');
  assert.equal(falseEchoSky([{ ...clear, windKmh: 9.25, cloudPct: 18 }], true, false), false, 'few clouds and a light wind');
  assert.equal(falseEchoSky([{ ...clear, windKmh: 9.25 }, { ...clear, cloudPct: 18 }], true, false), false, 'a second station sees cloud');
});
test('reach 130: specks past 60 mi go when none are nearer; real rain in or past the ring stays', () => {
  const far = [at(-66, 24, 30), at(-90, 40, 33), at(100, -30, 27), at(20, 95, 28)], wall = []; for (let x = 150; x < 190; x += 3) for (let y = -30; y < 40; y += 3) wall.push(at(x, y, 45));
  assert.equal(falseEchoReach([...far, ...wall], LAT, LON), 130);
  const ring = patch.map(p => ({ ...p, lng: p.lng + 60 / KX }));   // the same light rain, 70 to 110 mi out
  assert.equal(falseEchoReach([...far, ...ring], LAT, LON), 60);
  assert.equal(falseEchoReach([...far, at(-80, 0, 44)], LAT, LON), 60, 'one strong echo');
  const S = state({}), { c } = app(S); assert.equal(c._screenFalseEchoes([...far, ...wall]).length, wall.length);
  assert.match(c.falseEchoNote(), /within 130 mi are likely false echoes: KAAA reports clear, calm weather/);
  S.radarMetric = true; assert.match(c.falseEchoNote(), /within 209 km/);
});
test('field: a small tight clump is ground when far off, rain when close or larger', () => {
  const clump = (x0, w) => { const o = []; for (let x = 0; x < w; x += 4) for (let y = 0; y < 12; y += 4) o.push(at(x0 + x + 1, y + 1, 32)); return o; };
  assert.equal(falseEchoField(clump(40, 8), LAT, LON), true, '6 squares, 40 mi off');
  assert.equal(falseEchoField(clump(16, 8), LAT, LON), false, '6 squares, 16 mi off');
  assert.equal(falseEchoField(clump(40, 12), LAT, LON), false, '9 squares');
});
test('light wind: the note does not call it calm', () => {
  const S = state(); S._skyObs.list = [{ ...clear, windKmh: 9.25 }]; const { c } = app(S); c._screenFalseEchoes(specks);
  assert.match(c.falseEchoNote(), /KAAA reports clear skies and light wind\.$/);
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
test('few clouds: the note says mostly clear', () => {
  const S = state(); S._skyObs.list = [{ ...clear, cloudPct: 18 }]; const { c } = app(S); c._screenFalseEchoes(specks);
  assert.match(c.falseEchoNote(), /KAAA reports mostly clear, calm weather/);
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
