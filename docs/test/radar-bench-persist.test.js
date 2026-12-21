// v8.34: the NEXRAD outage bench survives a reload (Dec 21 IEM outage).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../js/radar.js', import.meta.url), 'utf8');
const a = src.indexOf("const _NEXRAD_BAD_KEY="), b = src.indexOf('function clearRadarSourceBench(', a);
const block = src.slice(a, src.indexOf('\n', b) + 1);
function load(store) {
  const ls = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  const c = vm.createContext({ Date, String, Number, localStorage: ls, S: {} });
  vm.runInContext(block, c);
  return c;
}

test('a bench set before a reload is still in force after it', () => {
  const store = {};
  const first = load(store);
  assert.equal(first.nexradBenched(), false);
  first._markNexradBad();
  assert.equal(first.nexradBenched(), true);
  const reloaded = load(store);
  assert.equal(reloaded.nexradBenched(), true);
});

test('an expired or implausible stored bench is ignored', () => {
  assert.equal(load({ st_nexradBadUntil: String(Date.now() - 1000) }).nexradBenched(), false);
  assert.equal(load({ st_nexradBadUntil: String(Date.now() + 3 * 3600000) }).nexradBenched(), false);
  assert.equal(load({ st_nexradBadUntil: 'junk' }).nexradBenched(), false);
});

test('clearing the bench clears the stored copy too', () => {
  const store = {};
  const c = load(store);
  c._markNexradBad();
  c.clearRadarSourceBench();
  assert.equal(c.nexradBenched(), false);
  assert.equal(load(store).nexradBenched(), false);
});
