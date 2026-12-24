// LINE motion plausibility (v7.89). Reproduces the Dec 8 report: "LINE 82 mph"
// from radar while no rain was within the 200 mi scan and winds aloft were 44 mph.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../js/linemotion.js', import.meta.url), 'utf8');

function load({ windMph = 44, scanRadius = 200 } = {}) {
  const ctx = vm.createContext({
    console: { log() {} },
    Float32Array, Math, Date, JSON, Number,
    S: { lat: 30.42, lon: -87.22, scanRadius },
    // cloud-layer mean / Corfidi downwind, mph
    corfidiVectors: () => ({ mean: { speed: windMph, direction: 70 }, downwind: { speed: windMph * 0.8, direction: 75 } }),
    steeringNow: () => ({ speed: windMph * 0.7, direction: 60 }),
  });
  vm.runInContext(src, ctx);
  return ctx;
}

// A band of rain (axis `axisDeg`, NE-SW by default) whose centre sits `distMi` from the user (toward
// `brgDeg`), shifted by `moveMph` toward `dirDeg` over `dtMin` minutes.
function band({ distMi, brgDeg = 250, moveMph, dirDeg = 70, dtMin = 45, at = 0, halfLen = 60, halfWidth = 8, axisDeg = 45 }) {
  const lat0 = 30.42, lon0 = -87.22, kx = 69.17 * Math.cos(lat0 * Math.PI / 180), ky = 69.0;
  const b = brgDeg * Math.PI / 180, d = dirDeg * Math.PI / 180, mv = moveMph * dtMin / 60 * at;
  const cx = distMi * Math.sin(b) + mv * Math.sin(d), cy = distMi * Math.cos(b) + mv * Math.cos(d);
  const lat = [], lon = [], dbz = [];
  for (let t = -halfLen; t <= halfLen; t += 2) for (let w = -halfWidth; w <= halfWidth; w += 2) {
    const ax = Math.sin(axisDeg * Math.PI / 180), ay = Math.cos(axisDeg * Math.PI / 180);
    const x = cx + ax * t + ay * w, y = cy + ay * t - ax * w;
    lat.push(lat0 + y / ky); lon.push(lon0 + x / kx); dbz.push(35 + ((t + w) % 3));
  }
  const vt = Date.UTC(2026, 11, 8, 15, 0) + at * dtMin * 60000;
  return { vt, src: 'frames', hiRes: false, refLat: lat0, refLon: lon0,
    lat: Float32Array.from(lat), lon: Float32Array.from(lon), dbz: Float32Array.from(dbz) };
}

test('a real band 60 mi away moving 30 mph is measured', () => {
  const c = load();
  const out = c._lmMeasure(band({ distMi: 60, moveMph: 30, at: 0 }), band({ distMi: 60, moveMph: 30, at: 1 }), 'frames');
  assert.ok(out && out.ok, 'measurement accepted');
  assert.ok(Math.abs(out.speed - 30) <= 4, `speed ${out.speed} ≈ 30 mph`);
  assert.ok(Math.abs(((out.direction - 70 + 540) % 360) - 180) <= 10, `direction ${out.direction} ≈ 70°`);
});

test('a band moving far faster than the winds aloft is rejected as implausible', () => {
  // 70 mph under 30 mph winds: inside the old search box, so v7.88 accepted it
  const c = load({ windMph: 30 });
  const out = c._lmMeasure(band({ distMi: 60, moveMph: 70, at: 0 }), band({ distMi: 60, moveMph: 70, at: 1 }), 'frames');
  assert.ok(out, 'a measurement was attempted');
  assert.equal(out.ok, false, `rejected (speed ${out.speed}, cap ${out.capMph})`);
  assert.equal(vm.runInContext('_LM.result', c), null, 'nothing is shown as the LINE');
});

