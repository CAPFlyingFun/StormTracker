// Dec 23: failed radar downloads read as clear skies during a day of storms.
import test from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import '../net-setup.js';
import { scanLocation, dbzAtPoint, nexradToDbz } from '../detect.js';
const { PNG } = createRequire(import.meta.url)('pngjs');
const png = paint => { const p = new PNG({ width: 256, height: 256 }); if (paint) for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) if ((x + y) % 8 < 4) p.data.set(paint, (y * 256 + x) * 4); return PNG.sync.write(p); };
const RAIN = [255, 255, 0, 255], wet = png(RAIN), dry = png(null);
async function run(iem, rv, fn) {
  const f = globalThis.fetch, w = console.warn, calls = { iem: 0, rv: 0, urls: [] }; console.warn = () => {};
  const give = (h, n, u) => { const r = h(n, u); if (r === 'fail') throw new TypeError('fetch failed'); return new Response(r); };
  globalThis.fetch = async u => {
    u = String(u); calls.urls.push(u);
    if (u.includes('weather-maps.json')) return new Response(JSON.stringify({ radar: { past: [{ path: '/v2/radar/1' }] } }));
    if (u.includes('iem.weather.im')) return give(iem, ++calls.iem, u);
    if (u.includes('tilecache')) return give(rv, ++calls.rv, u);
    return new Response('{}', { status: 500 });
  };
  try { return { out: await fn().catch(e => e), calls }; } finally { globalThis.fetch = f; console.warn = w; }
}
const scan = () => scanLocation(30.42, -87.21, 80), fail = () => 'fail';

test('connections get more than 250 ms', () => { assert.equal(net.getDefaultAutoSelectFamilyAttemptTimeout(), 4000); });
test('the test colour is rain', () => { assert.ok(nexradToDbz(...RAIN) >= 30); });
test('NEXRAD working: used alone', async () => {
  const { out, calls } = await run(() => wet, fail, scan);
  assert.equal(out.source, 'NEXRAD'); assert.ok(out.rawCount > 0); assert.equal(calls.rv, 0);
});
test('a clear sky is still a clear sky', async () => {
  const { out, calls } = await run(() => dry, fail, scan);
  assert.equal(out.source, 'NEXRAD'); assert.equal(out.cells.length, 0); assert.equal(calls.rv, 0);
});
test('NEXRAD down: RainViewer is used, at a zoom it serves', async () => {
  const { out, calls } = await run(fail, () => dry, scan);
  assert.equal(out.source, 'RainViewer'); assert.ok(calls.rv > 0);
  assert.ok(calls.urls.filter(u => u.includes('tilecache')).every(u => /\/256\/7\//.test(u)));
});
test('one failed try per tile is retried without switching', async () => {
  const tried = new Set();
  const { out, calls } = await run((n, u) => (tried.has(u) ? wet : (tried.add(u), 'fail')), () => dry, () => dbzAtPoint(30.42, -87.21));
  assert.ok(out >= 30); assert.equal(calls.rv, 0);
});
test('a picture with holes: RainViewer if complete, otherwise keep what we have', async () => {
  const holes = () => { const seen = new Set(); return u => { const first = seen.size < 1 || seen.has(u); if (first) seen.add(u); return first; }; };
  const ok = holes();
  const a = await run((n, u) => (ok(u) ? wet : 'fail'), () => dry, scan);
  assert.equal(a.out.source, 'RainViewer');
  const ok2 = holes();
  const b = await run((n, u) => (ok2(u) ? wet : 'fail'), fail, scan);
  assert.equal(b.out.source, 'NEXRAD'); assert.ok(b.out.rawCount > 0);
});
test('both down: an error, never "no rain"', async () => {
  assert.ok((await run(fail, fail, scan)).out instanceof Error);
  assert.ok((await run(fail, fail, () => dbzAtPoint(30.42, -87.21))).out instanceof Error);
});
test('scan.js sets the timeout before anything else can connect', () => {
  const src = readFileSync(new URL('../scan.js', import.meta.url), 'utf8');
  assert.ok(src.indexOf("import './net-setup.js'") < src.indexOf("import webpush"));
});
