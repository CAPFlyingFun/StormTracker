// v8.24: 16-day strip — NWS wording picks the icon for days 1-7, days past 7
// are marked as the long-range trend, and the strip reads the 16-day request.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../js/fc16.js', import.meta.url), 'utf8');
function load(S) {
  const win = {};
  const c = vm.createContext({ S, window: win, document: { querySelectorAll: () => [], getElementById: () => null, head: { appendChild() {} }, createElement: () => ({}) }, console });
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
