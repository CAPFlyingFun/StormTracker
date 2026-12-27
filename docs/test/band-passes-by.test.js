// v8.72: no arrival time for a band whose measured path misses; the bar quotes the headline's time
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const rd = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const weather = rd('weather.js'), radar = rd('radar.js');
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return s.slice(i, j); };
const band = { isLine: true, etaMin: 300, missMi: 39 }, pass = mi => ({ arrival: null, pass: { mi, distanceMi: mi, bearing: 325, dir: 'NW' } });
const c = vm.createContext({ Date, Math, S: {} });
vm.runInContext(cut(weather, 'const _BAND_CLEAR_MI=', 'function _scopeEtaRainLabel(') + cut(radar, 'function tickerLineMs(', 'function _tickerCellLine('), c);
test('home, Dec 26: path 27 mi NW and band 39 mi off gives no time', () => {
  const r = c._scopeBandClear(pass(27), band);
  assert.equal(r.passesBy, true); assert.equal(c._scopeLineEtaKinds(pass(27), r).length, 0);
});
test('the time stays when the path runs close, the band itself crosses you, or nothing shows a miss', () => {
  assert.equal(c._scopeBandClear(pass(6), band).etaMin, 300);
  assert.equal(c._scopeBandClear(pass(27), { ...band, missMi: 2 }).etaMin, 300);
  assert.equal(c._scopeBandClear(null, band).etaMin, 300);
  assert.equal(c._scopeBandClear(pass(27), null), null);
});
test('the bar takes the headline time only while it is fresh', () => {
  const now = Date.now(), at = (ms, age) => { c.S._scopeLineEta = { ms, at: now - age }; return c.tickerLineMs(); };
  assert.equal(at(now + 39 * 60000, 0), now + 39 * 60000);
  assert.equal(at(now + 39 * 60000, 25 * 60000), null);
  assert.equal(at(now - 10 * 60000, 0), null);
  c.S._scopeLineEta = null; assert.equal(c.tickerLineMs(), null);
});
