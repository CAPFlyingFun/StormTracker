// Several alerts in one push: named, not repeated, not renamed (Dec 25 2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { createECDH, randomBytes } from 'node:crypto';
import { aiTextOk } from '../../scanner/digest.js';
import { ICE } from './nws-detail.test.mjs';
let DatabaseSync; try { ({ DatabaseSync } = await import('node:sqlite')); } catch { /* Node 20 */ }
const opts = { skip: !DatabaseSync && 'needs node:sqlite' };
const FACT = ['🧊 Black ice · Special Weather Statement · until 09:00'];
test('a statement renamed by the AI is refused; ordinary words are not', () => {
  for (const t of ['Black Ice Advisory until 09:00.', 'Black ice warning.', 'Winter Weather Watch until 09:00.']) assert.equal(aiTextOk(t, FACT), false, t);
  for (const t of ['Black ice until 09:00 — watch bridges and overpasses.', 'Watch for black ice until 09:00.', 'Special Weather Statement: black ice.']) assert.equal(aiTextOk(t, FACT), true, t);
  assert.equal(aiTextOk('Cold Weather Advisory until 09:00.', ['🥶 Cold Weather Advisory · until 09:00']), true);
  assert.equal(aiTextOk('Tornado Watch until 20:00.', ['🌪️ Tornado Watch · until 20:00']), true);
});
const v = createRequire(new URL('../../scanner/package.json', import.meta.url))('web-push').generateVAPIDKeys();
function world() {
  const dir = mkdtempSync(join(tmpdir(), 'st-dig-')), db = join(dir, 'd.sqlite'), out = join(dir, 'out'), e = createECDH('prime256v1'); e.generateKeys();
  const d = new DatabaseSync(db); d.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'));
  const th = { ai: { on: true, key: 'k', provider: 'openai' }, wx: { tempLow: { on: true, val: 32 }, gustMax: { on: true, val: 20 } } };
  d.prepare('INSERT INTO subscriptions (endpoint,p256dh,auth,lat,lon,name,thresholds,code,last_alert,created) VALUES (?,?,?,?,?,?,?,?,?,?)').run('https://push.example.com/a', e.getPublicKey('base64url'), randomBytes(16).toString('base64url'), 34.7, -83.5, 'Lodge', JSON.stringify(th), 'c', '{}', 1);
  d.exec("INSERT INTO meta VALUES ('nws_seen','{}'), ('scan_next_due','9999999999999')"); d.close();
  const rig = new URL('./scan-rig.mjs', import.meta.url).href, scan = new URL('../../scanner/scan.js', import.meta.url).pathname;
  return {
    scan: o => new Promise((ok, bad) => execFile(process.execPath, ['--import', rig, scan], { env: { PATH: process.env.PATH, WORKER_URL: 'https://rig', SCANNER_SECRET: 's', VAPID_PUBLIC_KEY: v.publicKey, VAPID_PRIVATE_KEY: v.privateKey, RIG: JSON.stringify({ mode: 'scan', db, out, alerts: [], full: true, ...o }) }, timeout: 50000 }, (err, so, se) => err ? bad(new Error(so + se)) : ok(so + se))),
    // time passes: move every remembered send back
    later(min) { const x = new DatabaseSync(db), m = JSON.parse(x.prepare('SELECT last_alert FROM subscriptions').get().last_alert); for (const k in m) if (typeof m[k] === 'number') m[k] -= min * 60000; x.prepare('UPDATE subscriptions SET last_alert = ?').run(JSON.stringify(m)); x.close(); },
    lines: who => existsSync(out) ? readFileSync(out, 'utf8').trim().split('\n').filter(l => l.startsWith(who + '\t')).map(l => l.slice(who.length + 1)) : [],
  };
}
const ice = { properties: { id: 'urn:ice', event: 'Special Weather Statement', headline: 'x', messageType: 'Alert', ends: new Date(Date.now() + 5 * 3600e3).toISOString(), description: ICE } };
test('the lodge night: cold first, gusts later, black ice throughout', opts, async () => {
  const w = world(), cold = { temp: -1, gust: 10 }, both = { temp: -1, gust: 40 }, aiText = 'Black Ice Advisory until 09:00.';
  await w.scan({ alerts: [ice], wx: cold, aiText });
  assert.equal(w.lines('scan').length, 1);
  assert.match(w.lines('scan')[0], /^🧊 Black ice \+ 1 more · Lodge\t/); assert.doesNotMatch(w.lines('scan')[0], /Advisory|weather alerts/); assert.match(w.lines('scan')[0], /Black ice · Special Weather Statement/);
  w.later(60); await w.scan({ alerts: [ice], wx: both, aiText });   // gusts are new: they lead, the statement is only named
  assert.equal(w.lines('scan').length, 2); assert.match(w.lines('scan')[1], /^🌬️ Wind Gusts \+ 2 more · Lodge/);
  assert.match(w.lines('facts')[1], /already sent earlier/); assert.doesNotMatch(w.lines('facts')[1], /bridges/);
  for (let i = 0; i < 2; i++) { w.later(60); await w.scan({ alerts: [ice], wx: both, aiText }); }   // 3 h after the cold alert, 2 h after both were shown
  assert.equal(w.lines('scan').length, 2);
  w.later(61); await w.scan({ alerts: [ice], wx: both, aiText: 'Gusts 25 mph, 30°F. Black ice statement still in effect.' });
  assert.equal(w.lines('scan').length, 3); assert.match(w.lines('scan')[2], /\tGusts 25 mph/);
});
