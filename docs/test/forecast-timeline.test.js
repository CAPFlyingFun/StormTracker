// v8.14: 48-hour forecast timeline helpers.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync(new URL('../js/fctimeline.js', import.meta.url), 'utf8');
const c = vm.createContext({ S: { tempUnit: 0, windUnit: 0, presUnit: 0 }, kmhTo: (k) => (k / 1.609).toFixed(1), localStorage: { getItem: () => null, setItem() {} } });
vm.runInContext(src.slice(0, src.indexOf('function renderForecastTimeline(')), c);

test('window: 48 hours from the current hour', () => {
  const base = Date.UTC(2026, 11, 14, 0);
  const h = { time: Array.from({ length: 72 }, (_, i) => new Date(base + i * 3600000).toISOString()) };
  const w = c.fctWindow(h, base + 14.5 * 3600000);
  assert.equal(w.length, 48);
  assert.equal(w[0], 14);
});
test('units: °F, mph and inHg by default; °C when chosen', () => {
  assert.equal(Math.round(c._fctVal('temp', 20)), 68);
  assert.equal(Math.round(c._fctVal('gust', 32.2)), 20);
  assert.equal(c._fctVal('pres', 1004).toFixed(2), '29.65');
  c.S.tempUnit = 1;
  assert.equal(c._fctVal('dew', 18), 18);
  c.S.tempUnit = 0;
  assert.equal(c._fctLabel('temp', 67.6), '68°');
  assert.equal(c._fctVal('temp', null), null);
});
