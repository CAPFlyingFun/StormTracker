// StormTracker server-side detection — a framework-free port of the in-app
// radar pipeline (docs/js/core.js + storms.js) so the GitHub Actions scanner
// detects storms with the same dBZ palettes, tile math, winds-aloft steering,
// spacing filter, impact and ETA logic the browser uses. Node decodes PNG radar
// tiles with pngjs instead of a <canvas>.

import { PNG } from 'pngjs';
import { createRequire } from 'module';

// The radar pixel→dBZ converters, palettes and geo/tile math live in ONE shared
// module (docs/js/radar-shared.js): the browser app loads it as a global script
// and the scanner pulls it in here via createRequire (it's a CommonJS module, per
// docs/js/package.json). This keeps the GitHub Actions scanner decoding storms
// with the EXACT same code the PWA uses. The path is relative to this file; the
// scanner runs from a full repo checkout so ../docs/js/radar-shared.js resolves.
const require = createRequire(import.meta.url);
const shared = require('../docs/js/radar-shared.js');
const openMeteoBroker = require('../docs/js/open-meteo-client.js');
openMeteoBroker.install(globalThis, {
  workerUrl: process.env.WORKER_URL || '',
  workerAllRequests: true,
  workerHeaders: process.env.SCANNER_SECRET
    ? { 'x-scanner-secret': process.env.SCANNER_SECRET }
    : {},
});

// Re-export the shared symbols so scan.js / tropical.js (which import these from
// ./detect.js) keep working unchanged.
export const haversine = shared.haversine;
export const bearingDeg = shared.bearingDeg;
export const degToDir = shared.degToDir;
export const watchDirHint = shared.watchDirHint;
export const lonToTileX = shared.lonToTileX;
export const latToTileY = shared.latToTileY;
export const nexradToDbz = shared.nexradToDbz;
export const rvToDbz = shared.rvToDbz;

// Scanner-only helpers (not part of the shared radar module).
export const isUSLocation = (lat, lon) => lat >= 24 && lat <= 50 && lon >= -125 && lon <= -66;
// v6.56: shared — was a stale hardcoded 15 while the client raised the
// app-wide floor to 25 in v5.54. One value, one file (radar-shared.js).
export const STORM_MIN_DBZ = shared.STORM_MIN_DBZ;
export const OVERHEAD_MI = shared.OVERHEAD_MI;
export const MOTION_MIN_MPH = shared.MOTION_MIN_MPH;
export const isClutterCells = shared.isClutterCells;
export const { falseEchoSky, falseEchoReach, falseDrizzle, farWeakArrival } = shared;   // v8.66, v8.79, v8.82
export const ALERT_BAND_DEFS = shared.ALERT_BAND_DEFS;
export const BAND_CADENCE_OPTS = shared.BAND_CADENCE_OPTS;
export const bandForDbz = shared.bandForDbz;
export const XTRK_DIRECT_MI = shared.XTRK_DIRECT_MI;
export const dedupeNwsAlerts = shared.dedupeNwsAlerts;

// ---------------------------------------------------------------------------
// Tile fetch + decode (Node replacement for scanTileForPoints)
// ---------------------------------------------------------------------------
async function fetchPng(url) {
  // Never throw — a single tile timeout/network/decode error must not abort the
  // whole location scan. null means the tile FAILED (after one retry), which is
  // not the same as a tile with no rain on it.
  return (await fetchPngOnce(url)) || (await fetchPngOnce(url));
}
async function fetchPngOnce(url) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(12000) });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    return await new Promise(resolve => {
      new PNG().parse(buf, (err, png) => resolve(err ? null : png));
    });
  } catch {
    return null;
  }
}

