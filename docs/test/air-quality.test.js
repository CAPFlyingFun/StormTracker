// v8.74: air quality — the US index from Open-Meteo's model, labelled
// "Estimated", with a main-screen line only from 101 up.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const src = fs.readFileSync(new URL('../js/airquality.js', import.meta.url), 'utf8');
function load(S, extra = {}) {
  const win = {};
  vm.runInContext(src, vm.createContext({ S, window: win, document: { querySelectorAll: () => [] }, console: { log() {} }, ...extra }));
  return win;
}
const plain = (x) => JSON.parse(JSON.stringify(x));
const NOW = Date.UTC(2026, 11, 30, 3, 20);   // 21:20 CST
const reply = (aqi, over = {}) => ({
  utc_offset_seconds: -21600,
  current: { time: '2026-12-29T21:00', us_aqi: aqi, us_aqi_pm2_5: aqi, us_aqi_ozone: 20, us_aqi_pm10: 12, pm2_5: 9.4, dust: 0, ...over },
  hourly: {
    time: ['2026-12-29T08:00', '2026-12-29T21:00', '2026-12-29T22:00', '2026-12-30T00:00', '2026-12-30T12:00', '2026-12-31T05:00'],
    us_aqi: [150, 50, 61, 40, 77.6, null],
  },
});
const state = (aqi, over) => ({ lat: 30.4, lon: -87.2, _aq: { at: NOW, lat: 30.4, lon: -87.2, data: reply(aqi, over) } });

test('EPA categories at their edges', () => {
  const w = load({});
  const want = [[0, 'Good'], [50, 'Good'], [50.6, 'Moderate'], [51, 'Moderate'], [100, 'Moderate'], [101, 'Unhealthy for sensitive groups'],
    [150, 'Unhealthy for sensitive groups'], [151, 'Unhealthy'], [200, 'Unhealthy'], [201, 'Very unhealthy'], [300, 'Very unhealthy'], [301, 'Hazardous'], [480, 'Hazardous']];
  for (const [v, name] of want) assert.equal(w.aqCategory(v).name, name, String(v));
  assert.equal(w.aqCategory(null), null);
  assert.equal(w.aqCategory('x'), null);
});

test('main pollutant is the highest part; missing parts are not zeros', () => {
  const w = load({});
  assert.equal(w.aqMain({ us_aqi_pm2_5: 40, us_aqi_ozone: 71, us_aqi_pm10: null }).name, 'Ozone');
  assert.equal(w.aqMain({ us_aqi_pm2_5: null }), null);
});

test('days: highest hour of each local day, past hours and gaps left out', () => {
  const w = load({});
  const r = reply(50);
  assert.deepEqual(plain(w.aqDays(r.hourly, r.current.time)), [{ date: '2026-12-29', v: 61 }, { date: '2026-12-30', v: 77.6 }]);
});

test('the main-screen line starts at 101 and says it is an estimate', () => {
  for (const v of [12, 74, 100]) { const w = load(state(v)); assert.equal(w.aqLineHtml(w.aqNow(NOW)), '', String(v)); assert.equal(w.aqLineText(w.aqNow(NOW)), ''); }
  const w = load(state(128)), html = w.aqLineHtml(w.aqNow(NOW));
  assert.match(html, /Air quality 128 · Unhealthy for sensitive groups/);
  assert.match(html, /estimated/);
  assert.equal(w.aqLineHtml(null), '');
});

test('tile: number, category, main pollutant, smoke, dust, estimate label and credit', () => {
  const w = load(state(74)), h = w.aqTileHtml(w.aqNow(NOW));
  for (const re of [/>74</, /Moderate/, /Mainly fine particles \(PM2\.5\)/, /9\.4 µg\/m³/, /0\.0 µg\/m³/, /Estimated/, /Right now:/, /averages particles over about a day/, /not a monitor/, /Open-Meteo/, /Copernicus CAMS/]) assert.match(h, re);
  assert.equal(w.aqTileHtml(null), '');
  // a value the model does not give shows as a gap, not zero
  const g = load(state(74, { dust: null }));
  assert.match(g.aqTileHtml(g.aqNow(NOW)), /Dust <b[^>]*>--/);
});

test('Now card box: number, category, estimate label; empty without data', () => {
  const w = load(state(35)), h = w.aqCellHtml(w.aqNow(NOW));
  assert.match(h, />35</); assert.match(h, /Good/); assert.match(h, /Estimated · details/);
  assert.equal(w.aqCellHtml(null), '');
});

test('tapping the box opens and closes the details', () => {
  const mk = () => ({ style: {}, innerHTML: '' }), m = { '.aq-cell-mount': mk(), '.aq-detail-mount': mk(), '.aq-line-mount': mk() };
  const now = Date.now(), st = state(35); st._aq.data.utc_offset_seconds = 0; st._aq.data.current.time = new Date(now).toISOString().slice(0, 16);
  const w = load(st, { document: { querySelectorAll: (q) => (m[q] ? [m[q]] : []), querySelector: () => null } });
  w.aqRenderAll(); assert.equal(m['.aq-detail-mount'].innerHTML, ''); assert.equal(m['.aq-cell-mount'].style.display, '');
  w.aqToggle(); assert.match(m['.aq-detail-mount'].innerHTML, /Smoke/); assert.match(m['.aq-cell-mount'].innerHTML, /close/);
  w.aqToggle(); assert.equal(m['.aq-detail-mount'].innerHTML, '');
});

test('nothing for another place, an old reading, or no index', () => {
  const moved = state(74); moved.lat = 34.7;
  assert.equal(load(moved).aqNow(NOW), null);
  assert.equal(load(state(74)).aqNow(NOW + 5 * 3600000), null);
  assert.equal(load(state(null)).aqNow(NOW), null);
  assert.equal(load({ lat: 30.4, lon: -87.2 }).aqNow(NOW), null);
});

