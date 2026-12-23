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

test('zones: 1 mi to 15, 2 to 30, 3 to 150, 6 to 300, 9 to 450', () => {
  assert.deepEqual([0, 15, 16, 30, 31, 150, 151, 300, 301, 450, 451].map(H.hfZoneOf), [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, -1]);
  assert.equal(H.hfZoneText(200), '0–15 mi: 1-mile hexagons · 15–30 mi: 2-mile hexagons · 30–150 mi: 3-mile hexagons · 150–200 mi: 6-mile hexagons');
});
test('a hexagon keeps the strongest echo and skips the main scan area', () => {
  const m = new Map(), p = at(220, 250);
  for (const d of [22, 51, 37]) H.hfBin(m, p[0], p[1], d, LAT, LON, 150, 450);
  const q = at(100, 250); H.hfBin(m, q[0], q[1], 60, LAT, LON, 150, 450);
  assert.equal(m.size, 1); const c = [...m.values()][0];
  assert.equal(c.dbz, 51); near(c.dist, 220, 4); near(c.bear, 250, 1.5);
});
test('hexagons are the right size, and every point lands in the hex drawn over it', () => {
  for (const [z, d] of [[0, 9], [1, 24], [2, 120], [3, 240], [4, 400]]) for (const b of [0, 77, 200, 311]) {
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
  const p = at(130, 40), a = R._pxToHex(...R._llToXY(p[0], p[1], LAT, LON)), xy = H.hfToXY(2, p[0], p[1], LAT, LON), b = H.hfHexAt(xy[0], xy[1], 3);
  assert.deepEqual(b, a);
  const va = R.hexPoly(LAT, LON, ...a), vb = H.hfHexVerts(2, ...b, LAT, LON);
  for (let k = 0; k < 6; k++) { near(va[k][0], vb[k][0], 1e-9); near(va[k][1], vb[k][1], 1e-9) }
});
test('steering is the mean 850/700/500 wind, turned to where storms go', () => {
  const m = H.hfMv(H.hfSteer([{ spd: 30, dir: 225 }, { spd: 40, dir: 225 }, { spd: 50, dir: 225 }]));
  assert.deepEqual(m, { direction: 45, speed: 40 });
  assert.equal(H.hfSteer([{ spd: 30, dir: 225 }, { spd: null, dir: 1 }]), null);
});
test('winds come from the pressure grid: right place, right hour, gaps stay unknown', () => {
  const N = 19, times = [T0 - 3600000, T0], g = { N, lat: LAT, lon: LON, stepLat: 1.1, stepLon: 1.34, times };
  for (const p of ['850hPa', '700hPa', '500hPa']) {
    // 40 mph from the west in the northern half, from the south in the southern half
    g['wind_speed_' + p] = times.map((_, k) => new Float32Array(N * N).fill(k ? 40 : 20));
    g['wind_direction_' + p] = times.map(() => Float32Array.from({ length: N * N }, (_, n) => n < N * 9 ? 270 : 180));
  }
  g.wind_speed_700hPa[1][0] = g.wind_speed_500hPa[1][0] = NaN;
  const f = H.hfFieldFromGrid(g), n = H.hfWindAt(f, LAT + 5, LON, T0), s = H.hfWindAt(f, LAT - 5, LON, T0);
  assert.equal(f.length, 361); assert.equal(f[0].uv[1], null);
  near(f[0].lat, LAT + 9.9, 1e-6); near(f[0].lon, LON - 12.06, 1e-6);
  near(n[0], 40, 1); near(s[1], 40, 1); near(H.hfWindAt(f, LAT + 5, LON, T0 - 1800000)[0], 30, 1);
  assert.equal(H.hfWindAt(f, LAT + 14, LON, T0), null, 'far from any sample is unknown');
  assert.equal(H.hfFieldFromGrid({ N, times }), null, 'an old grid without the winds');
});
test('within 75 mi the measured motion is untouched; by 150 mi it is the local wind', () => {
  const f = field(() => [40, 0]), home = [0, 30], q = d => H.hfMotion(f, home, ...at(d, 270), d, T0).map(Math.round);
  assert.deepEqual(q(75), [0, 30]); assert.deepEqual(q(160), [40, 0]); assert.deepEqual(q(112.5), [20, 15]);
});
test('unseen areas and failed tiles are shaded, never left looking clear', () => {
  const sites = [[LAT, LON], [LAT, LON + 2], [LAT, LON - 2], [LAT + 1.5, LON], [LAT - 1.5, LON]];
  const u = H.hfUnknown(LAT, LON, 150, 450, new Map(), [], sites);
  assert.ok(u.some(c => c.z === 4)); 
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
test('no arrival claim comes from the far zones, and near ETAs keep the app motion', () => {
  const src = readFileSync(new URL('../js/hexfar.js', import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
  assert.ok(!/reach you|hfArrival|hfTrace/.test(src));
  assert.match(readFileSync(new URL('../js/radar.js', import.meta.url), 'utf8'), /const mv=mvHome;/);
});
const disc = (R, step, dbz = 40) => { const o = []; for (let x = -R; x <= R; x += step) for (let y = -R; y <= R; y += step) if (Math.hypot(x, y) <= R) o.push({ lat: LAT + y / 69.172, lng: LON + x / (69.172 * Math.cos(LAT * Math.PI / 180)), dbz }); return o };
test('full detail leaves no holes in the 1- and 2-mile hexagons, on either radar', () => {
  // 0.65 mi = RainViewer pixel; 0.33 mi = NEXRAD pixel
  for (const px of [0.65, 0.33]) {
    const c = [...H.hfNearBin(disc(60, 1.3), disc(30, px), LAT, LON, 60).values()];
    for (const [z, from, to, flat] of [[0, 0, 14, 1], [1, 16.5, 28.5, 2]]) {
      let want = 0; for (let q = -40; q <= 40; q++) for (let r = -60; r <= 60; r++) { const m = H.hfHexCenter(q, r, flat), d = Math.hypot(...m); if (d >= from && d <= to) want++ }
      assert.equal(c.filter(k => k.z === z && k.dist >= from && k.dist <= to).length, want, px + ' zone ' + z);
    }
  }
});
test('each echo is counted once: near ones from the detail read, the rest from the scan', () => {
  const c = [...H.hfNearBin(disc(60, 1.3, 30), disc(30, 0.65, 50), LAT, LON, 60).values()];
  assert.ok(c.filter(k => k.z < 2).every(k => k.maxDbz === 50)); assert.ok(c.filter(k => k.z === 2).every(k => k.maxDbz === 30));
});
test('without the detail read, everything near stays 3-mile hexagons', () => {
  const c = [...H.hfNearBin(disc(60, 1.3), null, LAT, LON, 60).values()];
  assert.ok(c.every(k => k.z === 2)); assert.ok(c.some(k => k.dist === 0));
});