async function scanTile(url, tx, ty, zoom, colorFn, minDbz, scanRadius, origin, step = 2) {
  try {
    const png = await fetchPng(url);
    if (!png) return null;
    const { width: w, height: h, data } = png; // RGBA8
    const pts = [];
    for (let x = 0; x < w; x += step) {
      for (let y = 0; y < h; y += step) {
        const i = (y * w + x) * 4;
        if (data[i + 3] < 30) continue;
        const dbz = colorFn(data[i], data[i + 1], data[i + 2], data[i + 3]);
        if (dbz < minDbz) continue;
        const ptLon = (tx + x / w) * 360 / Math.pow(2, zoom) - 180;
        const ptLatRad = Math.atan(Math.sinh(Math.PI * (1 - 2 * (ty + y / h) / Math.pow(2, zoom))));
        const ptLat = ptLatRad * 180 / Math.PI;
        const dist = haversine(origin.lat, origin.lon, ptLat, ptLon);
        if (dist <= scanRadius) pts.push({ lat: ptLat, lng: ptLon, dbz, dist });
      }
    }
    // v6.83: shared corrupted-tile screen (radar-shared.js radarTileCorrupt) —
    // a garbled composite tile (wall of uniform extreme dBZ from a bad radar
    // site) must never become storm cells, lightning estimates or push alerts.
    if (shared.radarTileCorrupt(pts)) {
      console.warn(`  ⚠ corrupt radar tile rejected (${pts.length} pts, extreme-dBZ wall)`);
      return [];
    }
    return pts;
  } catch {
    return null;
  }
}

// Every radar tile within radiusMi from one source. Throws when the source gave
// nothing usable, so a dead server can never read as "no rain".
async function readRadar(source, origin, radiusMi, zoom, minDbz, step, maxTiles = 48) {
  const nex = source === 'NEXRAD';
  let base = null;
  if (!nex) {
    const rv = await fetch('https://api.rainviewer.com/public/weather-maps.json', { signal: AbortSignal.timeout(8000) }).then(r => r.json());
    const frames = (rv.radar?.past || []).concat(rv.radar?.nowcast || []);
    if (!frames.length) throw new Error('no radar frames');
    base = `https://tilecache.rainviewer.com${frames[frames.length - 1].path}/256`;
    zoom = Math.min(zoom, 7); // RainViewer serves nothing above zoom 7
  }
  const dLat = radiusMi / 69.0, dLon = dLat / Math.cos(origin.lat * Math.PI / 180);
  const range = z => [lonToTileX(origin.lon - dLon, z), lonToTileX(origin.lon + dLon, z), latToTileY(origin.lat + dLat, z), latToTileY(origin.lat - dLat, z)];
  let [x0, x1, y0, y1] = range(zoom);
  while ((x1 - x0 + 1) * (y1 - y0 + 1) > maxTiles && zoom > (nex ? 8 : 7)) { zoom--; [x0, x1, y0, y1] = range(zoom); }
  const tasks = [];
  for (let tx = x0; tx <= x1; tx++) for (let ty = y0; ty <= y1; ty++) {
    const url = nex ? `https://iem.weather.im/cache/tile.py/1.0.0/nexrad-n0q-900913/${zoom}/${tx}/${ty}.png`
      : `${base}/${zoom}/${tx}/${ty}/2/1_1.png`;
    tasks.push(scanTile(url, tx, ty, zoom, nex ? nexradToDbz : rvToDbz, minDbz, radiusMi, origin, step));
  }
  const tiles = (await Promise.allSettled(tasks)).map(t => (t.status === 'fulfilled' ? t.value : null));
  const failed = tiles.filter(t => t === null).length;
  const points = tiles.flatMap(t => t || []);
  if (failed === tiles.length || (failed && !points.length)) throw new Error(`${failed}/${tiles.length} tiles failed`);
  if (failed) console.warn(`  ${source}: ${failed}/${tiles.length} radar tiles failed`);
  return { points, source, missing: failed / tiles.length };
}
// Iowa State first in the US, RainViewer when it is down (and everywhere else)
async function readRadarAny(origin, radiusMi, nexZoom, rvZoom, minDbz, step) {
  if (isUSLocation(origin.lat, origin.lon)) {
    let partial = null;
    try {
      partial = await readRadar('NEXRAD', origin, radiusMi, nexZoom, minDbz, step);
      if (!partial.missing) return partial;
    } catch (e) { console.warn(`  NEXRAD unavailable (${e.message}) — using RainViewer`); }
    // A picture with holes could hide the storm: take RainViewer's if it is more
    // complete, and keep the partial one only when it isn't.
    if (partial) {
      const rv = await readRadar('RainViewer', origin, radiusMi, rvZoom, minDbz, step).catch(() => null);
      return rv && rv.missing < partial.missing ? rv : partial;
    }
  }
  return readRadar('RainViewer', origin, radiusMi, rvZoom, minDbz, step);
}

