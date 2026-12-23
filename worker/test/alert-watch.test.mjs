// v8.42: one-minute check for new official alerts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import worker from '../index.js';

const NOW = Date.UTC(2026, 11, 23, 17, 6);
const feat = (event, etn, id = 'urn:' + event + etn, phen = 'TO', sig = 'A') => ({ properties: { id, event, ends: '2026-12-24T00:00:00Z', parameters: { VTEC: [`/O.NEW.KMOB.${phen}.${sig}.${etn}.261223T1705Z-261224T0000Z/`] } } });
const flood = feat('Flood Watch', '0009', 'urn:fw', 'FA');

function setup({ subs = [{ lat: 30.42, lon: -87.21, thresholds: '{}' }], meta = {}, alerts = () => [], dispatchStatus = 204 } = {}) {
  const rows = new Map(Object.entries({ scan_next_due: String(NOW + 10 * 60000), scan_last_dispatch: String(NOW - 5 * 60000), scan_cadence_min: '15', ...meta }));
  const st = { rows, dispatches: 0, nws: [], alerts, dispatchStatus, clock: NOW, logs: [] };
  const DB = { prepare(sql) {
    let a = [];
    const q = { bind(...x) { a = x; return q; },
      async first() { return rows.has(a[0]) ? { value: rows.get(a[0]) } : null; },
      async all() { return { results: subs }; },
      async run() { if (/^INSERT/.test(sql)) rows.set(a[0], a[1]); return {}; } };
    return q;
  } };
  st.env = { DB, GH_DISPATCH_TOKEN: 't', ALERT_GAP_MS: 0 };
  st.tick = async (min = 0) => {
    st.clock = NOW + min * 60000;
    const o = { f: globalThis.fetch, n: Date.now, l: console.log, w: console.warn };
    Date.now = () => st.clock; console.log = console.warn = (...x) => st.logs.push(x.join(' '));
    globalThis.fetch = async url => {
      if (String(url).includes('/dispatches')) { if (st.dispatchStatus === 204) st.dispatches++; return new Response(null, { status: st.dispatchStatus }); }
      st.nws.push(String(url));
      const r = st.alerts(String(url));
      return r instanceof Response ? r : new Response(JSON.stringify({ features: r }));
    };
    let p; try { await worker.scheduled({}, st.env, { waitUntil: x => { p = x; } }); await p; }
    finally { globalThis.fetch = o.f; Date.now = o.n; console.log = o.l; console.warn = o.w; }
  };
  return st;
}

test('the first run records what is active; a new Tornado Watch dispatches once', async () => {
  let list = [flood];
  const s = setup({ alerts: () => list });
  await s.tick(0); assert.equal(s.dispatches, 0);
  list = [flood, feat('Tornado Watch', '0741')];
  await s.tick(1); assert.equal(s.dispatches, 1);
  assert.equal(s.rows.get('scan_cadence_min'), '5');
  await s.tick(3); assert.equal(s.dispatches, 1);
});
test('an update to the same watch (new id, same VTEC) is not new', async () => {
  let list = [];
  const s = setup({ alerts: () => list });
  await s.tick(0); list = [feat('Tornado Watch', '0741', 'a')]; await s.tick(1);
  list = [feat('Tornado Watch', '0741', 'b')]; await s.tick(3);
  assert.equal(s.dispatches, 1);
  list = [feat('Tornado Watch', '0742', 'c')]; await s.tick(5);
  assert.equal(s.dispatches, 2, 'a different watch number is new');
});
test('ordinary alerts do not dispatch', async () => {
  let list = [];
  const s = setup({ alerts: () => list });
  await s.tick(0); list = [flood, feat('High Surf Advisory', '0002', 'x', 'SU', 'Y')]; await s.tick(1);
  assert.equal(s.dispatches, 0);
});
test('a scan still running is not cancelled: the alert goes out the next minute', async () => {
  let list = [];
  const s = setup({ alerts: () => list, meta: { nws_seen: '{}', scan_last_dispatch: String(NOW - 20000) } });
  list = [feat('Tornado Warning', '0001', 'w', 'TO', 'W')];
  await s.tick(0); assert.equal(s.dispatches, 0);
  await s.tick(1); assert.equal(s.dispatches, 1);
});
test('a failed dispatch is retried, and an NWS outage changes nothing', async () => {
  let list = [feat('Tornado Watch', '0741')];
  const s = setup({ alerts: () => list, meta: { nws_seen: '{}' }, dispatchStatus: 403 });
  await s.tick(0); assert.equal(s.dispatches, 0);
  s.dispatchStatus = 204; await s.tick(1); assert.equal(s.dispatches, 1);
  list = new Response('', { status: 503 }); await s.tick(3);
  assert.equal(JSON.parse(s.rows.get('nws_watch')).ok, false);
  list = [feat('Tornado Watch', '0741')]; await s.tick(4); assert.equal(s.dispatches, 1);
});
test('regular scans keep a true 5-minute spacing with a one-minute timer', async () => {
  const s = setup({ meta: { scan_cadence_min: '5', scan_next_due: '0', scan_last_dispatch: '0' } });
  for (let m = 0; m <= 15; m++) await s.tick(m);
  assert.equal(s.dispatches, 4, 'minutes 0, 5, 10, 15');
});
test('every saved place is checked once, and NWS alerts turned off is respected', async () => {
  const locs = [{ id: 'a', lat: 30.42, lon: -87.21 }, { id: 'b', lat: 34.61, lon: -83.52 }];
  const s = setup({ subs: [{ lat: 1, lon: 1, thresholds: JSON.stringify({ locs }) }, { lat: 1, lon: 1, thresholds: JSON.stringify({ locs }) }, { lat: 40, lon: -100, thresholds: '{"nws":{"on":false}}' }] });
  await s.tick(0); assert.equal(s.nws.length, 2);
});
test('no coordinates in the logs, the stored state or the status page', async () => {
  let list = [];
  const s = setup({ alerts: () => list });
  await s.tick(0); list = [feat('Tornado Watch', '0741')]; await s.tick(1);
  const r = await worker.fetch(new Request('https://x/alert-watch'), s.env, {});
  const text = s.logs.join() + [...s.rows.values()].join() + await r.text();
  assert.doesNotMatch(text, /30\.4|87\.2/);
});
test('the worker and the scanner agree on the priority events', async () => {
  const { PRIORITY_EVENTS } = await import('../../scanner/nearby.js');
  const src = readFileSync(new URL('../index.js', import.meta.url), 'utf8');
  const m = src.match(/const PRIORITY_EVENTS = (\[[\s\S]*?\]);/);
  assert.deepEqual(new Function('return ' + m[1])(), PRIORITY_EVENTS);
});
