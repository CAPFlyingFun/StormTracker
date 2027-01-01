// Test rig: runs the REAL scanner against the REAL Worker code over one database.
// Only the outside world (NWS, push services, GitHub) is faked. Preloaded by scan-e2e.
import { DatabaseSync } from 'node:sqlite';
import { appendFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import worker from '../index.js';
const E = JSON.parse(process.env.RIG);
const db = new DatabaseSync(E.db);
const DB = { prepare(sql) { let a = []; const q = { bind(...x) { a = x; return q; }, async first() { return db.prepare(sql).get(...a) || null; }, async all() { return { results: db.prepare(sql).all(...a) }; }, async run() { db.prepare(sql).run(...a); return {}; } }; return q; } };
const env = { DB, SCANNER_SECRET: 's', GH_DISPATCH_TOKEN: 't', VAPID_PUBLIC_KEY: process.env.VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY: process.env.VAPID_PRIVATE_KEY, ALERT_GAP_MS: 0 };
const log = (who, t) => appendFileSync(E.out, who + '\t' + t + '\n');
let fired = false;
// E.sky: a dry forecast and one airport 5 mi away, {text, cloud, wind km/h}. E.radar: [[lat, lng, dBZ]] drawn
// as real N0Q tiles. E.strikes: [[lat, lon]], or "down" for a strike feed that does not answer.
function tile(url) {
  const { PNG } = createRequire(new URL('../../scanner/package.json', import.meta.url))('pngjs');
  const [z, x, y] = url.match(/\/(\d+)\/(\d+)\/(\d+)\.png/).slice(1).map(Number), png = new PNG({ width: 256, height: 256 }), n = 2 ** z, half = 2 ** Math.max(0, z - 8);
  for (const [la, lo, dbz] of E.radar) {
    const r = la * Math.PI / 180, px = Math.round(((lo + 180) / 360 * n - x) * 256), py = Math.round(((1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * n - y) * 256), c = colorFor(dbz);
    for (let i = px - half; i < px + half; i++) for (let j = py - half; j < py + half; j++) if (i >= 0 && j >= 0 && i < 256 && j < 256) { const k = (j * 256 + i) * 4; png.data.set([...c, 255], k); }
  }
  return new Response(PNG.sync.write(png));
}
const colors = new Map();
function colorFor(dbz) {
  if (!colors.size) { const { nexradToDbz, NEXRAD_RAMP } = createRequire(import.meta.url)('../../docs/js/radar-shared.js'); for (const [, l] of NEXRAD_RAMP) for (const s of l.split(' ')) { const c = s.split(',').map(Number); colors.set(nexradToDbz(...c, 255), c); } }
  if (!colors.has(dbz)) throw new Error('no radar color for ' + dbz); return colors.get(dbz);
}
function outside(url, body) {
  const J = o => new Response(JSON.stringify(o), { headers: { 'Content-Type': 'application/json' } }), k = E.sky;
  if (E.radar && url.includes('nexrad-n0q')) return tile(url);
  if (url.startsWith('https://rig/lightning') && E.strikes) return E.strikes === 'down' ? new Response('', { status: 502 }) : J({ flashes: E.strikes.map(([lat, lon]) => ({ lat, lon })) });
  if (!k) return null;
  if (url === 'https://rig/weather') return /current=temperature_2m/.test(body)
    ? J({ current: { temperature_2m: 5, relative_humidity_2m: 80, precipitation: 0, wind_speed_10m: 5, wind_gusts_10m: 8 }, hourly: { time: Array.from({ length: 28 }, (_, i) => new Date(Date.now() + (i - 4) * 36e5).toISOString().slice(0, 16)), pressure_msl: Array(28).fill(1020), precipitation: Array(28).fill(k.rain || 0), precipitation_probability: Array(28).fill(0) } })
    : J({ current: Object.fromEntries([850, 700, 500].flatMap(p => [['wind_speed_' + p + 'hPa', 12], ['wind_direction_' + p + 'hPa', 270]])) });
  if (url.includes('/points/')) return J({ properties: { observationStations: 'https://api.weather.gov/st' } });
  if (url === 'https://api.weather.gov/st') return J({ features: [{ properties: { stationIdentifier: 'KAAA' }, geometry: { coordinates: [-87.2, 30.5] } }] });
  if (url.includes('/observations/latest')) return J({ properties: { timestamp: new Date().toISOString(), textDescription: k.text, temperature: { value: 5 }, dewpoint: { value: 2 }, windSpeed: { value: k.wind }, windGust: {}, visibility: { value: 16000 }, cloudLayers: [{ amount: k.cloud }] } });
  return null;
}
const tick = async () => { let p; await worker.scheduled({}, env, { waitUntil: x => { p = x; } }); await p; };
globalThis.fetch = async (url, opt = {}) => {
  url = String(url instanceof Request ? url.url : url);
  const out = outside(url, String(opt.body || '')); if (out) return out;
  if (E.aiText && url === 'https://rig/ai-digest') { log('facts', JSON.parse(opt.body).lines.join(' / ')); return new Response(JSON.stringify({ text: E.aiText })); }
  if (E.wx && url === 'https://rig/weather' && /current=temperature_2m/.test(opt.body)) return new Response(JSON.stringify({ current: { temperature_2m: E.wx.temp, wind_gusts_10m: E.wx.gust }, hourly: {} }));
  if (url.startsWith('https://rig/')) {
    // "race": the Worker's check fires in the middle of the scan, just after it read the subscribers
    const r = await worker.fetch(new Request(url, opt), env, { waitUntil() {} });
    if (E.race && !fired && url.endsWith('/subscriptions')) { const t = await r.text(); fired = true; await tick(); return new Response(t, { headers: { 'Content-Type': 'application/json' } }); }
    return r;
  }
  if (url.includes('/dispatches')) return new Response(null, { status: 204 });
  if (url.startsWith('https://push.')) { if (E.fastFails) return new Response('', { status: 500 }); log('fast', 'sent'); return new Response(null, { status: 201 }); }
  if (url.includes('api.weather.gov')) return new Response(JSON.stringify({ features: url.includes('point=') ? E.alerts : [] }));
  throw new Error('offline in tests');
};
if (E.mode === 'tick') { await tick(); process.exit(0); }
const webpush = createRequire(new URL('../../scanner/package.json', import.meta.url))('web-push');
webpush.sendNotification = async (s, payload) => { log('scan', JSON.parse(payload).title + (E.full ? '\t' + JSON.parse(payload).body.replace(/\n/g, ' / ') : '')); return { statusCode: 201 }; };