// ---------------------------------------------------------------------------
// Winds aloft -> steering vector (port of fetchWindsAloft + _applyAloftData)
// Returns { direction, speed(mph) } or null.
// ---------------------------------------------------------------------------
export async function fetchSteering(lat, lon) {
  let aloft = await openMeteoAloft(lat, lon);
  if ((!aloft || aloft.length < 2) && isUSLocation(lat, lon)) {
    try { aloft = await nomadsAloft(lat, lon); } catch { /* keep null */ }
  }
  if (!aloft || aloft.length < 2) return null;
  const steering = aloft.filter(a => a.p <= 850);
  if (!steering.length) return null;
  let tx = 0, ty = 0;
  steering.forEach(a => {
    const spdKt = a.rawMs * 1.944;
    const movDir = (a.dir + 180) % 360;
    const rad = movDir * Math.PI / 180;
    tx += Math.sin(rad) * spdKt;
    ty += Math.cos(rad) * spdKt;
  });
  const ax = tx / steering.length, ay = ty / steering.length;
  const spdKt = Math.sqrt(ax * ax + ay * ay);
  const dir = (Math.atan2(ax, ay) * 180 / Math.PI + 360) % 360;
  return { direction: Math.round(dir), speed: Math.round(spdKt * 1.151) };
}

async function openMeteoAloft(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat, longitude: lon,
    current: ['wind_speed_10m', 'wind_direction_10m',
      'wind_speed_925hPa', 'wind_direction_925hPa',
      'wind_speed_850hPa', 'wind_direction_850hPa',
      'wind_speed_700hPa', 'wind_direction_700hPa',
      'wind_speed_500hPa', 'wind_direction_500hPa'].join(','),
    wind_speed_unit: 'ms', forecast_days: '1', timezone: 'auto',
  });
  const hosts = ['api.open-meteo.com'];
  for (let i = 0; i < hosts.length; i++) {
    try {
      const r = await fetch(`https://${hosts[i]}/v1/forecast?${params}`, { signal: AbortSignal.timeout(7000) });
      if (!r.ok) { if (r.status >= 500 && i < hosts.length - 1) continue; break; }
      const d = await r.json();
      const c = d.current || {};
      const levels = [
        { p: 1013, sk: 'wind_speed_10m', dk: 'wind_direction_10m' },
        { p: 925, sk: 'wind_speed_925hPa', dk: 'wind_direction_925hPa' },
        { p: 850, sk: 'wind_speed_850hPa', dk: 'wind_direction_850hPa' },
        { p: 700, sk: 'wind_speed_700hPa', dk: 'wind_direction_700hPa' },
        { p: 500, sk: 'wind_speed_500hPa', dk: 'wind_direction_500hPa' },
      ];
      const out = [];
      levels.forEach(l => {
        const spd = c[l.sk], dir = c[l.dk];
        if (spd == null || dir == null) return;
        out.push({ p: l.p, dir, rawMs: spd });
      });
      if (out.length >= 2) return out;
    } catch { /* try next host */ }
  }
  return null;
}

