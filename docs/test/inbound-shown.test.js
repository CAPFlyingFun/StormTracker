// v8.02: the strongest inbound cells are never dropped from the summary set.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync(new URL('../js/storms.js', import.meta.url), 'utf8');
const a = src.indexOf('const INBOUND_SHOWN_CAP'), b = src.indexOf('function buildStormForecastLines(', a);
const c = vm.createContext({ Map, Set, Array });
vm.runInContext(src.slice(a, b), c);

test('232 direct cells: the 52 dBZ ones far down the closest-path order still count', () => {
  const cells = Array.from({ length: 232 }, (_, i) => ({ id: i, dbz: i >= 200 ? 52 : 30 + (i % 9) }));
  const shown = c.pickInboundShown(cells);
  assert.equal(shown.length, 12);
  assert.equal(Math.max(...shown.map(s => s.dbz)), 52);
  assert.equal(shown.filter(s => s.dbz === 52).length, 4);
  const ids = shown.map(s => s.id);
  assert.deepEqual(ids, ids.slice().sort((x, y) => x - y), 'closest-path order kept');
});

test('12 or fewer cells are shown as they are', () => {
  const cells = Array.from({ length: 7 }, (_, i) => ({ id: i, dbz: 30 }));
  assert.equal(c.pickInboundShown(cells).length, 7);
});
