// v8.47: doubled and missed alerts, with the real scanner and the real Worker.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { createECDH, randomBytes } from 'node:crypto';
let DatabaseSync; try { ({ DatabaseSync } = await import('node:sqlite')); } catch { /* Node 20 */ }
const webpush = createRequire(new URL('../../scanner/package.json', import.meta.url))('web-push');
const rig = new URL('./scan-rig.mjs', import.meta.url).href, scan = new URL('../../scanner/scan.js', import.meta.url).pathname;
const v = webpush.generateVAPIDKeys();
const alert = (event, ph, sg, etn) => ({ properties: { id: 'urn:' + event + etn, event, headline: event, messageType: 'Alert', ends: new Date(Date.now() + 3600e3).toISOString(), parameters: { VTEC: [`/O.NEW.KMOB.${ph}.${sg}.${etn}.261223T2134Z-261223T2230Z/`] } } });

function world(th = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'st-e2e-')), db = join(dir, 'd.sqlite'), out = join(dir, 'out');
  const d = new DatabaseSync(db); d.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'));
  const e = createECDH('prime256v1'); e.generateKeys();
  d.prepare('INSERT INTO subscriptions (endpoint,p256dh,auth,lat,lon,name,thresholds,code,last_alert,created) VALUES (?,?,?,?,?,?,?,?,?,?)')
    .run('https://push.example.com/a', e.getPublicKey('base64url'), randomBytes(16).toString('base64url'), 30.42, -87.21, 'Home', JSON.stringify(th), 'c', '{}', 1);
  d.exec("INSERT INTO meta VALUES ('nws_seen','{}'), ('scan_next_due','9999999999999')"); d.close();
  const go = (mode, o = {}) => new Promise((ok, bad) => execFile(process.execPath, mode === 'tick' ? ['--import', rig, '-e', '0'] : ['--import', rig, scan],
    { env: { PATH: process.env.PATH, WORKER_URL: 'https://rig', SCANNER_SECRET: 's', VAPID_PUBLIC_KEY: v.publicKey, VAPID_PRIVATE_KEY: v.privateKey, RIG: JSON.stringify({ mode, db, out, alerts: [], ...o }) }, timeout: 50000 },
    (err, so, se) => err ? bad(new Error(so + se)) : ok(so + se)));
  return { db, go, sent: () => existsSync(out) ? readFileSync(out, 'utf8').trim().split('\n').map(l => l.split('\t')[0]) : [] };
}
const opts = { skip: !DatabaseSync && 'needs node:sqlite', concurrency: true };
const W = alert('Tornado Warning', 'TO', 'W', '0044'), A = alert('Tornado Watch', 'TO', 'A', '0741');
for (const [label, th] of [['default settings', {}], ['changes-only', { changes: { on: true } }]]) for (const a of [W, A]) test(`${a.properties.event}, ${label}`, opts, async t => {
  await Promise.all([
    t.test('fast path first, then two scans: one alert', async () => { const w = world(th); await w.go('tick', { alerts: [a] }); await w.go('scan', { alerts: [a] }); await w.go('scan', { alerts: [a] }); assert.deepEqual(w.sent(), ['fast']); }),
    t.test('fast path fires in the middle of a scan: one alert, still one after the next scan', async () => { const w = world(th); await w.go('scan', { alerts: [a], race: true }); await w.go('scan', { alerts: [a] }); assert.deepEqual(w.sent(), ['fast']); }),
    t.test('scan first: the fast path stays quiet', async () => { const w = world(th); await w.go('scan', { alerts: [a] }); await w.go('tick', { alerts: [a] }); assert.deepEqual(w.sent(), ['scan']); }),
    t.test('fast push fails: the scan delivers it', async () => { const w = world(th); await w.go('tick', { alerts: [a], fastFails: true }); await w.go('scan', { alerts: [a] }); await w.go('scan', { alerts: [a] }); assert.deepEqual(w.sent(), ['scan']); }),
    t.test('a second, different warning still goes out', async () => { const w = world(th), b = alert('Severe Thunderstorm Warning', 'SV', 'W', '0101'); await w.go('tick', { alerts: [a] }); await w.go('tick', { alerts: [a, b] }); await w.go('scan', { alerts: [a, b] }); assert.deepEqual(w.sent(), ['fast', 'fast']); }),
  ]);
});

// v8.63: trip alerts, set for certain days only, on top of Home
const DAY = 864e5, home = { id: 'h', lat: 30.42, lon: -87.21, name: 'Home' };
const tripAt = (from, to) => ({ locs: [home, { id: 'trip-1', lat: 34.7, lon: -83.5, name: 'Lodge', from: Date.now() + from * DAY, to: Date.now() + to * DAY }] });
const stored = w => { const d = new DatabaseSync(w.db); const t = JSON.parse(d.prepare('SELECT thresholds FROM subscriptions').get().thresholds); d.close(); return t.locs.map(l => l.name); };
test('trip alerts', opts, async t => {
  await Promise.all([
    t.test('on now: the fast path alerts for Home and the trip, and the scan does not repeat them', async () => {
      const w = world(tripAt(-2, 3)); await w.go('tick', { alerts: [W] }); assert.deepEqual(w.sent(), ['fast', 'fast'].slice(0, w.sent().length)); assert.equal(w.sent().length, 2);
      await w.go('scan', { alerts: [W] }); assert.equal(w.sent().length, 2); assert.deepEqual(stored(w), ['Home', 'Lodge']);
    }),
    t.test('on now: the scan watches both places', async () => { const w = world(tripAt(-2, 3)); assert.match(await w.go('scan'), /Watched locations: 2\b/); }),
    t.test('not started: only Home, and the trip is kept', async () => {
      const w = world(tripAt(2, 9)); await w.go('tick', { alerts: [W] }); assert.equal(w.sent().length, 1);
      assert.match(await w.go('scan', { alerts: [W] }), /Watched locations: 1\b/); assert.deepEqual(stored(w), ['Home', 'Lodge']);
    }),
    t.test('over: only Home, and the server deletes the trip', async () => {
      const w = world(tripAt(-9, -1)); assert.match(await w.go('scan'), /Watched locations: 1\b/);
      await w.go('tick', { alerts: [W] }); assert.equal(w.sent().length, 1); assert.deepEqual(stored(w), ['Home']);
    }),
    t.test('five saved places plus a trip: all six are watched', async () => {
      const five = [0, 1, 2, 3, 4].map(i => ({ id: 'p' + i, lat: 30 + i, lon: -87, name: 'P' + i }));
      const w = world({ locs: [...five, tripAt(-1, 1).locs[1]] }); assert.match(await w.go('scan'), /Watched locations: 6\b/);
    }),
  ]);
});

test('a lone statement is sent with its topic and the NWS words', opts, async () => {
  const { ICE } = await import('./nws-detail.test.mjs');
  const a = { properties: { id: 'urn:sws', event: 'Special Weather Statement', headline: 'Special Weather Statement issued by NWS', messageType: 'Alert', ends: new Date(Date.now() + 3600e3).toISOString(), description: ICE } };
  const w = world({ ai: { on: true, key: 'k', provider: 'openai' } }); await w.go('scan', { alerts: [a], full: true });
  const t = readFileSync(join(w.db, '..', 'out'), 'utf8'); assert.match(t, /🧊 Black ice · Special Weather Statement · Home/); assert.match(t, /black ice, particularly bridges/); assert.doesNotMatch(t, /shelter|severe/i);
});
