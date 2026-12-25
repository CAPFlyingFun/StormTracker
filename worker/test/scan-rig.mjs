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
const tick = async () => { let p; await worker.scheduled({}, env, { waitUntil: x => { p = x; } }); await p; };
globalThis.fetch = async (url, opt = {}) => {
  url = String(url instanceof Request ? url.url : url);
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
