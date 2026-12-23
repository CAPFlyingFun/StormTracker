// v8.41: alert bar order. Dec 23: Tornado Watch 741 sat behind four older alerts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../js/radar.js', import.meta.url), 'utf8');
const a = src.indexOf('const _TICKER_HAZARDS'), b = src.indexOf("if(typeof window!=='undefined')Object.assign(window,{activeHazardAlert");
const mk = S => new Function('S', '_xtrkTier', 'stormArrivalMs', 'fmtClockShort', 'degToDir', src.slice(a, b) + ';return{sortAlertsForTicker,closeInboundCell,_tickerCellLine,activeHazardAlert}')(S, m => ({ eta: m <= 1.5 ? 'live' : m <= 6 ? 'fixed' : 'none' }), () => null, () => '11:31', () => 'SW');
const m = mk({});
const now = Date.UTC(2026, 11, 23, 17, 10);
const al = (event, ends = '2026-12-24T18:00:00Z') => ({ properties: { event, ends } });
const names = l => l.map(x => x.properties.event);
const brief = { classification: 'direct', perpMissMi: 1, etaMin: 20, movSpdMph: 53 };
const cell = (o = {}) => ({ dbz: 50, distance: 15, bearing: 230, _b: { ...brief, ...(o.b || {}) }, ...o });
const pick = l => m.closeInboundCell(l, s => s._b);

test('the Dec 23 list leads with the Tornado Watch', () => {
  assert.deepEqual(names(m.sortAlertsForTicker([al('Flood Watch'), al('Rip Current Statement'), al('High Surf Advisory'), al('Flood Advisory'), al('Tornado Watch')], now)),
    ['Tornado Watch', 'Flood Watch', 'High Surf Advisory', 'Flood Advisory', 'Rip Current Statement']);
});
test('warnings lead watches, unlisted ones lead advisories, expired go last', () => {
  assert.deepEqual(names(m.sortAlertsForTicker([al('Tornado Warning', '2026-12-23T17:00:00Z'), al('Wind Advisory'), al('Winter Storm Watch'), al('High Wind Warning'), al('Tornado Watch'), al('Flash Flood Warning')], now)),
    ['Flash Flood Warning', 'Tornado Watch', 'High Wind Warning', 'Winter Storm Watch', 'Wind Advisory', 'Tornado Warning']);
});
test('a cell needs 45+ dBZ, 20 mi or less, and to be inbound', () => {
  assert.ok(pick([cell({ dbz: 45, distance: 20 })]));
  assert.equal(pick([cell({ dbz: 44 })]), null);
  assert.equal(pick([cell({ distance: 20.1 })]), null);
  assert.equal(pick([cell({ b: { classification: 'moving_away' } })]), null);
  assert.equal(pick([cell({ b: { perpMissMi: 7 } })]), null);
  assert.equal(pick([cell({ b: { classification: 'unknown' } })]), null);
  assert.equal(pick(undefined), null);
});
test('the soonest cell is chosen, and missing ETAs do not break the sort', () => {
  assert.equal(pick([cell({ dbz: 60, b: { etaMin: 25 } }), cell({ dbz: 47, b: { etaMin: 9 } })]).storm.dbz, 47);
  assert.equal(pick([cell({ dbz: 47, b: { etaMin: null } }), cell({ dbz: 60, b: { etaMin: null } })]).storm.dbz, 60);
});
test('the cell line reads correctly', () => {
  const t = m._tickerCellLine({ storm: cell(), brief }).replace(/<[^>]+>/g, '');
  assert.match(t, /Strong storm \(50 dBZ\) 15 mi SW of you, heading for you at 53 mph\. ETA/);
});
test('the bar puts the cell first except behind a Tornado Warning', () => {
  assert.match(src, /nwsMsgs\.splice\(activeHazardAlert\(S\.alerts\)==='Tornado Warning'\?1:0,0,_tickerCellLine\(_cell\)\)/);
});
