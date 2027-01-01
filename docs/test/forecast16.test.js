// v8.24: 16-day strip — NWS wording picks the icon for days 1-7, days past 7
// are marked as the long-range trend, and the strip reads the 16-day request.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../js/fc16.js', import.meta.url), 'utf8');
// at: the hour the page thinks it is, today
function load(S, at) {
  const win = {};
  const c = vm.createContext({ S, window: win, document: { querySelectorAll: () => [], getElementById: () => null, head: { appendChild() {} }, createElement: () => ({}) }, console });
  if (at != null) { const d = new Date(); d.setHours(Math.floor(at), (at % 1) * 60, 0, 0); const ms = d.getTime(); c.Date = class extends Date { constructor(...a) { super(...(a.length ? a : [ms])); } static now() { return ms; } }; }
  vm.runInContext(src, c);
  return win;
}
const key = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

test('NWS wording maps to the matching icon code', () => {
  const w = load({});
  assert.equal(w.nwsWmoCode('Sunny'), 0);
  assert.equal(w.nwsWmoCode('Mostly Sunny'), 1);
  assert.equal(w.nwsWmoCode('Partly Cloudy'), 2);
  assert.equal(w.nwsWmoCode('Mostly Cloudy'), 3);
  assert.equal(w.nwsWmoCode('Chance Rain Showers then Mostly Sunny'), 80);
  assert.equal(w.nwsWmoCode('Rain'), 61);
  assert.equal(w.nwsWmoCode('Showers And Thunderstorms Likely'), 95);
  assert.equal(w.nwsWmoCode('Patchy Fog'), 45);
});

test('16 days: NWS icon/rain chance for days 1-7, trend after, today first', () => {
  const t = new Date(), days = [];
  for (let i = -2; i < 16; i++) { const d = new Date(t); d.setDate(t.getDate() + i); days.push(key(d)); }
  const n = days.length;
  const dayName = (k) => ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date(days[k] + 'T12:00').getDay()];
  const S = {
    lat: 30.4, lon: -87.2, tempUnit: 0,
    _fc16: { at: Date.now(), lat: 30.4, lon: -87.2, daily: { time: days, weather_code: Array(n).fill(3), temperature_2m_max: Array(n).fill(20), temperature_2m_min: Array(n).fill(10), precipitation_probability_max: Array(n).fill(5) } },
    _nwsPeriods: [
      { name: 'Today', isDaytime: true, short: 'Sunny', precip: 0 }, { name: 'Tonight', isDaytime: false, short: 'Clear', precip: 0 },
      { name: dayName(4), isDaytime: true, short: 'Chance Rain Showers', precip: 40 }, { name: dayName(4) + ' Night', isDaytime: false, short: 'Rain', precip: 60 },
    ],
  };
  const w = load(S);
  const d = w.fc16Days();
  assert.equal(d.length, 16);
  assert.equal(d[0].lab, 'Today');
  assert.equal(d[0].code, 0, 'today uses the NWS "Sunny" icon, not the model\'s cloud');
  assert.equal(d[0].src, 'NWS');
  assert.equal(d[1].src, 'model', 'a day the NWS text does not cover falls back to the model');
  assert.equal(d[1].code, 3);
  assert.equal(d[1].pp, 5);
  assert.equal(d[1].src, 'model');
  assert.equal(d[1].k, 1);
  assert.equal(d[1].far, false);
  assert.equal(d[2].src, 'NWS');
  assert.equal(d[2].code, 80, 'NWS "Chance Rain Showers" icon');
  assert.equal(d[2].pp, 60, 'the higher of the day and night chances');
  assert.equal(d[7].far, true);
  assert.equal(d[7].src, 'trend');
  assert.equal(d[15].far, true);
  assert.equal(Math.round(d[0].hiC * 9 / 5 + 32), 68);
});

