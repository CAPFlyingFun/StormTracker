// v8.11: the SURFACE corner shows gusts when they beat the steady wind.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
const a = src.indexOf('function _scopeGustLine('), b = src.indexOf('function _scopeSurfaceObs(', a);
const c = vm.createContext({ S: { radarMetric: false }, _scopeEscapeHtml: s => String(s) });
vm.runInContext(src.slice(a, b), c);
const it = (g, extra = {}) => ({ lbl: 'surface', col: '#5eead4', gustMph: g, ...extra });

test('KNPA 12:51 PM, 21 mph gusting 37: "Gusts 37 mph"', () => {
  assert.match(c._scopeGustLine(it(36.8), 20.7), /Gusts 37 mph/);
});
test('no gust, a gust barely above the wind, or calm: nothing', () => {
  assert.equal(c._scopeGustLine(it(null), 10), '');
  assert.equal(c._scopeGustLine(it(11), 10), '');
  assert.equal(c._scopeGustLine(it(20, { calm: true }), 0), '');
  assert.equal(c._scopeGustLine({ lbl: 'line', gustMph: 50 }, 10), '');
});
test('km/h when the radar is metric', () => {
  c.S.radarMetric = true;
  assert.match(c._scopeGustLine(it(36.8), 20.7), /Gusts 59 km\/h/);
  c.S.radarMetric = false;
});
