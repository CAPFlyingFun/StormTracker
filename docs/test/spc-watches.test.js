// v8.42: SPC's own watch file is gone; the list now comes from the NWS alerts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.netTimeout = ms => AbortSignal.timeout(ms);   // v8.76: net.js
const src = readFileSync(new URL('../js/storms.js', import.meta.url), 'utf8');
const a = src.indexOf('function parseNwsWatches'), b = src.indexOf('async function _fetchSPCReports');
const NOW = Date.now(), end = h => new Date(NOW + h * 3600e3).toISOString();
const f = (wfo, ph, n, h, ugc, act = 'CON') => ({ properties: { ends: end(h), geocode: { UGC: ugc }, parameters: { VTEC: [`/O.${act}.${wfo}.${ph}.A.${n}.000000T0000Z-261224T0000Z/`] } } });
function app(S, reply) {
  const _spcData = { watches: null };
  return { _spcData, ...new Function('S', '_spcData', 'fetch', '_isPointInSpcWatch', 'console', src.slice(a, b) + ';return{parseNwsWatches,userInSpcWatch,_fetchSPCWatches}')(S, _spcData, async () => reply.f(), () => false, { log() {} }) };
}
const list = [f('KTAE', 'TO', '0741', 3, ['FLC005', 'GAC087']), f('KMOB', 'TO', '0741', 5, ['FLC033', 'GMZ650']), f('KOHX', 'SV', '0743', 2, ['TNC037']), f('KHUN', 'TO', '0740', 2, ['ALC089'], 'CAN'), f('KHUN', 'TO', '0739', -1, ['ALC089'])];

test('one entry per watch, tornado first, latest end time, states joined', () => {
  const w = app({}, {}).parseNwsWatches(list, NOW);
  assert.deepEqual(w.map(x => [x.type, x.number, x.states]), [['tornado', '741', 'FL, GA, Gulf waters'], ['severe', '743', 'TN']]);
  assert.equal(w[0].expTime, Date.parse(end(5)));
});
test('"your area" comes from your own alerts', () => {
  const t = app({ alerts: [f('KMOB', 'TO', '0741', 5, [])] }, {});
  assert.deepEqual(t.parseNwsWatches(list, NOW).map(t.userInSpcWatch), [true, false]);
});
test('a failure is unknown, and keeps a watch still in effect', async () => {
  const r = { f: () => new Response('', { status: 404 }) }, t = app({}, r);
  await t._fetchSPCWatches(); assert.equal(t._spcData.watches, null); assert.equal(t._spcData.watchesFailed, true);
  r.f = () => new Response(JSON.stringify({ features: list })); await t._fetchSPCWatches(); assert.equal(t._spcData.watches.length, 2); assert.equal(t._spcData.watchesFailed, false);
  r.f = () => { throw new Error('down'); }; await t._fetchSPCWatches(); assert.equal(t._spcData.watches.length, 2);
  r.f = () => new Response('{"features":[]}'); await t._fetchSPCWatches(); assert.deepEqual(t._spcData.watches, []);
});
