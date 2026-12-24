// v8.59: radar pairs that badly disagree are settled by the rain's own motion.
// Every case is a real saved run from Dec 23-24 2026.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const c = vm.createContext({ Math, Date, Number, Map, Promise, setTimeout, console: { log() {} } });
vm.runInContext(fs.readFileSync(new URL('../js/linemotion.js', import.meta.url), 'utf8').replace(/\(function _lmRestore\(\)\{[\s\S]*?\}\)\(\);/, ''), c);
const P = s => s.split(' ').map(x => { const [direction, speed] = x.split('/').map(Number); return { direction, speed, speedRaw: speed, r: 0.8 }; });
const E = (direction, speed, confidence) => ({ direction, speed, confidence });
const line = (pairs, echo) => { const m = c._lmMedianVector(c._lmSettlePairs(P(pairs), echo)); return m; };

test('home, 21:20Z: 11 mph becomes the speed of the rain leaving', () => {
  assert.equal(c._lmMedianVector(P('87/10 141/17 180/75 41/82 43/93')).speed < 15, true, 'the old answer');
  const m = line('87/10 141/17 180/75 41/82 43/93', E(41, 72, 0.65));
  assert.ok(m.speed >= 80 && m.speed <= 93 && Math.abs(m.direction - 42) <= 3, JSON.stringify(m));
});
test('lodge, 23:18Z: 28 mph becomes 67', () => {
  assert.equal(line('32/67 63/28 75/11', E(35, 59, 0.44)).speed, 67);
});
test('pairs that agree are untouched, even when the area drifts slower than the rain', () => {
  const drift = P('56/12 59/21 71/19 74/20 82/14 82/16');
  assert.equal(c._lmSettlePairs(drift, E(42, 56, 0.76)), drift);
  const fast = P('38/99 38/100 35/96');
  assert.equal(c._lmSettlePairs(fast, E(39, 77, 0.59)), fast);
});
test('no pair near the rain: the rain motion itself is used', () => {
  const m = line('87/10 180/75 300/20', E(41, 72, 0.65));
  assert.deepEqual([m.direction, m.speed], [41, 72]);
});
test('a missing or weak rain reading changes nothing', () => {
  const p = P('87/10 141/17 180/75 41/82 43/93');
  assert.equal(c._lmSettlePairs(p, null), p);
  assert.equal(c._lmSettlePairs(p, E(41, 72, 0.3)), p);
});
