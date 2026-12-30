// v8.42: Dec 23, one failed NWS request during a Tornado Watch read as "No Active NWS Alerts".
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.netTimeout = ms => AbortSignal.timeout(ms);   // v8.76: net.js
const src = readFileSync(new URL('../js/alerts.js', import.meta.url), 'utf8');
const a = src.indexOf("let _alertsTtl="), b = src.indexOf('setInterval(()=>{refreshNwsAlerts()');
const watch = { properties: { event: 'Tornado Watch', ends: new Date(Date.now() + 3600e3).toISOString() } };
const old = { properties: { event: 'Flood Watch', ends: new Date(Date.now() - 1000).toISOString() } };
function app(reply) {
  const S = { lat: 30.42, lon: -87.21, _locReqId: 1, alerts: [] }, h = { reply };
  const doc = { hidden: false };
  const api = new Function('S', 'fetch', 'isNWSCoverage', 'document', 'console', 'updateAlertBadge', '_extractFloodAlerts', 'renderAlerts', 'fetchSPCData',
    src.slice(a, b) + ';return{loadNwsAlerts,nwsAlertsUnknown,refreshNwsAlerts,age:ms=>{_alertsTtl.ts-=ms}}')(
    S, async () => { h.calls = (h.calls || 0) + 1; return h.reply(); }, () => true, doc, { warn() {} }, () => {}, () => {}, () => {}, async () => {});
  return { S, h, ...api, doc };
}
const ok = (...f) => () => new Response(JSON.stringify({ features: f }));
const down = () => new Response('{"title":"Service Unavailable"}', { status: 503 });

test('unknown until loaded, then known', async () => {
  const t = app(ok()); assert.equal(t.nwsAlertsUnknown(), true);
  await t.loadNwsAlerts(1, 'p'); assert.equal(t.nwsAlertsUnknown(), false); assert.deepEqual(t.S.alerts, []);
});
test('a 503, a network error or a strange answer is a failure, not "no alerts"', async () => {
  for (const r of [down, () => { throw new Error('x'); }, () => new Response('{}')]) {
    const t = app(r); await t.loadNwsAlerts(1, 'p');
    assert.equal(t.S.alertsState, 'failed'); assert.equal(t.nwsAlertsUnknown(), true);
  }
});
test('the Tornado Watch stays through a failure; an expired alert does not', async () => {
  const t = app(ok(watch, old)); await t.loadNwsAlerts(1, 'p');
  t.h.reply = down; await t.loadNwsAlerts(1, 'p');
  assert.deepEqual(t.S.alerts.map(x => x.properties.event), ['Tornado Watch']);
});
test("another place's alerts are never kept", async () => {
  const t = app(ok(watch)); await t.loadNwsAlerts(1, 'p');
  t.h.reply = down; await t.loadNwsAlerts(1, 'q'); assert.deepEqual(t.S.alerts, []);
});
test('retries after a minute when failed, after 5 when fine, never while hidden', async () => {
  const t = app(down); await t.refreshNwsAlerts(); assert.equal(t.h.calls, 1);
  await t.refreshNwsAlerts(); assert.equal(t.h.calls, 1);
  t.h.reply = ok(watch); t.age(60000); await t.refreshNwsAlerts(); assert.equal(t.h.calls, 2); assert.equal(t.S.alertsState, 'ok');
  t.age(60000); await t.refreshNwsAlerts(); assert.equal(t.h.calls, 2);
  t.age(240000); t.doc.hidden = true; await t.refreshNwsAlerts(); assert.equal(t.h.calls, 2);
  t.doc.hidden = false; await t.refreshNwsAlerts(); assert.equal(t.h.calls, 3);
});
test('the green box and the all-clear wording need known alerts', () => {
  assert.ok(src.indexOf('else if(nwsAlertsUnknown())') < src.indexOf('No Active NWS Alerts</span>'));
  const r = readFileSync(new URL('../js/radar.js', import.meta.url), 'utf8');
  assert.match(r, /_hzQ=activeHazardAlert\(S\.alerts\)\|\|_unk;/);
});
test('the Alerts badge shows "?" when nothing could be loaded', () => {
  const c = src.indexOf('function updateAlertBadge'), d = src.indexOf('const _defaultAlertSecOrder');
  const show = (state, n) => { const el = { style: {} }; new Function('S', 'document', 'nwsAlertsUnknown', src.slice(c, d) + ';updateAlertBadge()')({ alerts: Array(n).fill({}), alertsState: state }, { getElementById: () => el }, () => state !== 'ok'); return String(el.textContent); };
  assert.equal(show('failed', 0), '?'); assert.equal(show('failed', 2), '2'); assert.equal(show('ok', 0), '0');
});
