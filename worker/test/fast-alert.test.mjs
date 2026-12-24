// v8.47: the Worker sends new priority alerts itself; the scan is the backup.
// Real SQL and real decryption, so a mock can't hide a broken claim or cipher.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createPublicKey, createECDH, verify, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import worker from '../index.js';
const require = createRequire(new URL('../../scanner/package.json', import.meta.url));
const ece = require('http_ece'), webpush = require('web-push');
let DatabaseSync; try { ({ DatabaseSync } = await import('node:sqlite')); } catch { /* Node 20 */ }
const T = (name, fn) => test(name, { skip: !DatabaseSync && 'needs node:sqlite' }, fn);

const vapid = webpush.generateVAPIDKeys();
const NOW = Date.UTC(2026, 11, 23, 21, 34, 58);
const feat = (event, etn, o = {}) => ({ properties: { id: 'urn:' + event + etn + (o.v || ''), event, headline: event + ' issued', messageType: o.type || 'Alert', ends: '2026-12-23T22:30:00Z', parameters: { VTEC: [`/O.NEW.KMOB.${o.ph || 'SV'}.${o.sg || 'W'}.${etn}.261223T2134Z-261223T2230Z/`] } } });

function setup({ devices = 1, th = {}, alerts = [], push = () => 201, env = {}, gap = 0 } = {}) {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'));
  const st = { db, alerts, push, pushes: [], dispatches: 0, clock: NOW, logs: [], keys: new Map(), nws: 0 };
  for (let i = 0; i < devices; i++) {
    const e = createECDH('prime256v1'); e.generateKeys(); const auth = randomBytes(16), ep = 'https://push.example.com/dev' + i;
    st.keys.set(ep, { e, auth });
    db.prepare('INSERT INTO subscriptions (endpoint,p256dh,auth,lat,lon,name,thresholds,code,last_alert,created) VALUES (?,?,?,?,?,?,?,?,?,?)')
      .run(ep, e.getPublicKey('base64url'), auth.toString('base64url'), 30.42, -87.21, 'Home', JSON.stringify({ tz: 'America/Chicago', locs: [{ id: 'h', lat: 30.42, lon: -87.21, name: 'Home' }], ...th }), 'c' + i, '{}', 1);
  }
  db.prepare("INSERT INTO meta VALUES ('scan_next_due', ?), ('scan_last_dispatch', ?), ('nws_seen', '{}')").run(String(NOW + 6e5), String(NOW - 3e5));
  const DB = { prepare(sql) { let a = []; const q = { bind(...x) { a = x; return q; }, async first() { return db.prepare(sql).get(...a) || null; }, async all() { return { results: db.prepare(sql).all(...a) }; }, async run() { const r = db.prepare(sql).run(...a); return { meta: { changes: r.changes } }; } }; return q; } };
  st.env = { DB, GH_DISPATCH_TOKEN: 't', SCANNER_SECRET: 's', VAPID_PUBLIC_KEY: vapid.publicKey, VAPID_PRIVATE_KEY: vapid.privateKey, VAPID_SUBJECT: 'mailto:a@b.c', ALERT_GAP_MS: gap, ...env };
  const wrap = async fn => {
    const o = { f: globalThis.fetch, D: globalThis.Date, l: console.log, w: console.warn };
    // freeze new Date() too: with only Date.now frozen, the wording ("until Wed") changed the day after
    if (!gap) globalThis.Date = class extends o.D { constructor(...a) { a.length ? super(...a) : super(st.clock); } static now() { return st.clock; } };
    console.log = console.warn = (...x) => st.logs.push(x.join(' '));
    globalThis.fetch = async (url, opt) => {
      url = String(url);
      if (url.includes('/dispatches')) { st.dispatches++; return new Response(null, { status: 204 }); }
      if (url.startsWith('https://push.example.com')) {
        const code = await st.push(url); if (code >= 400) return new Response('', { status: code });
        const k = st.keys.get(url);
        const plain = ece.decrypt(Buffer.from(opt.body), { version: 'aes128gcm', privateKey: k.e, authSecret: k.auth.toString('base64url') });
        st.pushes.push({ url, h: opt.headers, ...JSON.parse(plain.toString()) }); return new Response(null, { status: code });
      }
      st.nws++; return new Response(JSON.stringify({ features: st.alerts }));
    };
    try { return await fn(); } finally { globalThis.fetch = o.f; globalThis.Date = o.D; console.log = o.l; console.warn = o.w; }
  };
  st.tick = (min = 0) => { st.clock = NOW + min * 60000; return wrap(async () => { let p; await worker.scheduled({}, st.env, { waitUntil: x => { p = x; } }); await p; }); };
  st.wrap = wrap;
  st.raw = async (path, body, method = 'POST') => (await worker.fetch(new Request('https://x' + path, { method, headers: { 'x-scanner-secret': 's', 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) }), st.env, { waitUntil() {} })).json();
  st.call = (...a) => wrap(() => st.raw(...a));
  st.subs = async () => (await st.call('/subscriptions', null, 'GET')).subscribers;
  return st;
}
const W = feat('Severe Thunderstorm Warning', '0101'), M = 'h#nws_v:KMOB.SV.W.0101', ID = 'h#nws_urn:Severe Thunderstorm Warning0101';

