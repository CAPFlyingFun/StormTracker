// v8.40: a full WarPulse answer (500 strikes) is split into four boxes and merged.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../js/storms.js', import.meta.url), 'utf8');
const a = src.indexOf('const LTG_LIMIT'), b = src.indexOf('async function _ltgFetchBoxSplit');
const S = { lat: 34.6, lon: -83.5, scanRadius: 200 };
const m = new Function('S', src.slice(a, b) + '; return { _ltgHomeBox, _ltgBboxQS, _ltgQuarters, _ltgMergeFlashes, LTG_LIMIT };')(S);

test('the home box is the scan radius around the user', () => {
  const h = m._ltgHomeBox();
  assert.ok(Math.abs(h.n - h.s - 2 * 200 / 69) < 1e-9);
  assert.ok(h.w < S.lon && h.e > S.lon);
  assert.match(m._ltgBboxQS(), /since_minutes=15&limit=500&min_lat=31\.701&max_lat=37\.499/);
});

test('quarters tile the box exactly', () => {
  const box = { s: 30, n: 32, w: -88, e: -86 };
  const q = m._ltgQuarters(box);
  assert.equal(q.length, 4);
  const area = q.reduce((t, x) => t + (x.n - x.s) * (x.e - x.w), 0);
  assert.equal(area, 4);
  assert.deepEqual(q[0], { s: 30, n: 31, w: -88, e: -87 });
  assert.deepEqual(q[3], { s: 31, n: 32, w: -87, e: -86 });
});

test('merging drops strikes repeated on the seams or in the first answer', () => {
  const f = (lat, lon, t) => ({ lat, lon, flash_timestamp_utc: t });
  const out = m._ltgMergeFlashes([[f(31, -87, 'a'), f(30.5, -87.5, 'b')], [f(31, -87, 'a'), f(31.5, -86.5, 'c')], undefined, [f(30.5, -87.5, 'b')]]);
  assert.equal(out.length, 3);
  const same = m._ltgMergeFlashes([[f(31, -87, 'a')], [f(31, -87, 'z')]]);
  assert.equal(same.length, 2, 'same place, different time = two strikes');
});

test('the full-answer threshold is the API cap', () => {
  assert.equal(m.LTG_LIMIT, 500);
  assert.match(src, /j\.flashes\.length>=LTG_LIMIT\)j=await _ltgFetchBoxSplit\(base,opts,_ltgHomeBox\(\),j\)/);
});
