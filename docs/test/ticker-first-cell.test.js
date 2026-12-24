// v8.50: the scrolling bar and the headline quote the same first cell
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const rd = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const radar = rd('radar.js'), weather = rd('weather.js');
const cut = (s, a, b) => s.slice(s.indexOf(a), s.indexOf(b, s.indexOf(a)));
const near = { dist: 10.8, bearing: 234, centerMin: 7 }, far = { dist: 18.2, bearing: 226, centerMin: 19 };
function ms(d) {
  const c = vm.createContext({ Date, Math, Array, S: { _rainClockData: d } });
  vm.runInContext(cut(weather, 'function _rcWindowOrigin(', '// v7.66: LOCAL PRIORITY') + cut(radar, 'function tickerFirstCellMs(', 'function _tickerCellLine('), c);
  const t = c.tickerFirstCellMs();
  return t == null ? null : Math.round((t - Date.now()) / 60000);
}
test('quotes the first cell to arrive, as the headline does', () => {
  assert.equal(ms({ ready: true, windows: [{ startMin: 5, endMin: 8, cells: [far, near] }] }), 7);
});
test('falls back when raining now, stale, forecast only, or nothing is tracked', () => {
  const w = { startMin: 5, endMin: 8, cells: [near] };
  assert.equal(ms({ ready: true, rainingNow: true, windows: [{ ...w, startMin: -2 }] }), null);
  assert.equal(ms({ ready: true, windows: [{ ...w, startMin: 0 }] }), 7, 'rain due any minute still quotes that cell');
  assert.equal(ms({ ready: true, stale: true, windows: [w] }), null);
  assert.equal(ms({ ready: true, windows: [{ ...w, cells: [{ ...near, forecast: true }] }] }), null);
  assert.equal(ms({ ready: true, windows: [] }), null);
  assert.equal(ms(null), null);
});
test('the bar uses it, and labels the strength as the peak of everything inbound', () => {
  const t = cut(radar, 'function updateThreatTicker(', 'let _tickerCdTimer');
  assert.match(t, /const _first=tickerFirstCellMs\(\)/);
  assert.match(t, /first cell center ETA/);
  assert.doesNotMatch(t, /moving toward you \(\$\{maxDbz\}/);
});
