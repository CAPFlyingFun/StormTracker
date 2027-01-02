// v8.84: Drive weather. The weather shown must be for the time you get there, and a gap in
// the data must never read as a dry road.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const rd = f => readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const store = {}, calls = [];
const ctx = vm.createContext({ console: { log() {} }, Intl, URL, setTimeout, clearTimeout, setInterval: () => 1, clearInterval() {},
  S: { windUnit: 0, tempUnit: 0 }, toast() {}, escHtml: String, _is24h: () => true, netTimeout: () => undefined,
  localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } },
  isNWSCoverage: () => true, fetch: async u => { calls.push(u); return ctx.reply(u); }, AbortSignal });
ctx.document = { getElementById: () => null, querySelector: () => null, createElement: () => ({ classList: { add() {}, remove() {} } }), hidden: false };
ctx.navigator = {};
vm.runInContext(rd('radar-shared.js') + '\n' + rd('drive.js') + `\n;globalThis.X={driveDecode,driveRoute,driveAt,driveStopMiles,driveSnap,driveEta,drivePassed,driveNowcast,driveForecastAt,driveAlertWhen,driveInPoly,driveSamples,driveStretches,driveWetWord,driveClock,driveDur,drivePace,driveTownNames,driveState,_driveFetchRoute,_driveAlerts,driveFix,driveHide,driveDraw,layer:l=>{_driveLayer=l},set:d=>{_drive=d},get:()=>_drive}`, ctx);
const X = ctx.X, H = 3600000, NOW = Date.UTC(2027, 0, 2, 18, 0);
const plain = v => JSON.parse(JSON.stringify(v));
// straight road west along 32.4 N, 100 miles in 100 minutes
const road = () => { const pts = []; for (let m = 0; m <= 100; m++) pts.push([32.4, -85 - m / (69.05 * Math.cos(32.4 * Math.PI / 180)), m, m * 60]); return pts; };
const drive = o => ({ pts: road(), mi: 100, sec: 6000, depart: NOW, from: {}, to: { label: 'X' }, stops: [0, 50, 100].map(mi => { const p = X.driveAt(road(), mi); return { mi, lat: p[0], lon: p[1] }; }), ...o });
const fc = (pop, mm, code = 61) => { const t0 = NOW / 1000 - 3600, time = Array.from({ length: 12 }, (_, i) => t0 + i * 3600), f = v => time.map(() => v); return { timezone: 'America/Chicago', hourly: { time, temperature_2m: f(15), precipitation_probability: f(pop), precipitation: f(mm), weather_code: f(code), wind_speed_10m: f(10), wind_gusts_10m: f(20), is_day: f(1) } }; };
const grid = (wet, o = {}) => { const z = 7, n = 2 ** z, W = 768, tx0 = Math.round((-85.9 + 180) / 360 * n - 1.5), ty0 = Math.round((1 - Math.asinh(Math.tan(32.4 * Math.PI / 180)) / Math.PI) / 2 * n - 1.5), g = new Uint8Array(W * W);
  for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const lon = (tx0 * 256 + x + .5) / (n * 256) * 360 - 180, lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * (ty0 * 256 + y + .5) / (n * 256)))) * 180 / Math.PI; g[y * W + x] = wet(lat, lon); }
  return { g, W, H: W, z, tx0, ty0, time: NOW, mv: null, dry: false, ...o }; };

