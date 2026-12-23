import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const H = createRequire(import.meta.url)('../js/hexfar.js');
const LAT = 34.6, LON = -83.5, T0 = Date.UTC(2026, 11, 23, 18);
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, `${m || ''} ${a} vs ${b}`);
const at = (d, b) => H.hfDest(LAT, LON, d, b);
const field = fn => { const f = []; for (let j = -7; j <= 7; j++) for (let i = -8; i <= 8; i++) { const lat = LAT + j * 1.086, lon = LON + i * 1.32; f.push({ lat, lon, t0: T0 - 3600000, uv: Array.from({ length: 11 }, (_, k) => fn(lat, lon, k)) }) } return f };
const blob = (d, b, dbz = 45) => { const m = new Map(); for (let x = -25; x <= 25; x += 2) for (let y = -25; y <= 25; y += 2) { const c = at(d, b), p = [c[0] + y / 69, c[1] + x / 57]; H.hfBin(m, p[0], p[1], dbz, LAT, LON, 150, 450) } return m };

test('zones: 3 mi to 150, 6 mi to 300, 9 mi to 450', () => {
  assert.deepEqual([10, 150, 151, 300, 301, 450, 451].map(H.hfZoneOf), [0, 0, 1, 1, 2, 2, -1]);
  assert.equal(H.hfZoneText(450), '0–150 mi: 3-mile hexagons · 150–300 mi: 6-mile hexagons · 300–450 mi: 9-mile hexagons');
  assert.equal(H.hfZoneText(200), '0–150 mi: 3-mile hexagons · 150–200 mi: 6-mile hexagons');
});
test('a hexagon keeps the strongest echo and skips the main scan area', () => {
  const m = new Map(), p = at(220, 250);
  for (const d of [22, 51, 37]) H.hfBin(m, p[0], p[1], d, LAT, LON, 150, 450);
  const q = at(100, 250); H.hfBin(m, q[0], q[1], 60, LAT, LON, 150, 450);
  assert.equal(m.size, 1); const c = [...m.values()][0];
  assert.equal(c.dbz, 51); near(c.dist, 220, 4); near(c.bear, 250, 1.5);
});
test('hexagons are the right size, and every point lands in the hex drawn over it', () => {
  for (const [z, d] of [[0, 120], [1, 240], [2, 400]]) for (const b of [0, 77, 200, 311]) {
    const p = at(d, b), xy = H.hfToXY(z, p[0], p[1], LAT, LON), h = H.hfHexAt(xy[0], xy[1], H.HF_ZONES[z].flat);
    const v = H.hfHexVerts(z, h[0], h[1], LAT, LON), c = [(v[0][0] + v[3][0]) / 2, (v[0][1] + v[3][1]) / 2];
    assert.ok(H.hfDistBear(p[0], p[1], c[0], c[1])[0] <= H.HF_ZONES[z].flat / Math.sqrt(3) * 1.04);
    near(H.hfDistBear(v[0][0], v[0][1], v[3][0], v[3][1])[0], 2 * H.HF_ZONES[z].flat / Math.sqrt(3), 0.3);
  }
});
test('the 3-mile zone lines up with the hexes the main scan draws', () => {
  const src = readFileSync(new URL('../js/radar.js', import.meta.url), 'utf8');
  const i = src.indexOf('const HEX_SIZE_MI'), j = src.indexOf('function hexGridBin');
  const R = new Function(src.slice(i, j) + ';return{_llToXY,_pxToHex,hexPoly}')();
  const p = at(130, 40), a = R._pxToHex(...R._llToXY(p[0], p[1], LAT, LON)), xy = H.hfToXY(0, p[0], p[1], LAT, LON), b = H.hfHexAt(xy[0], xy[1], 3);
  assert.deepEqual(b, a);
  const va = R.hexPoly(LAT, LON, ...a), vb = H.hfHexVerts(0, ...b, LAT, LON);
  for (let k = 0; k < 6; k++) { near(va[k][0], vb[k][0], 1e-9); near(va[k][1], vb[k][1], 1e-9) }
});
test('steering is the mean 850/700/500 wind, turned to where storms go', () => {
  const m = H.hfMv(H.hfSteer([{ spd: 30, dir: 225 }, { spd: 40, dir: 225 }, { spd: 50, dir: 225 }]));
  assert.deepEqual(m, { direction: 45, speed: 40 });
  assert.equal(H.hfSteer([{ spd: 30, dir: 225 }, { spd: null, dir: 1 }]), null);
});
test('wind points: about 75 mi apart, only near rain past 160 mi', () => {
  const dry = H.hfWindPoints(LAT, LON, 450, []), wet = H.hfWindPoints(LAT, LON, 450, blob(350, 250).values());
  assert.ok(dry.length >= 11 && dry.length <= 20, String(dry.length));
  assert.ok(wet.length > dry.length && wet.length < dry.length + 14, String(wet.length));
  assert.ok(H.hfWindUrl(wet).length < 2500);
});
test('winds parse per point and read between points and hours', () => {
  const pts = [[LAT, LON]], h = { time: ['2026-12-23T17:00', '2026-12-23T18:00'] };
  for (const p of ['850hPa', '700hPa', '500hPa']) { h['wind_speed_' + p] = [20, 40]; h['wind_direction_' + p] = [270, 270] }
  const f = H.hfParseWinds({ hourly: h }, pts);
  near(H.hfWindAt(f, LAT, LON, T0 - 1800000)[0], 30, 0.01);
  assert.equal(H.hfWindAt(f, LAT + 5, LON, T0), null, 'far from any sample is unknown');
  assert.throws(() => H.hfParseWinds([{}, {}], pts));
});
test('within 75 mi the measured motion is untouched; by 150 mi it is the local wind', () => {
  const f = field(() => [40, 0]), home = [0, 30], q = d => H.hfMotion(f, home, ...at(d, 270), d, T0).map(Math.round);
  assert.deepEqual(q(75), [0, 30]); assert.deepEqual(q(160), [40, 0]); assert.deepEqual(q(112.5), [20, 15]);
});
test('rain 240 mi west in a 40 mph west wind: about 6 hours, as a range', () => {
  const f = field(() => [40, 0]), a = H.hfArrival(blob(240, 270).values(), f, [40, 0], LAT, LON, T0, 25);
  assert.ok(a && a.lo < 6 && a.hi > 6 && a.hi - a.lo >= 1 && a.hi - a.lo < 4, JSON.stringify(a));
  near(a.bear, 270, 5);
});
test('changing winds matter: a straight line misses, the bent path arrives', () => {
  // storms leave the southwest heading north-northeast, then turn east
  const bend = field(lat => lat < LAT - 0.6 ? [16, 40] : [40, 0]);
  const start = blob(230, 233).values(), cells = [...start];
  assert.ok(H.hfArrival(cells, bend, null, LAT, LON, T0, 25), 'bent path reaches you');
  assert.equal(H.hfArrival(cells, field(() => [16, 40]), null, LAT, LON, T0, 25), null, 'straight line passes by');
});
test('rain moving away, or a few lone hexes, gives no line', () => {
  const f = field(() => [40, 0]);
  assert.equal(H.hfArrival(blob(240, 90).values(), f, [40, 0], LAT, LON, T0, 25), null);
  assert.equal(H.hfArrival([...blob(240, 270).values()].slice(0, 3), f, [40, 0], LAT, LON, T0, 25), null);
});
test('unseen areas and failed tiles are shaded, never left looking clear', () => {
  const sites = [[LAT, LON], [LAT, LON + 2], [LAT, LON - 2], [LAT + 1.5, LON], [LAT - 1.5, LON]];
  const u = H.hfUnknown(LAT, LON, 150, 450, new Map(), [], sites);
  assert.ok(u.some(c => c.z === 2)); 
  assert.equal(H.hfUnknown(LAT, LON, 150, 450, new Map(), [], null).length, 0);
  const t = H.hfTiles(LAT, LON, 150, 450, 7).find(t => t.w > LON + 4);
  assert.ok(H.hfUnknown(LAT, LON, 150, 450, new Map(), [t], null).length > 20);
});
test('tiles cover the ring, skip the inside, and stay within a phone-friendly count', () => {
  const t = H.hfTiles(LAT, LON, 150, 450, 7); assert.ok(t.length <= 48, String(t.length));
  for (let b = 0; b < 360; b += 15) for (const d of [155, 300, 448]) { const p = at(d, b); assert.ok(t.some(k => p[0] <= k.no && p[0] >= k.so && p[1] >= k.w && p[1] <= k.e), d + '@' + b) }
});
test('the far scan never writes the storm-cell state', () => {
  const src = readFileSync(new URL('../js/hexfar.js', import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
  assert.ok(!/S\.(storms|_rawScanPts|stormMovement|scanRadius)\s*=[^=]/.test(src));
  assert.ok(!/runRadarScan|commitScanResults/.test(src));
});
