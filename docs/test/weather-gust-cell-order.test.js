// v8.38: v8.37 built the Gusts cell before `const windUnit` was declared, so
// renderWeather threw (temporal dead zone) whenever a station reported a real
// gust and the whole weather page failed to load. Keep the order.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
test('the Gusts cell is built after windUnit is declared', () => {
  const unit = src.indexOf('const windUnit=WIND_UNITS[S.windUnit];');
  const cell = src.indexOf('const _gustCell=');
  assert.ok(unit > 0 && cell > 0, 'both declarations exist');
  assert.ok(cell > unit, '_gustCell must come after windUnit');
});