test('v8.51: a holiday name still gets the NWS forecast, matched by date', () => {
  const t = new Date(), days = [0, 1, 2].map(i => { const d = new Date(t); d.setDate(t.getDate() + i); return key(d); });
  const S = { lat: 34.6, lon: -83.5, tempUnit: 0, _nwsPeriods: [
    { name: 'Tonight', isDaytime: false, short: 'Rain', precip: 70, start: days[0] + 'T18:00:00-05:00' },
    { name: 'Christmas Day', isDaytime: true, short: 'Sunny', precip: 0, start: days[1] + 'T06:00:00-05:00' }],
    _lastWeatherData: { daily: { time: days, weather_code: [3, 3, 3], temperature_2m_max: [14, 7, 9], temperature_2m_min: [8, -1, 0] }, current: { temperature_2m: 15, _obsInfo: { src: 'KAJR' } } } };
  const d = load(S).fc16Days();
  assert.equal(d[1].src, 'NWS'); assert.equal(d[1].code, 0);
  assert.equal(d[0].hiC, 15, "today's high is not below the measured temperature");
  S._lastWeatherData.current.temperature_2m = 12;
  assert.equal(load(S).fc16Days()[0].hiC, 15, 'and it stays after cooling off');
  assert.equal(d[1].hiC, 7, 'other days are untouched');
});
test('v8.51: a model temperature never moves today\'s high', () => {
  const day = key(new Date()), S = { lat: 1, lon: 1, _lastWeatherData: { daily: { time: [day], temperature_2m_max: [14], temperature_2m_min: [8] }, current: { temperature_2m: 19 } } };
  assert.equal(load(S).fc16Days()[0].hiC, 14);
});