T('a new warning is pushed once to every device, readable by the phone, and the scan still runs', async () => {
  const s = setup({ devices: 2, alerts: [W] }); await s.tick(0);
  assert.equal(s.pushes.length, 2); assert.equal(s.dispatches, 1);
  assert.equal(s.pushes[0].title, '⛈️ Severe Thunderstorm Warning until 04:30 PM · Home');
  assert.match(s.pushes[0].body, /issued\n🕐 In effect until 04:30 PM/);
  for (let m = 1; m < 6; m++) await s.tick(m);
  assert.equal(s.pushes.length, 2);
});
T('the signature is valid for the push service', async () => {
  const s = setup({ alerts: [W] }); await s.tick(0); const h = s.pushes[0].h, [, t, k] = h.Authorization.match(/^vapid t=([^,]+), k=(.+)$/), [a, b, c] = t.split('.');
  assert.equal(k, vapid.publicKey); assert.equal(h.Urgency, 'high');
  const raw = Buffer.from(k, 'base64url'), key = createPublicKey({ format: 'jwk', key: { kty: 'EC', crv: 'P-256', x: raw.subarray(1, 33).toString('base64url'), y: raw.subarray(33).toString('base64url') } });
  assert.ok(verify('sha256', Buffer.from(a + '.' + b), { key, dsaEncoding: 'ieee-p1363' }, Buffer.from(c, 'base64url')));
  const p = JSON.parse(Buffer.from(b, 'base64url')); assert.equal(p.aud, 'https://push.example.com'); assert.ok(p.exp * 1000 - NOW <= 24 * 3600e3);
});
T('the following scan sees it as already sent', async () => {
  const s = setup({ alerts: [W] }); await s.tick(0); const la = (await s.subs())[0].lastAlert;
  for (const k of [M, ID, 'h#__fast']) assert.equal(la[k], NOW);
});
T('a scan already running cannot send it again, nor erase the record when it finishes', async () => {
  const s = setup({ alerts: [W] }); await s.tick(0); const endpoint = 'https://push.example.com/dev0';
  assert.equal((await s.call('/claim-alert', { endpoint, op: 'claim', items: [{ m: M, idk: ID }] })).results[M], 'sent');
  await s.call('/mark-alert', { endpoint, lastAlert: {} });
  assert.equal((await s.subs())[0].lastAlert[M], NOW);
});
T('the scan got there first: the fast path stays quiet', async () => {
  const s = setup({ alerts: [W] }), b = { endpoint: 'https://push.example.com/dev0', items: [{ m: M, idk: ID }] };
  assert.equal((await s.call('/claim-alert', { ...b, op: 'claim' })).results[M], 'won');
  await s.tick(0); assert.equal(s.pushes.length, 0, 'while the scan is sending');
  await s.call('/claim-alert', { ...b, op: 'done' }); await s.tick(2); assert.equal(s.pushes.length, 0);
});
T('a failed fast push hands the alert to the scan at once', async () => {
  for (const push of [() => 500, () => { throw new Error('net'); }]) {
    const s = setup({ alerts: [W], push }); await s.tick(0); assert.equal(s.dispatches, 1);
    assert.equal((await s.subs())[0].lastAlert[M], undefined);
    assert.equal((await s.call('/claim-alert', { endpoint: 'https://push.example.com/dev0', op: 'claim', items: [{ m: M, idk: ID }] })).results[M], 'won');
  }
});
T('a sender that dies mid-way blocks nobody for more than 20 seconds', async () => {
  const s = setup(), b = { endpoint: 'https://push.example.com/dev0', op: 'claim', items: [{ m: M, idk: ID }] }, go = async sec => { s.clock = NOW + sec * 1000; return (await s.call('/claim-alert', b)).results[M]; };
  assert.equal(await go(0), 'won'); assert.equal(await go(10), 'busy'); assert.equal(await go(21), 'won'); assert.equal(await go(22), 'busy');
});
T('two claims at the same moment: exactly one wins', async () => {
  const s = setup(), b = { endpoint: 'https://push.example.com/dev0', op: 'claim', items: [{ m: M, idk: ID }] };
  const r = await s.wrap(() => Promise.all([1, 2, 3, 4].map(() => s.raw('/claim-alert', b)))); assert.deepEqual(r.map(x => x.results[M]).sort(), ['busy', 'busy', 'busy', 'won']);
});
T('settings: NWS alerts off, updates, cancellations and other alerts stay quiet', async () => {
  const off = setup({ alerts: [W], th: { nws: { on: false } } }); await off.tick(0); assert.equal(off.pushes.length, 0);
  const s = setup({ alerts: [W] }); await s.tick(0); s.alerts = [feat('Severe Thunderstorm Warning', '0101', { v: 'b' })]; await s.tick(2); assert.equal(s.pushes.length, 1);
  s.alerts = [feat('Flood Watch', '0009', { ph: 'FA', sg: 'A' }), feat('Tornado Warning', '0044', { ph: 'TO', type: 'Cancel' })]; await s.tick(4); assert.equal(s.pushes.length, 1);
});
T('two at once: one push, tornado first', async () => {
  const s = setup({ alerts: [W, feat('Tornado Warning', '0044', { ph: 'TO' })] }); await s.tick(0);
  assert.equal(s.pushes.length, 1); assert.match(s.pushes[0].title, /^🌪️ Tornado Warning until 04:30 PM · 2 alerts · Home$/); assert.match(s.pushes[0].body, /Severe Thunderstorm Warning/);
});
T('a scan sent a minute ago delays the next scan, not the alert', async () => {
  const s = setup({ alerts: [W] }); s.db.prepare("UPDATE meta SET value=? WHERE key='scan_last_dispatch'").run(String(NOW - 20000));
  await s.tick(0); assert.equal(s.pushes.length, 1); assert.equal(s.dispatches, 0); await s.tick(1); await s.tick(2); assert.equal(s.dispatches, 1); assert.equal(s.pushes.length, 1);
});
T('it checks twice a minute, and catches what appears in between', async () => {
  const s = setup({ gap: 60 }); setTimeout(() => { s.alerts = [W]; }, 25); await s.tick(0); assert.equal(s.nws, 2); assert.equal(s.pushes.length, 1);
});
T('without push keys, everything works as before', async () => {
  const s = setup({ alerts: [W], env: { VAPID_PRIVATE_KEY: '' } }); await s.tick(0); assert.equal(s.pushes.length, 0); assert.equal(s.dispatches, 1);
  const w = await s.call('/alert-watch', null, 'GET'); assert.equal(w.fastPush, false);
});
T('the test button uses the same path, once a minute, with the scan as fallback', async () => {
  const s = setup(), b = { endpoint: 'https://push.example.com/dev0' };
  assert.equal((await s.call('/test', b)).sent, true); assert.equal((await s.call('/test', b)).throttled, true); assert.equal(s.pushes.length, 1); assert.equal((await s.subs())[0].testRequested, 0);
  const f = setup({ push: () => 500 }); await f.call('/test', b); assert.ok((await f.subs())[0].testRequested);
});
T('claims need the secret, and nothing private reaches the logs or the status page', async () => {
  const s = setup({ alerts: [W] }); await s.tick(0); const st = JSON.stringify(await s.call('/alert-watch', null, 'GET'));
  assert.doesNotMatch(s.logs.join() + st, /push\.example|30\.4|87\.2|Home/); assert.ok(!(s.logs.join() + st).includes(vapid.privateKey));
  const r = await worker.fetch(new Request('https://x/claim-alert', { method: 'POST', body: '{}' }), s.env, {}); assert.equal(r.status, 401);
});
