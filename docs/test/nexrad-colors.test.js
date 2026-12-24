// v8.52: every NEXRAD shade reads as its real strength (yellow-green used to read 0).
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const sh = createRequire(import.meta.url)('../../docs/js/radar-shared.js');
const v = (r, g, b) => sh.nexradToDbz(r, g, b, 255);

test('first shade of each 5-dBZ step, as measured against the 5-dBZ map', () => {
  for (const [c, d] of [[[67, 214, 126], 20], [[14, 179, 20], 25], [[11, 132, 14], 30], [[50, 115, 8], 35], [[255, 226, 0], 40], [[255, 172, 0], 45], [[248, 0, 0], 50], [[170, 0, 0], 55]])
    assert.equal(v(...c), d, c.join());
});
test('yellow-green is real rain, 35 to 39 dBZ, not zero', () => {
  for (const c of [[70, 125, 8], [111, 146, 7], [152, 168, 6], [193, 189, 5], [234, 210, 4]]) { const d = v(...c); assert.ok(d >= 35 && d < 40, c + ' = ' + d); }
});
test('no shade in the table reads as dry, and strength only falls down each list', () => {
  for (const [, list] of sh.NEXRAD_RAMP) {
    let last = 99;
    for (const c of list.split(' ')) { const d = v(...c.split(',').map(Number)); assert.ok(d >= 5 && d <= last, c + ' = ' + d); last = d; }
  }
});
test('hail cores (white, pink) are 60+; clear and faint grey stay 0', () => {
  assert.ok(v(255, 245, 255) >= 60); assert.ok(v(255, 190, 255) >= 62);
  assert.equal(sh.nexradToDbz(255, 226, 0, 0), 0); assert.equal(v(170, 176, 180), 0);
});