// v8.68: the first seven days show the official NWS highs and lows
const dk = i => { const d = new Date(); d.setDate(d.getDate() + i); return key(d); };
const mk = (periods, cur) => ({ lat: 34.6, lon: -83.5, tempUnit: 0, _nwsPeriods: periods, _lastWeatherData: { current: cur, daily: { time: [-2, -1, 0, 1, 2].map(dk), weather_code: [3, 3, 3, 3, 3], temperature_2m_max: [24, 20, 4, 9, 10], temperature_2m_min: [15, 8, -2, 1, 2] } } });
const per = (i, day, temp, unit = 'F') => ({ name: 'x', isDaytime: day, short: 'Sunny', precip: 0, temp, unit, start: dk(i) + (day ? 'T06:00:00-05:00' : 'T18:00:00-05:00') });
const F = c => Math.round(c * 9 / 5 + 32);
const obs = c => ({ temperature_2m: c, _obsInfo: { src: 'KAJR' } });
test('v8.68: NWS high and that night\'s low, model where NWS has none', () => {
  const d = load(mk([per(0, true, 44), per(0, false, 24), per(1, true, 52)], obs(-2))).fc16Days();
  assert.deepEqual([F(d[0].hiC), F(d[0].loC)], [44, 24]);
  assert.equal(F(d[1].hiC), 52); assert.equal(d[1].loC, 1, 'no NWS night: model low');
  assert.deepEqual([d[2].hiC, d[2].loC, d[2].src], [10, 2, 'model']);
});
test('v8.68: a warmer reading raises today; a cold morning does not replace tonight\'s low', () => {
  const S = mk([per(0, true, 44), per(0, false, 40)], obs(-3)), w = load(S, 12);
  assert.equal(F(w.fc16Days()[0].loC), 40);
  S._lastWeatherData.current = obs(10); assert.equal(F(w.fc16Days()[0].hiC), 50);
});
// lodge, Jan 1 2027, 5 AM: 28 outside while the tile said low 36, which is the next night's
test('v8.82: from midnight to sunrise a colder reading is today\'s low', () => {
  const night = { ...per(0, false, 30), name: 'Overnight', start: dk(0) + 'T01:00:00-05:00' }, P = [night, per(0, true, 52), per(0, false, 36)];
  const low = (at, c, o = obs(c)) => { const S = mk(P, o); S._lastWeatherData.daily.sunrise = [-2, -1, 0, 1, 2].map(k => dk(k) + 'T07:40'); return F(load(S, at).fc16Days()[0].loC); };
  assert.equal(low(5, -2), 28); assert.equal(low(0.5, -2), 28); assert.equal(low(5, 6), 36, 'warmer than tonight: the forecast low stays');
  assert.equal(low(8, -2), 36, 'after sunrise it is the coming night\'s low'); assert.equal(low(5, 0, { temperature_2m: -2 }), 36, 'a model value is not a reading');
});
test('v8.68: evening keeps the NWS high after NWS drops the day period', () => {
  const S = mk([per(0, true, 44), per(0, false, 24)], obs(3)), w = load(S); w.fc16Days();
  S._nwsPeriods = [per(0, false, 24), per(1, true, 52)];
  let d = w.fc16Days(); assert.deepEqual([F(d[0].hiC), F(d[0].loC), F(d[1].hiC)], [44, 24, 52]);
  S._lastWeatherData.current = obs(-6); assert.equal(w.fc16Days()[0].loC, -6, 'already colder than the forecast low');
});
test('v8.68: after midnight the Overnight period does not hide today', () => {
  const o = { ...per(0, false, 30), name: 'Overnight', start: dk(0) + 'T01:00:00-05:00' };
  const d = load(mk([o, per(0, true, 44), per(0, false, 24)], obs(0))).fc16Days();
  assert.deepEqual([F(d[0].hiC), F(d[0].loC)], [44, 24]);
});
test('v8.68: yesterday\'s NWS list is not used for today; Celsius periods work', () => {
  const d = load(mk([per(-1, false, 60)], obs(0))).fc16Days(); assert.equal(d[0].hiC, 4); assert.equal(d[0].src, 'model');
  assert.equal(load(mk([per(0, true, 7, 'C'), per(0, false, -4, 'C')], obs(0))).fc16Days()[0].hiC, 7);
});
test('v8.68: a new place never shows the last place\'s NWS forecast', () => {
  const wx = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
  assert.match(wx, /function renderWeather\(data\)\{\n\s*S\._nwsPeriods=data&&data\._nwsForecast\|\|null/);
});

// v8.69: the day's high survives closing the app
function loadLS(S, ls) {
  const win = {};
  const c = vm.createContext({ S, window: win, localStorage: ls, document: { querySelectorAll: () => [], getElementById: () => null, head: { appendChild() {} }, createElement: () => ({}) }, console });
  vm.runInContext(src, c); return win;
}
const store = (o = {}) => ({ o, getItem: k => k in o ? o[k] : null, setItem: (k, v) => { o[k] = String(v); } });
test('v8.69: a fresh start in the evening still shows the NWS high; other places and days do not mix', () => {
  const ls = store({ st_seen_today: JSON.stringify({ '2020-01-01|34.60,-83.50': { hi: 40, nwsHi: 40 } }) });
  loadLS(mk([per(0, true, 44), per(0, false, 24)], obs(3)), ls).fc16Days();
  assert.doesNotMatch(ls.o.st_seen_today, /2020-01-01/, 'old days are cleared');
  const eve = () => mk([per(0, false, 24), per(1, true, 52)], obs(-1));
  assert.equal(F(loadLS(eve(), ls).fc16Days()[0].hiC), 44);
  const other = eve(); other.lat = 30.4; assert.equal(loadLS(other, ls).fc16Days()[0].hiC, 4);
  assert.equal(F(loadLS(eve(), ls).fc16Days()[0].hiC), 44, 'and it is still there after viewing another place');
});
test('v8.69: broken or blocked storage changes nothing', () => {
  assert.equal(F(loadLS(mk([per(0, true, 44), per(0, false, 24)], obs(3)), store({ st_seen_today: '{bad' })).fc16Days()[0].hiC), 44);
  const no = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  assert.equal(F(loadLS(mk([per(0, true, 44), per(0, false, 24)], obs(3)), no).fc16Days()[0].hiC), 44);
});

// v8.72: "Overnight" (midnight to 6 AM) counts for today until its day period begins
test('v8.72: rain expected overnight shows on Today after midnight', () => {
  const today = key(new Date());
  const go = (startMs, over, day = { precip: 11, short: 'Mostly Sunny' }) => {
    const S = { lat: 30.4, lon: -87.2, tempUnit: 0, _fc16: { lat: 30.4, lon: -87.2, daily: { time: [today] } },
      _nwsPeriods: [{ name: 'Overnight', isDaytime: false, start: today + 'T00:00:00', detail: 'Storms before 5am.', ...over },
        { name: 'Sunday', isDaytime: true, start: today + 'T23:59:59', temp: 65, ...day }, { name: 'Sunday Night', isDaytime: false, precip: 1, short: 'Mostly Cloudy', temp: 41 }] };
    if (startMs === 'past') S._nwsPeriods[1].start = today + 'T00:00:00';
    return load(S).fc16Days()[0];
  };
  const wet = { precip: 90, short: 'Showers And Thunderstorms' };
  assert.equal(go('future', wet).pp, 90); assert.equal(go('future', wet).code, 95); assert.equal(go('future', wet).over.name, 'Overnight');
  assert.equal(go('past', wet).pp, 11, 'once the day has begun, the night before no longer counts'); assert.equal(go('past', wet).code, 1);
  assert.equal(go('future', { precip: 5, short: 'Cloudy' }).pp, 11); assert.equal(go('future', { precip: 5, short: 'Cloudy' }).code, 1, 'a dry night keeps the day icon');
});
