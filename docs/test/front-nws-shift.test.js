// v8.32: a front needs a real wind shift (>= 45°), and US fronts are timed
// from the NWS forecast grid. Numbers from the Clarkesville, GA lodge, Dec 20.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../js/fronts.js', import.meta.url), 'utf8');
const a = src.indexOf('function _thetaE('), b = src.indexOf("if(typeof window!=='undefined')window.frontPassages", a);
function ctx() { const c = vm.createContext({ Date, Math, Number }); vm.runInContext(src.slice(a, b), c); return c; }

const F = f => (f - 32) / 1.8;
// hourly series from [hoursFromNow, tempF, dewF, windDir] knots, linearly filled
function series(knots) {
  const t0 = Math.floor(Date.now() / 3.6e6) * 3.6e6;
  const m = { times: [], temperature_2m: [], dew_point_2m: [], pressure_msl: [], wind_direction_10m: [], wind_speed_10m: [] };
  for (let h = knots[0][0]; h <= knots[knots.length - 1][0]; h++) {
    let k = 0; while (k < knots.length - 2 && knots[k + 1][0] <= h) k++;
    const [h0, T0, D0, W0] = knots[k], [h1, T1, D1, W1] = knots[k + 1], f = h1 === h0 ? 0 : (h - h0) / (h1 - h0);
    let dw = ((W1 - W0 + 540) % 360) - 180;
    m.times.push(t0 + h * 3.6e6);
    m.temperature_2m.push(F(T0 + (T1 - T0) * f));
    m.dew_point_2m.push(F(D0 + (D1 - D0) * f));
    m.pressure_msl.push(1016);
    m.wind_direction_10m.push((W0 + dw * f + 360) % 360);
    m.wind_speed_10m.push(6);
  }
  return m;
}

test('wind turn is the smaller angle between two directions', () => {
  const c = ctx();
  assert.equal(c._windTurn(232, 251), 19);
  assert.equal(c._windTurn(86, 125), 39);
  assert.equal(c._windTurn(350, 20), 30);
  assert.equal(c._windTurn(180, 270), 90);
});

test('morning warm-up with an easterly wind grazing 120° is not a warm front', () => {
  // Open-Meteo, Tue 7-10 AM: 37->47°F, dew 27->41°F, wind 86°->125°
  const m = series([[-14, 45, 30, 250], [0, 37, 27, 86], [3, 47, 41, 125], [6, 55, 36, 99], [12, 49, 38, 80], [30, 49, 49, 21], [40, 53, 52, 55]]);
  const fp = ctx().frontPassages(m);
  const now = m.times[14];
  assert.ok(!fp.events.some(e => e.type === 'warm' && e.t < now + 6 * 3.6e6), JSON.stringify(fp.events));
});

test('evening cooling with the wind moving 19° is not a front', () => {
  // Mon 4-7 PM: 57->46°F, dew 46->40°F, wind 232°->251°
  const m = series([[-14, 35, 25, 258], [0, 57, 46, 232], [3, 46, 40, 251], [6, 41, 36, 242], [30, 55, 36, 94], [40, 50, 38, 80]]);
  const fp = ctx().frontPassages(m);
  const now = m.times[14];
  assert.ok(!fp.events.some(e => e.t > now && e.t < now + 8 * 3.6e6), JSON.stringify(fp.events));
});

test('NWS Wednesday: E->SE with moisture and warming is a warm front; S->W with drying is a cold front', () => {
  // NWS hourly, Wed: 49/48 ENE -> 61/60 SSE (afternoon), then SW with 54/45 overnight
  const m = series([[-14, 48, 45, 67], [0, 49, 48, 67], [3, 51, 51, 67], [6, 54, 54, 90], [9, 58, 58, 135], [12, 61, 60, 157],
    [15, 61, 61, 170], [18, 60, 60, 180], [21, 54, 49, 270], [24, 50, 40, 270], [40, 48, 36, 280]]);
  const fp = ctx().frontPassages(m);
  const warm = fp.events.find(e => e.type === 'warm'), cold = fp.events.find(e => e.type === 'cold');
  assert.ok(warm, JSON.stringify(fp.events));
  assert.ok(cold, JSON.stringify(fp.events));
  assert.ok(warm.t < cold.t, JSON.stringify(fp.events));
});

test('the NWS grid becomes an hourly front series (km/h wind to mph, pressure borrowed)', async () => {
  const full = fs.readFileSync(new URL('../js/fronts.js', import.meta.url), 'utf8');
  const wx = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
  const pa = wx.indexOf('function _parseNwsValidTime('), pb = wx.indexOf('async function _nwsQpfOnce(', pa);
  const h0 = Math.floor(Date.now() / 3.6e6) * 3.6e6;
  const iso = t => new Date(t).toISOString().replace('.000Z', '+00:00');
  const layer = (f, step) => ({ values: Array.from({ length: 48 / step }, (_, k) => ({ validTime: iso(h0 + k * step * 3.6e6) + '/PT' + step + 'H', value: f(k) })) });
  const S = { lat: 34.607, lon: -83.506, _nwsGrid: { fetchedAt: Date.now(), lat: 34.607, lon: -83.506, props: {
    temperature: layer(k => 10 + k * 0.1, 1), dewpoint: layer(k => 5, 1), windDirection: layer(k => 90, 3), windSpeed: layer(k => 16.09344, 6) } } };
  const c = vm.createContext({ Date, Math, Number, String, Array, Map, Object, JSON, console: { log() {} }, S, localStorage: { getItem: () => null, setItem() {} } });
  vm.runInContext(wx.slice(pa, pb), c);
  vm.runInContext(full, c);
  const om = { times: [h0, h0 + 24 * 3.6e6], pressure_msl: [1020, 1010] };
  const m = c._frontNwsMeteogram(om);
  assert.ok(m && m._fromNws, 'series built');
  assert.equal(m.times.length, 48);
  assert.ok(Math.abs(m.wind_speed_10m[0] - 10) < 0.01, 'km/h -> mph: ' + m.wind_speed_10m[0]);
  assert.equal(m.wind_direction_10m[5], 90);
  assert.equal(m.pressure_msl[0], 1020);
  assert.equal(m.pressure_msl[40], 1016);   // no Open-Meteo hour within 3 h
  S._nwsGrid.fetchedAt = Date.now() - 4 * 3.6e6;
  assert.equal(c._frontNwsMeteogram(om), null, 'stale grid is not used');
});
