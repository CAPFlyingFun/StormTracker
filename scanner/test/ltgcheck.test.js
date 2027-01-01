// v8.82: a strong radar cell only counts as lightning when real strikes are at it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { litCells, cellKey } from '../ltgcheck.js';
const A = { lat: 30.5, lng: -88, dbz: 50 }, B = { lat: 31.2, lng: -87, dbz: 47 }, weak = { lat: 30.5, lng: -88, dbz: 40 };
const at = (c, mi = 0) => ({ lat: c.lat + mi / 69, lon: c.lng });
const feed = (strikes, full) => async () => ({ strikes, full }), none = async () => null, bad = async () => { throw new Error('down'); };
const run = (satellite, ground, cells = [A, B, weak]) => litCells(cells, { satellite, ground }).then(s => s && [...s]);
test('feed up and empty: no cell is lightning', async () => { assert.deepEqual(await run(none, feed([])), []); assert.deepEqual(await run(feed([]), feed([])), []); });
test('a strike within 15 mi confirms that cell only', async () => {
  assert.deepEqual(await run(none, feed([at(A, 14)])), [cellKey(A)]); assert.deepEqual(await run(none, feed([at(A, 16)])), []);
  assert.deepEqual(await run(feed([at(B)]), feed([at(A)])), [cellKey(B), cellKey(A)]);
});
test('ground network down: the estimate stands, whatever the satellite misses', async () => { assert.equal(await run(none, none), null); assert.equal(await run(feed([]), bad), null); assert.equal(await run(feed([at(A)]), bad), null); });
test('the satellite alone can confirm, and then the ground network is not asked', async () => {
  let asked = 0; assert.deepEqual(await run(feed([at(A), at(B)]), async () => { asked++; return { strikes: [] }; }), [cellKey(A), cellKey(B)]); assert.equal(asked, 0);
});
test('a reply cut off at its size limit rules nothing out', async () => { assert.deepEqual(await run(none, feed([], true)), [cellKey(A), cellKey(B)]); });