// v8.82: measured by EPA monitors when there are any nearby
const area = (n, la, lo, v, s = 'FL') => ({ n, s, la, lo, v });
const T = NOW / 1000 - 3600, PNS = area('Pensacola', 30.688, -87.156, { pm25: [173, T], pm10: [73, T], o3: [19, T] });
const meas = (aqi, epa, over) => { const S = state(aqi, over); S._aq.epa = epa; return S; };

test('measured: the monitors win over the model, in the number, label and credit', () => {
  const w = load(meas(35, [PNS])), q = w.aqNow(NOW), h = w.aqTileHtml(q);
  assert.equal(q.v, 173); assert.equal(q.cat.name, 'Unhealthy');
  for (const re of [/>173</, /US index · Measured/, /Mainly fine particles/, /PM2\.5 <b[^>]*>173</, /Ozone <b[^>]*>19</, /PM10 <b[^>]*>73</, /Pensacola, FL area/, /EPA AirNow/, /computer model that can miss local smoke/]) assert.match(h, re);
  assert.doesNotMatch(h, /Estimated|µg/); assert.match(w.aqCellHtml(q), /Measured · details/);
  assert.match(w.aqLineHtml(q), /Air quality 173 · Unhealthy.*measured/s);
  assert.deepEqual(plain(q.days), [{ date: '2026-12-29', v: 173 }, { date: '2026-12-30', v: 77.6 }], 'today is at least what was measured');
});
test('measured: too far, too old, or without fine particles falls back to the estimate', () => {
  const far = { ...PNS, la: 31 }, old = area('Pensacola', 30.5, -87.2, { pm25: [173, NOW / 1000 - 4 * 3600] }), o3 = area('Pensacola', 30.5, -87.2, { o3: [60, T] });
  for (const a of [[far], [old], [o3], [], null, [{}]]) { const q = load(meas(35, a)).aqNow(NOW); assert.equal(q.v, 35); assert.ok(!q.measured); }
});
test('measured: each pollutant from the nearest area that has it', () => {
  const near = area('Near', 30.45, -87.2, { pm25: [60, T] }), q = load(meas(35, [PNS, near])).aqNow(NOW);
  assert.equal(q.v, 73); assert.equal(q.main.key, 'pm10'); assert.equal(q.main.area, 'Pensacola, FL'); assert.equal(q.measured.parts[0].v, 60);
});
test('measured: no ozone monitor and the model puts ozone higher: the model stays', () => {
  const pm = area('Near', 30.45, -87.2, { pm25: [40, T] });
  assert.ok(!load(meas(110, [pm], { us_aqi_ozone: 110 })).aqNow(NOW).measured); assert.equal(load(meas(35, [pm])).aqNow(NOW).v, 40);
});
test('measured still shows when the model is down', () => {
  const S = meas(35, [PNS]); S._aq.data = null; const w = load(S), q = w.aqNow(NOW);
  assert.equal(q.v, 173); assert.deepEqual(plain(q.days), []); assert.doesNotMatch(w.aqTileHtml(q), /Open-Meteo|undefined|NaN/);
});

test('fetch: keyless, rounded place, both sources, a cache, and a pause after a failure', async () => {
  const urls = [], up = { model: true, epa: true };
  const S = { lat: 34.6137, lon: -83.5251 };
  const fetch = async (u) => { urls.push(String(u)); const e = /\/airnow\?/.test(u), ok = e ? up.epa : up.model; return { ok, status: ok ? 200 : 429, json: async () => (e ? { areas: [PNS] } : reply(33)) }; };
  const w = load(S, { fetch });
  await w.aqFetch(); await w.aqFetch();
  assert.equal(urls.length, 2);
  const u = new URL(urls[0]), e = new URL(urls[1]);
  assert.equal(u.hostname, 'air-quality-api.open-meteo.com');
  assert.equal(u.searchParams.get('latitude'), '34.6'); assert.equal(e.searchParams.get('lat'), '34.6'); assert.equal(e.searchParams.get('lon'), '-83.5');
  assert.equal(u.searchParams.has('apikey'), false);
  assert.equal(S._aq.lat, 34.6137); assert.equal(S._aq.epa.length, 1);
  S.lat = 30.4; up.model = false;
  await w.aqFetch(); assert.equal(urls.length, 4); assert.equal(S._aq.data, null, 'not the other place\'s model'); assert.equal(S._aq.epa.length, 1);
  S.lat = 32; up.epa = false;
  await w.aqFetch(); await w.aqFetch(); assert.equal(urls.length, 6); assert.equal(S._aq.lat, 30.4);
});
test('fetch: outside the US only the model is asked', async () => {
  const urls = [], w = load({ lat: 51.5, lon: -0.1 }, { isUSLocation: () => false, fetch: async u => { urls.push(u); return { ok: true, json: async () => reply(33) }; } });
  await w.aqFetch(); assert.equal(urls.length, 1); assert.doesNotMatch(urls[0], /airnow/);
});

test('its request has its own quota scope, so a failure never pauses the weather', () => {
  const om = createRequire(import.meta.url)('../js/open-meteo-client.js');
  const u = 'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=30.4&longitude=-87.2&current=a,b,c,d,e,f,g,h,i&hourly=us_aqi&forecast_days=5';
  const p = om.classifyRequest(u);
  assert.equal(p.scope, 'air');
  assert.equal(p.ttlMs, 3600000);
  assert.ok(om.estimateWeightedCost(u) <= 1.2);
  assert.equal(om.classifyRequest('https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-87').scope, 'weather');
});