async function nomadsAloft(lat, lon) {
  const url = 'https://rucsoundings.noaa.gov/get_soundings.cgi?'
    + 'data_source=GFS&latest=latest&n_hrs=1&fcst_len=shortest'
    + '&airport=' + lat.toFixed(4) + ',' + lon.toFixed(4)
    + '&start=latest&text=Ascii%20text%20%28GSL%20format%29&hydrometeors=false';
  const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const txt = await r.text();
  if (!txt || txt.length < 100) throw new Error('empty');
  const wanted = [1000, 925, 850, 700, 500];
  const hits = {}; let sfc = null;
  for (const ln of txt.split(/\r?\n/)) {
    const parts = ln.trim().split(/\s+/);
    if (parts.length < 7) continue;
    const t = parseInt(parts[0], 10);
    if (t !== 4 && t !== 5 && t !== 9) continue;
    let p = parseFloat(parts[1]);
    if (isNaN(p) || p <= 0) continue;
    if (p > 1100) p = p / 10;
    const dir = parseFloat(parts[5]); const spdKt = parseFloat(parts[6]);
    if (isNaN(dir) || isNaN(spdKt) || dir >= 9999 || spdKt >= 9999) continue;
    if (t === 9 && !sfc) sfc = { dir, spdKt };
    for (const tp of wanted) { if (!hits[tp] && Math.abs(p - tp) <= 5) { hits[tp] = { dir, spdKt }; break; } }
  }
  const out = [];
  if (sfc) out.push({ p: 1013, dir: sfc.dir, rawMs: sfc.spdKt * 0.5144 });
  for (const p of wanted) { const w = hits[p]; if (w) out.push({ p, dir: w.dir, rawMs: w.spdKt * 0.5144 }); }
  if (out.length < 2) throw new Error('insufficient levels');
  return out;
}

