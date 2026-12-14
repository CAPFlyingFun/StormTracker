// v8.08: the animated wind gauge stays within what the station measured.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
const a = src.indexOf('function _updateWindRange('), b = src.indexOf('function _getForecastWind(', a);
const c = vm.createContext({});
vm.runInContext('var _windBase={spd:0,gust:0};var _windFloor=0,_windCeil=0;' + src.slice(a, b) + ';this.r=(s,g)=>{_windBase={spd:s,gust:g};_updateWindRange();return[_windFloor,_windCeil]}', c);

test('a 32 kt gust is the top of the gauge, not 10% above it', () => {
  const kmh = 32 * 1.852, [, ceil] = c.r(9 * 1.852, kmh);
  assert.equal(ceil, kmh);
});
test('no gust: a small flutter over the steady wind', () => {
  const [floor, ceil] = c.r(20, null);
  assert.equal(floor, 10);
  assert.ok(Math.abs(ceil - 22) < 1e-9);
});
test('AWC refresh treats a report with no gust as no gust', () => {
  assert.match(src, /const newGust=awc\.gustKmh!=null\?awc\.gustKmh:newSpd;/);
});
