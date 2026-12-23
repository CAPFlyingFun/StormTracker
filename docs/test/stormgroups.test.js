import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { sgGroup, sgOutline } = createRequire(import.meta.url)('../js/stormgroups.js');
const LAT = 30.4, LON = -87.2, kx = 69.172 * Math.cos(LAT * Math.PI / 180);
const ll = (x, y, dbz) => ({ lat: LAT + y / 69.172, lng: LON + x / kx, dbz });
// a round storm, strongest in the middle; step = radar pixel spacing in miles
const storm = (cx, cy, r, peak, edge = 40, step = 1.3) => { const o = []; for (let x = cx - r; x <= cx + r; x += step) for (let y = cy - r; y <= cy + r; y += step) { const d = Math.hypot(x - cx, y - cy); if (d <= r) o.push(ll(x, y, Math.round(peak - (peak - edge) * d / r))) } return o };

test('one storm is one storm, wherever it sits, on either radar\'s spacing', () => {
  for (const step of [1.38, 0.65]) for (const [x, y] of [[20.3, 11.1], [-90, 60.7], [0, 0], [133.3, -87.9]]) {
    const g = sgGroup(storm(x, y, 8, 55, 40, step), LAT, LON); assert.equal(g.length, 1, `${step} ${x}`);
    assert.ok(g[0].peak >= 53); assert.ok(Math.hypot((g[0].lng - LON) * kx - x, (g[0].lat - LAT) * 69.172 - y) < 2);
    assert.ok(g[0].len >= 14 && g[0].len <= 20 && g[0].wid >= 14, g[0].len + 'x' + g[0].wid);
  }
});
test('two cores with a real gap between them stay two; a ripple inside one storm does not split it', () => {
  const two = [...storm(0, 0, 8, 55), ...storm(15, 0, 8, 55)]; assert.equal(sgGroup(two, LAT, LON).length, 2);
  const line = []; for (let x = -30; x <= 30; x += 1.3) for (let y = -3; y <= 3; y += 1.3) line.push(ll(x, y, 50 + (Math.round(x) % 2 ? 3 : 0))); 
  const g = sgGroup(line, LAT, LON); assert.equal(g.length, 1); assert.ok(g[0].len > 55 && g[0].wid < 12);
});
test('lighter rain never makes a storm or joins two together', () => {
  assert.equal(sgGroup(storm(10, 10, 30, 39, 25), LAT, LON).length, 0);
  const rain = []; for (let x = -60; x <= 60; x += 1.3) for (let y = -20; y <= 20; y += 1.3) rain.push(ll(x, y, 35));
  const g = sgGroup([...rain, ...storm(-40, 0, 6, 50), ...storm(40, 0, 6, 50)], LAT, LON); assert.equal(g.length, 2);
  assert.equal(g.at(LAT, LON, 35), -1); assert.ok(g.at(g[0].lat, g[0].lng, g[0].peak) === 0);
});
test('a lone speck counts only when it is strong', () => {
  assert.equal(sgGroup([ll(10.5, 10.5, 45)], LAT, LON).length, 0); assert.equal(sgGroup([ll(10.5, 10.5, 55)], LAT, LON).length, 1);
});
test('every strong spot belongs to exactly one storm, and the order of the points does not matter', () => {
  const p = [...storm(0, 0, 9, 55), ...storm(16, 3, 9, 50), ...storm(-60, 40, 12, 60)], a = sgGroup(p, LAT, LON), b = sgGroup(p.slice().reverse(), LAT, LON);
  assert.deepEqual(a.map(g => [g.peak, g.cells.length]), b.map(g => [g.peak, g.cells.length]));
  for (const q of p) assert.ok(a.at(q.lat, q.lng, q.dbz) >= 0);
  const all = a.flatMap(g => g.cells.map(String)); assert.equal(new Set(all).size, all.length);
});
test('the outline goes round the outside only', () => {
  assert.equal(sgOutline({ cells: [[0, 0]] }, (x, y) => [y, x]).length, 4); assert.equal(sgOutline({ cells: [[0, 0], [1, 0], [0, 1], [1, 1]] }, (x, y) => [y, x]).length, 8);
});
test('storms borrow the existing arrival times and never write any', () => {
  const src = readFileSync(new URL('../js/stormgroups.js', import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
  assert.ok(!/S\.(storms|_topStorms|_inboundShown|_stormTiers|_stormETAs|_rawScanPts|stormMovement)\s*=[^=]/.test(src));
  assert.match(src, /stormArrivalMs\(m\)/); assert.ok(!/speed\s*\*\s*60|\/\s*closing/.test(src));
});