test('rain only beyond the 200 mi scan radius does not define the LINE', () => {
  const c = load({ windMph: 44, scanRadius: 200 });
  // an 80 mi band lying across your bearing, 205-216 mi out: inside the 220 mi
  // frame mosaic (and big enough for the old rain minimum), outside the scan
  const far = (at) => band({ distMi: 210, brgDeg: 250, axisDeg: 160, moveMph: 4, dirDeg: 250, at, halfLen: 40, halfWidth: 4 });
  const out = c._lmMeasure(far(0), far(1), 'frames');
  assert.equal(out, null);
  assert.equal(vm.runInContext('_LM.result', c), null);
});

test('a genuinely fast band under strong winds is still accepted', () => {
  const c = load({ windMph: 55 });
  const out = c._lmMeasure(band({ distMi: 60, moveMph: 60, at: 0 }), band({ distMi: 60, moveMph: 60, at: 1 }), 'frames');
  assert.ok(out && out.ok, `accepted (speed ${out && out.speed}, cap ${out && out.capMph})`);
  assert.ok(Math.abs(out.speed - 60) <= 6);
});

// ── lineMotionBest(): the Corfidi fallback shown when radar has no measurement ──
const storms = fs.readFileSync(new URL('../js/storms.js', import.meta.url), 'utf8');
function loadBest({ pts, measured = null, downwind = 82, cap = 76, upwind = null, dwDir = 78, warnings = null, lm = undefined }) {
  const a = storms.indexOf('function lineMotionBest(');
  const b = storms.indexOf("if(typeof window!=='undefined')window.lineMotionBest", a);
  assert.ok(a >= 0 && b > a, 'lineMotionBest source found');
  const ctx = vm.createContext({
    Math,
    S: { lat: 30.42, lon: -87.22, scanRadius: 200, _rawScanPts: pts },
    corfidiVectors: () => ({ downwind: { direction: dwDir, speed: downwind }, upwind, mean: { speed: 44 }, training: false }),
    _nwsNearby: () => warnings || [],
    ...(lm ? { _LM: lm } : {}),
    lineMotionNow: () => measured,
    _lmSpeedCap: () => cap,
    haversine: () => 999,
  });
  const bd = storms.indexOf('function _blendDir('), be = storms.indexOf('function _aloftMv(', bd);
  const na = storms.indexOf('const NWS_BLEND_MAX_MI'), nb = storms.indexOf('function _nwsNearby(', na);
  vm.runInContext(storms.slice(bd, be) + storms.slice(na, nb) + storms.slice(a, b), ctx);
  return ctx.lineMotionBest();
}
const rain = (dist, n = 5) => Array.from({ length: n }, () => ({ dist, dbz: 35, lat: 0, lng: 0 }));

test('no rain inside the scan radius: no LINE estimate at all (was "82 mph")', () => {
  assert.equal(loadBest({ pts: [] }), null);
  assert.equal(loadBest({ pts: rain(250) }), null, 'rain only beyond 200 mi');
});

test('v8.00: rain in range but no radar measurement: no wind-based speed at all', () => {
  assert.equal(loadBest({ pts: rain(120), downwind: 82, cap: 76 }), null);
});

test('a radar measurement is used as-is', () => {
  const r = loadBest({ pts: [], measured: { direction: 70, speed: 24, r: 0.8, dtMin: 45 } });
  assert.equal(r.source, 'radar');
  assert.equal(r.speed, 24);
});

test('v7.97: a slow radar reading is shown as measured, not swapped for a wind vector', () => {
  const r = loadBest({ pts: [], measured: { direction: 53, speed: 4, r: 0.92, dtMin: 50 },
    upwind: { direction: 104, speed: 28 }, downwind: 52, dwDir: 77 });
  assert.equal(r.source, 'radar');
  assert.equal(r.speed, 4);
});

