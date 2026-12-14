import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { degToDir } = require('../../docs/js/radar-shared.js');

function fixture(metric = false) {
  const band = () => ({ style: {}, dataset: {}, innerHTML: '' });
  const top = band(), bottom = band();
  const wrap = { querySelector: id => id.endsWith('-top') ? top : bottom };
  const context = vm.createContext({
    S: { radarMetric: metric },
    degToDir,
    document: { getElementById: () => wrap },
  });
  const source = fs.readFileSync(require.resolve('../../docs/js/weather.js'), 'utf8');
  vm.runInContext(source.slice(source.indexOf('function _dirWithDegrees('),
    source.indexOf('function _drawBandPass(')), context);
  return { context, top, bottom };
}

test('scope direction labels normalize wraparound and use exact reciprocal bearings', () => {
  const { context: c } = fixture();
  for (const [heading, normalized, reciprocal] of [
    [56, 56, 236], [236, 236, 56], [0, 0, 180],
    [360, 0, 180], [-1, 359, 179], [721, 1, 181],
  ]) {
    assert.equal(c._scopeNormalizeDir(heading), normalized);
    assert.equal(c._scopeReciprocalDir(heading), reciprocal);
  }
  assert.equal(c._dirWithDegrees(359.6), 'N (0°)');
  assert.equal(c._dirWithDegrees(56), 'NE (56°)');
  for (const value of [null, undefined, '', NaN]) {
    assert.equal(c._scopeNormalizeDir(value), null);
    assert.equal(c._scopeReciprocalDir(value), null);
  }
});

test('all four scope indicators show prominent speed and explicit To/From rows', () => {
  const { context: c, top, bottom } = fixture();
  c._renderScopeKeyBands([
    { lbl: 'cells', dir: 56, mph: 45, col: '#ffe14d' },
    { lbl: 'line', dir: 75, mph: 32, col: '#a78bfa' },
    { lbl: 'upper', dir: c._scopeReciprocalDir(249), from: 249, mph: 55, col: '#ff3fe0' },
    { lbl: 'surface', dir: c._scopeReciprocalDir(208), from: 208, mph: 13, col: '#5eead4' },
  ], 'key');
  assert.match(top.innerHTML, /CELLS/);
  assert.match(top.innerHTML, /45 mph/);
  assert.match(top.innerHTML, /To: NE \(56°\)/);
  assert.match(top.innerHTML, /From: SW \(236°\)/);
  assert.match(top.innerHTML, /To: ENE \(75°\)/);
  assert.match(top.innerHTML, /From: WSW \(255°\)/);
  assert.match(bottom.innerHTML, /To: ENE \(69°\)/);
  assert.match(bottom.innerHTML, /From: WSW \(249°\)/);
  assert.match(bottom.innerHTML, /To: NNE \(28°\)/);
  assert.match(bottom.innerHTML, /From: SSW \(208°\)/);
  assert.equal(top.style.display, 'grid');
  assert.equal(bottom.style.display, 'grid');
});

test('scope indicators retain metric speeds, unknown headings, and hidden placement settings', () => {
  const { context: c, top, bottom } = fixture(true);
  c._renderScopeKeyBands([
    { lbl: 'line', dir: null, mph: 1, col: '#a78bfa', still: true },
    { lbl: 'upper', dir: null, mph: null, col: '#ff3fe0', missing: true },
  ], 'key');
  assert.match(top.innerHTML, /2 km\/h/);
  assert.match(top.innerHTML, /To: —/);
  assert.match(top.innerHTML, /From: —/);
  // A band with no measurement says why instead of showing a bare dash (v7.90).
  assert.match(bottom.innerHTML, /data-motion-reason[^>]*>Waiting for winds</);
  assert.doesNotMatch(bottom.innerHTML, /To: —/);
  assert.doesNotMatch(top.innerHTML, /data-motion="cells"/);
  assert.doesNotMatch(bottom.innerHTML, /data-motion="surface"/);
  for (const placement of ['off', 'dial']) {
    c._renderScopeKeyBands([], placement);
    assert.equal(top.style.display, 'none');
    assert.equal(bottom.style.display, 'none');
  }
});

test('v8.03: calm surface wind shows "Calm" and no direction', () => {
  const { context: c, bottom } = fixture(true);
  c._renderScopeKeyBands([{ lbl: 'surface', dir: null, from: null, mph: 0, col: '#5eead4', calm: true, obs: 'KPNS', obsMi: 12 }], 'key');
  assert.match(bottom.innerHTML, /Calm/);
  assert.doesNotMatch(bottom.innerHTML, /To:|From:/);
  assert.match(bottom.innerHTML, /Measured · KPNS/);
});
