// v8.13: Weather tab card layout helpers.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync(new URL('../js/layout.js', import.meta.url), 'utf8');
function ctx(store = {}, S = {}) {
  const ls = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } };
  const c = vm.createContext({ localStorage: ls, S, document: { documentElement: { dataset: {} } },
    fmtWind: k => Math.round(k / 1.609344) + ' mph', _dirWithDegrees: d => 'D' + d, beaufortFromKmh: () => 3, _BFT_NAME: ['', '', '', 'Gentle Breeze'], JSON });
  vm.runInContext(src.slice(0, src.indexOf("if(typeof window!=='undefined')")), c);
  return c;
}
test('cards are on by default; Classic switches them off; the alternate layout never uses them', () => {
  assert.equal(ctx().wxCardsOn(), true);
  assert.equal(ctx({ st_wxCards: '0' }).wxCardsOn(), false);
  const c = ctx(); c.document.documentElement.dataset.layout = 'ts';
  assert.equal(c.wxCardsOn(), false);
});
test('saved card order is kept, unknown ids dropped, missing ones added', () => {
  assert.deepEqual([...ctx({ st_wxCardOrder: '["fc","bogus","now"]' })._wxCardOrder()], ['fc', 'now', 'rain', 'trop']);
});
test('wind row: station reading with gust, the same numbers as the SURFACE corner', () => {
  const c = ctx({}, { weather: {} });
  c._scopeSurfaceObs = () => ({ kmh: 19.3, gustKmh: 32.2, dir: 200, src: 'KNPA' });
  const h = c.wxWindRow();
  assert.match(h, /12 mph/);
  assert.match(h, /from D200/);
  assert.match(h, /Gusts 20 mph/);
  assert.match(h, /Measured · KNPA/);
});
test('wind row: no station, model wind; small gust not shown', () => {
  const c = ctx({}, { weather: { wind_speed_10m: 16, wind_gusts_10m: 18, wind_direction_10m: 90 } });
  c._scopeSurfaceObs = () => null;
  const h = c.wxWindRow();
  assert.match(h, /10 mph/);
  assert.doesNotMatch(h, /Gusts/);
  assert.match(h, /Model estimate/);
});
