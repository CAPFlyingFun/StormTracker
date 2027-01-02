// v8.83: the smooth NEXRAD picture softens edges without moving, hiding or inventing rain.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const rd = f => readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const ctx = vm.createContext({ console, performance, setTimeout });
vm.runInContext(rd('radar-shared.js') + '\n' + rd('radarsmooth.js') + '\n;globalThis.X={rsLut,rsDecode,rsBlend,rsRender,nexradToDbz,RS_PAD,NEXRAD_RAMP}', ctx);
const X = ctx.X, P = X.RS_PAD;
const field = (n, f) => { const w = n + 2 * P, a = new Uint8Array(w * w); for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) a[y * w + x] = f(x - P, y - P); return a; };
const dbzAt = (px, size, x, y) => { const p = (y * size + x) * 4; return px[p + 3] < 30 ? 0 : X.nexradToDbz(px[p], px[p + 1], px[p + 2], 255); };
const alpha = (px, size, x, y) => px[(y * size + x) * 4 + 3];

test('every shade in the NEXRAD table comes back out as the same strength', () => {
  const lut = X.rsLut();
  for (const [top, list] of X.NEXRAD_RAMP) list.split(' ').forEach((c, i) => {
    const d = top - i * 0.5; if (d < 5) return;
    assert.equal([0, 1, 2].map(k => lut[Math.round(d * 4) * 3 + k]).join(), c, String(d));
  });
});
test('only real NEXRAD shades are ever drawn', () => {
  const lut = X.rsLut(), real = new Set(X.NEXRAD_RAMP.flatMap(r => r[1].split(' ')));
  for (let i = 20; i <= 59 * 4; i++) assert.ok(real.has([0, 1, 2].map(k => lut[i * 3 + k]).join()), 'at ' + i / 4);
});
test('steady rain is unchanged', () => {
  const px = X.rsRender(field(64, () => 27), 64, 64);
  for (const [x, y] of [[0, 0], [31, 31], [63, 63]]) { assert.ok(Math.abs(dbzAt(px, 64, x, y) - 27) <= 1); assert.equal(alpha(px, 64, x, y), 255); }
});
test('dry stays dry, and an edge spreads less than 2 radar pixels', () => {
  assert.equal(X.rsRender(field(64, () => 0), 64, 64), null);
  const px = X.rsRender(field(64, x => x < 32 ? 30 : 0), 64, 64);
  assert.equal(alpha(px, 64, 31, 30), 255); assert.equal(alpha(px, 64, 34, 30), 0);
});
test('the edge of rain keeps its strength: no ring of false light rain', () => {
  const px = X.rsRender(field(64, x => x < 32 ? 30 : 0), 64, 256);
  for (let x = 100; x < 256; x++) if (alpha(px, 256, x, 128) > 30) assert.ok(dbzAt(px, 256, x, 128) >= 28, 'at ' + x);
});
test('a small heavy core keeps its full strength', () => {
  const px = X.rsRender(field(32, (x, y) => x === 16 && y === 16 ? 55 : 25), 32, 256);
  let max = 0; for (let y = 120; y < 145; y++) for (let x = 120; x < 145; x++) max = Math.max(max, dbzAt(px, 256, x, y));
  assert.ok(max >= 53 && max <= 56, 'peak ' + max);
});
test('40 dBZ is where full strength starts: a single yellow spot in green rain stays yellow', () => {
  const px = X.rsRender(field(32, (x, y) => x === 16 && y === 16 ? 40 : 30), 32, 256);
  let max = 0; for (let y = 120; y < 145; y++) for (let x = 120; x < 145; x++) max = Math.max(max, dbzAt(px, 256, x, y));
  assert.ok(max >= 39.5 && max <= 41, 'peak ' + max);
});
test('a lone heavy pixel with nothing round it is still drawn; a lone light one is faint, not gone', () => {
  const one = v => X.rsRender(field(32, (x, y) => x === 16 && y === 16 ? v : 0), 32, 32);
  assert.ok(alpha(one(50), 32, 16, 16) >= 250); const l = alpha(one(20), 32, 16, 16); assert.ok(l > 20 && l < 200, 'light ' + l);
});
test('speckled rain comes out smoother than it went in', () => {
  const f = field(64, (x, y) => 25 + ((x * 7 + y * 13) % 5) * 2), w = 64 + 2 * P, { val } = X.rsBlend(f, w);
  let a = 0, b = 0; for (let y = 8; y < w - 8; y++) for (let x = 8; x < w - 8; x++) { const q = y * w + x; a += Math.abs(f[q] - f[q + 1]); b += Math.abs(val[q] - val[q + 1]); }
  assert.ok(b < a * 0.4, b + ' vs ' + a);
});
test('two tiles side by side meet without a seam', () => {
  const g = (x, y) => Math.max(0, Math.round(30 + 20 * Math.sin(x / 5) * Math.cos(y / 7)) - 15);
  const L = X.rsRender(field(64, g), 64, 128), R = X.rsRender(field(64, (x, y) => g(x + 64, y)), 64, 128), whole = X.rsRender(field(128, g), 128, 256);
  for (let y = 0; y < 128; y += 5) for (const [px, x, X2] of [[L, 127, 127], [R, 0, 128]])
    for (let k = 0; k < 4; k++) assert.ok(Math.abs(px[(y * 128 + x) * 4 + k] - whole[(y * 256 + X2) * 4 + k]) <= 1);
});
test('see-through and grey pixels are not rain', () => {
  assert.equal(X.rsDecode(new Uint8ClampedArray([255, 0, 0, 0, 170, 176, 180, 255])), null);
  assert.equal(X.rsDecode(new Uint8ClampedArray([255, 226, 0, 255, 0, 0, 0, 0]))[0], 40);
});
test('only the picture changes: the scan and the alert server never load the smoother', () => {
  for (const f of ['storms.js', 'hexfar.js', 'motion.js', 'linemotion.js']) assert.ok(!/nexradTileLayer|rsRender|radarSmoothOn/.test(rd(f)), f);
});