test('v8.10: a nearby NWS line warning is blended 60/40 with the radar reading', () => {
  const r = loadBest({ pts: [], measured: { direction: 137, speed: 2 }, upwind: { direction: 135, speed: 37 },
    warnings: [{ toDeg: 126, mph: 33, office: 'New Orleans LA', event: 'Special Marine Warning', ageMin: 10, distMi: 18 }] });
  assert.equal(r.source, 'radar');
  assert.ok(r.nws, 'marked as blended');
  assert.equal(r.direction, 130);
  assert.equal(r.speed, 21);
});

test('v8.10: with no radar reading, the NWS line motion stands alone', () => {
  const r = loadBest({ pts: [], warnings: [{ toDeg: 126, mph: 33, event: 'Special Marine Warning', ageMin: 10, distMi: 18 }] });
  assert.equal(r.source, 'nws');
  assert.equal(r.direction, 126);
  assert.equal(r.speed, 33);
});

test('v7.98: while RainViewer frames are still loading, no wind guess is shown', () => {
  assert.equal(loadBest({ pts: rain(120), lm: { fRunning: true, fLastAt: Date.now() } }), null);
  assert.equal(loadBest({ pts: rain(120), lm: { fRunning: true, fLastAt: Date.now() - 120000 } }), null);
});

// ── v7.90: motion corners say why they are empty instead of showing dashes ──
const weatherSrc = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
function reason(item, { aloft = [{ p: 500 }], err = null, rainInRange = false, lm = undefined } = {}) {
  const a = weatherSrc.indexOf('function _scopeMissingReason(');
  const b = weatherSrc.indexOf('function _scopeMotionProvenance(', a);
  assert.ok(a >= 0 && b > a, '_scopeMissingReason source found');
  const ctx = vm.createContext({ S: { _aloftData: aloft, _aloftLastErr: err }, _lineRainInRange: () => rainInRange, ...(lm ? { _LM: lm } : {}) });
  vm.runInContext(weatherSrc.slice(a, b), ctx);
  return ctx._scopeMissingReason(item);
}
test('empty LINE corner explains itself', () => {
  assert.equal(reason({ lbl: 'line' }), 'No rain in range');
  // v8.00: the LINE corner is radar-measured only; it never waits on winds
  assert.equal(reason({ lbl: 'line' }, { rainInRange: true, lm: { fRunning: true, fLastAt: 1 } }), 'Measuring…');
  assert.equal(reason({ lbl: 'line' }, { rainInRange: true, lm: { fRunning: false, fLastAt: 1 } }), 'Too little rain to measure');
});
test('empty wind corners distinguish loading from failure', () => {
  assert.equal(reason({ lbl: 'upper' }, { aloft: null }), 'Waiting for winds');
  assert.equal(reason({ lbl: 'cells' }, { aloft: null, err: 'timeout' }), 'Winds unavailable');
  assert.equal(reason({ lbl: 'surface' }), 'Not reported');
});

// v8.56 (lodge, Dec 24): real 80 mph rain under 70 mph winds was blanked by a flat 75 mph limit
test('an 80 mph band under 70 mph winds is measured', () => {
  const c = load({ windMph: 70 });
  const b = at => band({ distMi: 60, moveMph: 80, at, dtMin: 20 });
  const core = vm.runInContext('_LM_CORE', c);   // the grid the live app uses for 20-min pairs
  const out = c._lmMeasure(b(0), b(1), 'frames', core);
  assert.ok(out && out.ok, `accepted (speed ${out && out.speed}, cap ${out && out.capMph})`);
  assert.ok(Math.abs(out.speed - 80) <= 8, `speed ${out.speed}`);
});
test('80 mph under 44 mph winds is still rejected, and no winds keeps the 75 mph limit', () => {
  const c = load({ windMph: 44 });
  const b = at => band({ distMi: 60, moveMph: 82, at, dtMin: 20 });
  assert.equal(c._lmMeasure(b(0), b(1), 'frames').ok, false);
  assert.equal(load({ windMph: 0 })._lmSpeedCap(), 75);
  assert.equal(load({ windMph: 90 })._lmSpeedCap(), 100);
});
