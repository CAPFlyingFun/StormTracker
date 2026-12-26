// v8.69: the ticker does not talk about sunshine after dark.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const rd = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const core = rd('core.js'), radar = rd('radar.js');
const idx = core.slice(core.indexOf('function dailyTodayIdx'), core.indexOf('function _isDaytimeNow'));
const a = radar.indexOf("  if(w){\n    // day or night from today's sunrise"), blk = radar.slice(a, radar.indexOf('  const _ti=fc?dailyTodayIdx', a));
const n = new Date(), day = n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0') + '-' + String(n.getDate()).padStart(2, '0');
const H = 36e5, id = x => String(x);
const run = (cc, sun, is_day, t = 5) => {
  const daily = sun ? { time: [day], sunrise: [new Date(Date.now() + sun[0] * H).toISOString()], sunset: [new Date(Date.now() + sun[1] * H).toISOString()] } : null;
  const c = vm.createContext({ Date, Math, Array, String, pool: [], w: { cloud_cover: cc, is_day, temperature_2m: t, _nwsDesc: 'Clear' }, S: { forecast: { daily } }, wmoDesc: id, fmtTemp: id, cloudCategory: id });
  vm.runInContext(idx + blk, c); return c.pool.join('\n');
};
test('after sunset: night wording at every cloud amount, even if is_day lags', () => {
  for (const cc of [0, 20, 50, 80, 100]) assert.doesNotMatch(run(cc, [-10, -0.4], 1), /sun|☀|🌞|⛅|🌤|🌥|today/i);
  assert.match(run(0, [-10, -0.4], 1), /🌙 Clear skies tonight/);
  assert.doesNotMatch(run(0, [-10, -0.4], 0, 32), /sunny/i);
});
test('daytime wording is unchanged', () => {
  assert.match(run(0, [-3, 3], 1), /Pure sunshine/); assert.match(run(0, [-3, 3], 1, 32), /Warm and sunny/);
});
test('no sunrise data: use the day flag', () => {
  assert.match(run(0, null, 0), /tonight/); assert.match(run(0, null, 1), /Pure sunshine/);
});
