// v8.67: the forecast list starts two days back, so "today" is not entry 0.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const rd = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const core = rd('core.js'), radar = rd('radar.js');
const idx = core.slice(core.indexOf('function dailyTodayIdx'), core.indexOf('function kmhTo('));
const a = radar.indexOf('  const _ti=fc?dailyTodayIdx'), blk = radar.slice(a, radar.indexOf('  if(S.scanTime){\n    const ago=', a));
const day = k => { const d = new Date(); d.setDate(d.getDate() + k); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const ks = [-2, -1, 0, 1, 2];
const daily = () => ({ time: ks.map(day), sunrise: ks.map(k => day(k) + 'T00:0' + (k + 3)), sunset: ks.map(k => day(k) + 'T23:5' + (k + 3)), temperature_2m_max: [24, 20, 9, 12, 13], temperature_2m_min: [15, 8, -1, 3, 4], precipitation_probability_max: [90, 60, 0, 40, 0] });
const run = d => { const c = vm.createContext({ Date, Math, Array, String, fc: { daily: d }, pool: [], _curLang: 'en', fmtTemp: x => x + 'C', fmtClockShort: x => x.toTimeString().slice(0, 5), S: { forecast: { daily: d } } }); vm.runInContext(idx + blk, c); return c; };
test('ticker: today, tomorrow and the sunset are the right days', () => {
  const t = run(daily()).pool.join('\n');
  assert.match(t, /Today's forecast: High 9C \/ Low -1C · No rain expected/); assert.match(t, /Tomorrow .*High 12C \/ Low 3C · 40%/); assert.doesNotMatch(t, /24C|15C/);
});
test('today missing from the list: say nothing rather than another day', () => {
  const d = daily(); d.time = d.time.map(() => '2020-01-01'); assert.equal(run(d).pool.length, 0);
});
