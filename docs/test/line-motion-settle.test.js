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

test('v8.60: patchy leftover rain uses the rain itself; a wide slow area keeps its reading', () => {
  const B = (direction, speed, confidence, blocks) => ({ direction, speed, confidence, blocks });
  const L = (direction, speed) => ({ direction, speed });
  // leftovers: lodge 00:01Z, home 23:19Z, home 21:20Z
  for (const [l, e] of [[L(197, 9), B(44, 70, 0.49, 46)], [L(179, 18), B(39, 75, 0.66, 26)], [L(87, 11), B(41, 72, 0.65, 50)]])
    assert.equal(c._lmLeftoverRain(l, e), e, JSON.stringify(l));
  // the Dec 23-24 lodge shield really drifted slowly
  for (const [l, e] of [[L(71, 18), B(42, 56, 0.76, 188)], [L(63, 13), B(45, 64, 0.73, 222)], [L(52, 13), B(43, 66, 0.76, 227)]])
    assert.equal(c._lmLeftoverRain(l, e), null, JSON.stringify(l));
  assert.equal(c._lmLeftoverRain(L(38, 67), B(35, 59, 0.44, 65)), null, 'close to the rain already');
  assert.equal(c._lmLeftoverRain(L(197, 9), B(44, 70, 0.3, 46)), null, 'weak rain reading');
  assert.equal(c._lmLeftoverRain(L(197, 9), null), null);
});
test('v8.60: the LINE corner says when it shows the rain itself', () => {
  const s = fs.readFileSync(new URL('../js/storms.js', import.meta.url), 'utf8');
  assert.match(s, /cv\.fromRain\?'Radar · rain itself':'Radar'/);
  assert.equal((s.match(/fromRain:!!m\.fromRain/g) || []).length, 2, 'passed through with and without an NWS blend');
});

test('v8.65: two pairs are compared with each other, not with their average', () => {
  // lodge, Dec 25 02:01Z: 10 and 100 mph averaged to 47; the rain ran 70
  const m = line('158/10 32/100', E(34, 70, 0.54)); assert.deepEqual([m.direction, m.speed], [34, 70]);
  assert.equal(line('158/10 34/75', E(34, 70, 0.54)).speed, 75, 'the pair that matches the rain is kept');
  const ok = P('31/71 18/52'); assert.equal(c._lmSettlePairs(ok, E(39, 77, 0.67)), ok, 'two that roughly agree');
  const slow = P('181/10 218/8'); assert.equal(c._lmSettlePairs(slow, E(44, 70, 0.8)), slow, 'two slow ones are a slow area');
});
