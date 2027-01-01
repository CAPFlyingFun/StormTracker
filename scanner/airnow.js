// v8.82: measured air quality from the US EPA's AirNow, free and without a key. Their public
// "reporting area" file (about 1.7 MB) holds the current official index for every US area. This
// job keeps a compact copy in the Worker, where the app asks for the areas around a place:
// the app's other source is a computer model with 28-mi cells, and on Jan 1 2027 it said 35
// (Good) near Pensacola while the monitors there read 173 (Unhealthy).
import { pathToFileURL } from 'node:url';
const SRC = 'https://files.airnowtech.org/airnow/today/reportingarea.dat';
const EVERY_MS = 15 * 60000, MIN_AREAS = 100;
const POLL = { 'PM2.5': 'pm25', OZONE: 'o3', PM10: 'pm10' };
// hours from UTC; the overseas embassy rows use other names and are left out
const TZ = { AST: -4, ADT: -3, EST: -5, EDT: -4, CST: -6, CDT: -5, MST: -7, MDT: -6, AZT: -7, PST: -8, PDT: -7, AKT: -9, AKST: -9, AKDT: -8, HST: -10 };

// columns: issued|valid date|valid time|zone|day|type (O = observed now)|main|area|state|lat|lon|pollutant|index|...
export function parseAreas(text, nowMs = Date.now()) {
  const areas = new Map();
  for (const line of String(text).split('\n')) {
    const f = line.split('|');
    if (f[5] !== 'O' || !POLL[f[11]] || TZ[f[3]] == null) continue;
    const d = /^(\d\d)\/(\d\d)\/(\d\d)$/.exec(f[1]), h = /^(\d\d?):(\d\d)$/.exec(f[2]), la = Number(f[9]), lo = Number(f[10]), v = Number(f[12]);
    if (!d || !h || !f[9] || !f[10] || f[12] === '' || !(v >= 0) || !Number.isFinite(la) || !Number.isFinite(lo)) continue;
    const t = Math.min(nowMs, Date.UTC(2000 + +d[3], d[1] - 1, +d[2], +h[1] - TZ[f[3]], +h[2]));
    if (nowMs - t > 6 * 3600000) continue;
    const k = f[7] + '|' + f[8] + '|' + la + '|' + lo, a = areas.get(k) || { n: f[7].trim(), s: f[8].trim(), la: +la.toFixed(3), lo: +lo.toFixed(3), v: {} };
    a.v[POLL[f[11]]] = [Math.round(v), Math.round(t / 1000)];
    areas.set(k, a);
  }
  return [...areas.values()];
}

async function main() {
  const base = process.env.WORKER_URL, secret = process.env.SCANNER_SECRET;
  if (!base || !secret) { console.log('air quality: no worker set, skipped'); return; }
  const st = await fetch(base + '/airnow?status=1', { signal: AbortSignal.timeout(10000) });
  if (st.status !== 404) {
    if (!st.ok) throw new Error('status HTTP ' + st.status);
    const age = Date.now() - ((await st.json()).fetched || 0) * 1000;
    if (age < EVERY_MS) { console.log(`air quality: copy is ${Math.round(age / 60000)} min old, kept`); return; }
  }
  const r = await fetch(SRC, { signal: AbortSignal.timeout(45000) });
  if (!r.ok) throw new Error('AirNow HTTP ' + r.status);
  const areas = parseAreas(await r.text());
  if (areas.length < MIN_AREAS) throw new Error(`only ${areas.length} areas, last copy kept`);
  const put = await fetch(base + '/airnow-ingest', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-scanner-secret': secret }, body: JSON.stringify({ fetched: Math.floor(Date.now() / 1000), areas }), signal: AbortSignal.timeout(20000) });
  if (!put.ok) throw new Error('ingest HTTP ' + put.status);
  console.log(`air quality: ${areas.length} areas saved`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch(e => { console.error('air quality failed: ' + e.message); process.exit(1); });