test('the road shape is read and given miles and times', () => {
  assert.deepEqual(plain(X.driveDecode('_p~iF~ps|U_ulLnnqC_mqNvxq`@')), [[38.5, -120.2], [40.7, -120.95], [43.252, -126.453]]);
  const r = X.driveRoute({ code: 'Ok', routes: [{ geometry: '_p~iF~ps|U_ulLnnqC_mqNvxq`@', distance: 804672, duration: 30000, legs: [{ annotation: { duration: [10000, 20000] } }] }] });
  assert.equal(r.mi, 500); assert.equal(r.pts.at(-1)[2], 500); assert.equal(r.pts[0][3], 0); assert.ok(r.pts[1][3] > 8000 && r.pts[1][3] < 10001 && r.pts[2][3] === r.sec && r.sec <= 30000);
  assert.equal(X.driveRoute({ code: 'NoRoute' }), null); assert.equal(X.driveRoute(null), null);
});
test('interstates run at about the limit, town streets stay slow', () => {
  assert.ok(Math.abs(56 * X.drivePace(56) - 70) < 1); assert.equal(X.drivePace(25), 1); assert.ok(X.drivePace(44) > 1.05 && X.drivePace(44) < 1.2);
});
test('town names: the nearest real town, a city a little farther wins, far ones say near', () => {
  const f = (name, lat, osm_value) => ({ geometry: { coordinates: [-85.7, lat] }, properties: { name, state: 'Alabama', osm_value } });
  assert.deepEqual(plain(X.driveTownNames([f('Far', 32.6, 'town'), f('Tuskegee', 32.43, 'town')], 32.4, -85.7)), ['Tuskegee, AL', 'near Far, AL']);
  assert.equal(X.driveTownNames([f('Small', 32.41, 'town'), f('Big', 32.45, 'city')], 32.4, -85.7)[0], 'Big, AL');
  assert.deepEqual(plain(X.driveTownNames(null, 1, 1)), []); assert.equal(X.driveState('West Virginia'), 'WV'); assert.equal(X.driveState('Ontario'), 'Ontario');
});
test('markers: both ends always, sensible spacing, never too many', () => {
  for (const mi of [4, 40, 430, 2800]) { const s = X.driveStopMiles(mi); assert.equal(s[0], 0); assert.equal(s.at(-1), mi); assert.ok(s.length <= 18 && s.length >= 2); }
  assert.ok(Math.abs(X.driveStopMiles(430)[1] - 28) < 3);
});
test('GPS finds the place on the road and how far off it you are', () => {
  const p = X.driveAt(road(), 37.5), s = X.driveSnap(road(), p[0], p[1]); assert.ok(Math.abs(s.mi - 37.5) < 0.1 && s.off < 0.05);
  assert.ok(Math.abs(X.driveSnap(road(), p[0] + 5 / 69.05, p[1]).off - 5) < 0.1);
});
test('a stop for food moves every arrival later; a planned drive waits for its leaving time', () => {
  const d = drive({ fix: { mi: 50, at: NOW + 80 * 60000 } });           // should have been there after 50 minutes
  assert.equal(X.driveEta(d, 100), NOW + 130 * 60000);
  assert.ok(X.drivePassed(d, 20, NOW)); assert.ok(!X.drivePassed(d, 80, NOW));
  assert.equal(X.driveEta(drive({ depart: NOW + 5 * H, fix: { mi: 0, at: NOW } }), 100), NOW + 5 * H + 100 * 60000);
});
test('radar: rain 40 miles upwind is over the road an hour later, not now', () => {
  const p = X.driveAt(road(), 50), k = 69.05 * Math.cos(32.4 * Math.PI / 180), at = [p[0], p[1] - 40 / k];
  const g = grid((la, lo) => Math.hypot((la - at[0]) * 69.05, (lo - at[1]) * k) < 15 ? 38 : 0), mv = { direction: 90, speed: 40 };
  assert.equal(X.driveNowcast(g, mv, p[0], p[1], NOW).level, 0);
  const r = X.driveNowcast(g, mv, p[0], p[1], NOW + H); assert.equal(r.level, 2); assert.equal(r.dbz, 38);
  assert.equal(X.driveNowcast(g, mv, p[0], p[1], NOW + 3 * H).level, 0);
  assert.equal(X.driveNowcast(g, mv, 45, -85, NOW), null);               // outside the picture is unknown, not dry
});
test('a whole drive: radar for the first 2 hours, the forecast after, gaps stay unknown', () => {
  const wet = grid(() => 40, { mv: { direction: 90, speed: 30 } }), dry = grid(() => 0, { dry: true }), F = f => [f, f, f];
  let s = X.driveSamples(drive(), { radar: wet, fc: F(fc(0, 0, 0)) }, NOW); assert.ok(s.every(x => x.src === 'radar' && x.level === 2));
  let st = X.driveStretches(s); assert.equal(st.length, 1); assert.equal(X.driveWetWord(st[0]), 'Moderate rain');
  s = X.driveSamples(drive(), { radar: dry, fc: F(fc(90, 3)) }, NOW); assert.equal(X.driveStretches(s).length, 0);
  s = X.driveSamples(drive({ depart: NOW + 4 * H }), { radar: dry, fc: F(fc(90, 3)) }, NOW); assert.ok(s.every(x => x.src === 'forecast')); assert.equal(X.driveStretches(s).length, 1);
  s = X.driveSamples(drive(), {}, NOW); assert.ok(s.every(x => x.level === null)); assert.equal(X.driveStretches(s).length, 0);
  // rain with no measured movement is only trusted for the next 20 minutes
  s = X.driveSamples(drive(), { radar: grid(() => 40), fc: F(fc(0, 0, 0)) }, NOW); assert.ok(s.some(x => x.src === 'radar') && s.at(-1).src === 'forecast');
});
test('one faint speck on radar is not a rain warning', () => {
  const a = { mi: 10, at: NOW, level: 1, dbz: 22, src: 'radar' }; assert.equal(X.driveStretches([a, { ...a, mi: 14, level: 0 }]).length, 0);
  assert.equal(X.driveStretches([{ ...a, dbz: 48 }]).length, 1);
});
test('the forecast is read for the hour you are there, and not past its end', () => {
  const f = fc(0, 0, 3); f.hourly.precipitation_probability[4] = 80; f.hourly.precipitation[4] = 4;   // the hour ending 3 h from now
  assert.equal(X.driveForecastAt(f, NOW + 2.5 * H).level, 2); assert.equal(X.driveForecastAt(f, NOW + 1.5 * H).level, 0);
  assert.equal(X.driveForecastAt(f, NOW + 40 * H), null); assert.equal(X.driveForecastAt(undefined, NOW), null);
});
test('alerts count only if they are on when you get there', () => {
  const at = (a, b) => ({ onset: new Date(NOW + a * H).toISOString(), ends: new Date(NOW + b * H).toISOString() }), eta = NOW + 2 * H;
  assert.equal(X.driveAlertWhen(at(-1, 5), eta, NOW), ''); assert.equal(X.driveAlertWhen(at(-1, 1), eta, NOW), 'before');
  assert.equal(X.driveAlertWhen(at(6, 9), eta, NOW), null); assert.equal(X.driveAlertWhen(at(-5, -1), eta, NOW), null);
});
test('a warning between two markers is found, and a failed check is counted', async () => {
  const box = (a, b) => ({ type: 'Polygon', coordinates: [[[a, 32], [b, 32], [b, 33], [a, 33], [a, 32]]] });
  const d = drive({ depart: Date.now() }), p = X.driveAt(d.pts, 25);
  ctx.reply = u => u.includes('point=') ? { ok: false } : { ok: true, json: async () => ({ features: [{ id: 'w', geometry: box(p[1] - .05, p[1] + .05), properties: { event: 'Tornado Warning' } }, { id: 'far', geometry: box(-80, -79), properties: { event: 'Tornado Warning' } }] }) };
  const r = await X._driveAlerts(d);
  assert.equal(r.route.length, 1); assert.ok(r.route[0].fromMi > 20 && r.route[0].toMi < 30); assert.equal(r.failed, 3);
});
test('the route service only sees rounded places, and a second server is tried', async () => {
  calls.length = 0; ctx.reply = u => u.includes('project-osrm') ? { ok: false, status: 503, json: async () => null } : { ok: true, json: async () => ({ code: 'Ok', routes: [{ geometry: '_p~iF~ps|U_ulLnnqC', distance: 9000, duration: 600, legs: [] }] }) };
  const r = await X._driveFetchRoute({ lat: 30.123456, lon: -87.654321 }, { lat: 34.567891, lon: -83.512345 });
  assert.ok(r.mi > 5); assert.equal(calls.length, 2); for (const u of calls) assert.ok(u.includes('/-87.65,30.12;-83.51,34.57?') && !/\d\.\d{3}/.test(u), u);
});
test('off the road: it says so and keeps the last good place', () => {
  const d = drive({ fix: { mi: 30, at: NOW }, on: true }); X.set(d);
  X.driveFix(33.4, -85.5); assert.ok(X.get().off > 50); assert.equal(X.get().fix.mi, 30);
  const p = X.driveAt(d.pts, 40); X.driveFix(p[0], p[1]); assert.equal(X.get().off, 0); assert.ok(Math.abs(X.get().fix.mi - 40) < 0.1); X.set(null);
});
test('times are shown in the time zone of the place', () => {
  assert.equal(X.driveClock(NOW, 'America/New_York', true), '13:00 EST'); assert.equal(X.driveClock(NOW, 'America/Chicago', true), '12:00 CST'); assert.equal(X.driveDur(23400), '6 h 30 min');
});
test('the drive stays on this phone and out of pictures with a hidden location', () => {
  assert.match(rd('devicelink.js'), /DL_SKIP_KEYS=\['st_drive'/);
  const cap = rd('share.js').split('async function _shareCaptureTab')[1].split('\n}')[0];
  assert.ok(cap.indexOf('driveHide(true)') > 0 && cap.indexOf('driveHide(true)') < cap.indexOf('toCanvas'));
  assert.match(cap, /const noDrive=o\.loc==='hide'/); assert.match(cap, /finally\{[^}]*driveHide\(false\)/);
  // and a refresh in the middle of the picture does not put it back
  let gone = 0, added = 0; const layer = { remove() { gone++; }, hasLayer: () => false };
  ctx.S.map = { hasLayer: () => false }; ctx.L = { layerGroup() { added++; throw new Error('drawn'); } };
  X.set(drive()); X.layer(layer); X.driveHide(true); X.driveDraw(); assert.equal(gone, 1); assert.equal(added, 0);
  assert.throws(() => X.driveHide(false), /drawn/); X.set(null); ctx.S.map = null;
});