// ---------------------------------------------------------------------------
// Cell clustering (port of spacingFilter)
// ---------------------------------------------------------------------------
export function spacingFilter(points, origin) {
  const validPoints = points.filter(p => {
    if (p.dbz >= 30) return true;
    const radius = p.dbz >= 25 ? 5 : 8;
    let nearby = 0;
    for (const q of points) {
      if (q === p) continue;
      const dx = (p.lat - q.lat) * 69, dy = (p.lng - q.lng) * 69 * Math.cos(p.lat * Math.PI / 180);
      if (Math.sqrt(dx * dx + dy * dy) < radius) { nearby++; if (nearby >= 1) return true; }
    }
    return false;
  });
  validPoints.sort((a, b) => b.dbz - a.dbz);
  const out = [];
  for (const p of validPoints) {
    const minSpacing = p.dbz >= 45 ? 0.8 : p.dbz >= 35 ? 1.2 : 1.8;
    let merged = false;
    for (const e of out) {
      if (haversine(p.lat, p.lng, e.lat, e.lng) < minSpacing) {
        e.pixels++; if (p.dbz > e.dbz) e.dbz = p.dbz; merged = true; break;
      }
    }
    if (!merged) {
      out.push({
        lat: p.lat, lng: p.lng, dbz: p.dbz,
        distance: haversine(origin.lat, origin.lon, p.lat, p.lng),
        bearing: bearingDeg(origin.lat, origin.lon, p.lat, p.lng), pixels: 1,
      });
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Impact (port of _calcStormImpact) + ETA (core of calcStormETA, sans
// terrain/NWS-polygon boosts which aren't available server-side).
// ---------------------------------------------------------------------------
export function calcImpact(storm, mv) {
  if (!mv || mv.speed < 2) return { impactPct: 0, impactTier: 'none' };
  const midBear = storm.bearing || 0;
  const midDist = storm.distance || 0;
  const bearToUser = (midBear + 180) % 360;
  const diff = Math.abs(((mv.direction - bearToUser + 180) % 360) - 180);
  const closing = mv.speed * Math.cos(Math.min(diff, 60) * Math.PI / 180);
  const baseWidthMi = Math.max(0, Math.min(3, (storm.dbz - 20) / 15));
  const widthAngle = midDist > 0.5 ? Math.atan2(baseWidthMi, midDist) * 180 / Math.PI : 15;
  const coneHalf = 15 + widthAngle;
  let impactPct = 0, impactTier = 'none';
  if (diff <= coneHalf * 0.6 && closing > 1) { impactTier = 'high'; impactPct = 80 + Math.round(((coneHalf * 0.6) - diff) / (coneHalf * 0.6) * 20); }
  else if (diff <= coneHalf && closing > 0.5) { impactTier = 'medium'; impactPct = 31 + Math.round((coneHalf - diff) / (coneHalf * 0.4) * 49); }
  else if (diff <= coneHalf + 10) { impactTier = 'low'; impactPct = Math.max(5, Math.round((coneHalf + 10 - diff) / 10 * 30)); }
  return { impactPct, impactTier };
}

// v5.99: straight-line cross-track (perpendicular miss) of the storm's projected
// path from the user, in miles — the scanner's equivalent of the app's X-TRK
// distance. Geometry: with the storm at (distance, bearing) from the user and
// moving along mv.direction, the miss is distance·sin(diff), where diff is the
// angle between the motion and the storm→user direction (diff = 0 → heading
// straight at you). A cell whose closest approach is BEHIND it (diff ≥ 90°, i.e.
// moving away) returns Infinity, so it can never read as a direct hit.
// Approximates the app's BAM-integrated perpMiss well enough to gate a 1.5-mi
// "Direct" push; both stay honest via scanner/test-shared-parity.mjs.
export function crossTrackMi(storm, mv) {
  if (!mv || mv.speed < 2) return Infinity;
  const bearToUser = ((storm.bearing || 0) + 180) % 360;
  const diff = Math.abs(((mv.direction - bearToUser + 180) % 360) - 180);
  if (diff >= 90) return Infinity;
  return (storm.distance || 0) * Math.sin(diff * Math.PI / 180);
}

export function calcETA(storm, mv) {
  if (!mv || mv.speed < 2) return { etaMin: null, approaching: false, closingSpeed: 0 };
  const baseWidthMi = Math.max(0, Math.min(3, (storm.dbz - 20) / 15));
  const widthAngle = storm.distance > 0.5 ? Math.atan2(baseWidthMi, storm.distance) * 180 / Math.PI : 15;
  const coneHalf = 15 + widthAngle;
  const bearingToUser = (storm.bearing + 180) % 360;
  const diff = Math.abs(((mv.direction - bearingToUser + 180) % 360) - 180);
  const inCone = diff <= coneHalf;
  const closingSpeed = mv.speed * Math.cos(Math.min(diff, 60) * Math.PI / 180);
  if (!inCone || closingSpeed <= 1) return { etaMin: null, approaching: false, closingSpeed: Math.max(0, closingSpeed) };
  const etaMin = Math.round(storm.distance / closingSpeed * 60);
  return { etaMin, approaching: true, closingSpeed };
}

// ---------------------------------------------------------------------------
// Radar dBZ directly over a point (for the "rain right over you" alert). Mirrors
// the app's rainOverUserNow(): the radar value on the user's exact spot. We
// decode the tile(s) covering a tiny bbox (~sampleRadiusMi) around the point at
// fine step and return the MAX dBZ within that radius — a single pixel is too
// noisy, so a small neighborhood matches the app's hex-bin-over-user reading.
// Returns 0 when nothing is overhead (or on any fetch/decode failure).
// ---------------------------------------------------------------------------
export async function dbzAtPoint(lat, lon, sampleRadiusMi = shared.OVERHEAD_MI) {   // v6.56: 1.5 mi (client parity) — 2 mi let an echo two miles away read as "on your spot"
  const { points } = await readRadarAny({ lat, lon }, sampleRadiusMi, 11, 7, 1, 1);
  return points.reduce((m, p) => Math.max(m, p.dbz), 0);
}

// ---------------------------------------------------------------------------
// Full scan for one location. Returns { cells, mv, source }.
// thresholds.radius (mi) defaults to 80; clamps tile count like the app.
// ---------------------------------------------------------------------------
export async function scanLocation(lat, lon, radius = 80) {
  const origin = { lat, lon };
  const mv = await fetchSteering(lat, lon);
  const nexZoom = radius <= 15 ? 11 : radius <= 30 ? 10 : radius <= 50 ? 9 : 8;
  const { points: raw, source } = await readRadarAny(origin, radius, nexZoom, 7, STORM_MIN_DBZ, 2);
  const cells = spacingFilter(raw, origin).sort((a, b) => a.distance - b.distance);
  for (const c of cells) {
    const imp = calcImpact(c, mv);
    c.impactPct = imp.impactPct; c.impactTier = imp.impactTier;
    const eta = calcETA(c, mv);
    c.etaMin = eta.etaMin; c.approaching = eta.approaching; c.closingSpeed = eta.closingSpeed;
  }
  return { cells, mv, source, rawCount: raw.length, raw };
}
