import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { strongCellNear, stormAlertNear, milesToGeometry, ringPoints, isStormAlert, vtecKey, alertRank } from '../nearby.js';
const box = (la, lo, d = 0.1) => ({ type: 'Polygon', coordinates: [[[lo - d, la - d], [lo + d, la - d], [lo + d, la + d], [lo - d, la + d], [lo - d, la - d]]] });

test('48 dBZ within 50 miles', () => {
  assert.equal(strongCellNear([{ dbz: 48, distance: 50 }]), true);
  assert.equal(strongCellNear([{ dbz: 47, distance: 5 }, { dbz: 60, distance: 51 }]), false);
});
test('distance to a warning polygon', () => {
  assert.equal(milesToGeometry(30, -87, box(30, -87)), 0);
  assert.ok(Math.abs(milesToGeometry(30, -87, box(30.6, -87)) - 34.5) < 0.2);
  assert.equal(milesToGeometry(30, -87, null), Infinity);
  for (const p of ringPoints(30, -87)) assert.ok(Math.abs(Math.hypot((p.lat - 30) * 69, (p.lon + 87) * 69.17 * Math.cos(Math.PI / 6)) - 50) < 0.1);
});
test('storm watches and warnings count; other alerts do not', () => {
  for (const e of ['Tornado Watch', 'Flood Watch', 'Special Marine Warning', 'Flash Flood Warning']) assert.ok(isStormAlert(e), e);
  for (const e of ['Flood Advisory', 'High Surf Advisory', 'Winter Storm Watch', 'Red Flag Warning', 'Special Weather Statement']) assert.ok(!isStormAlert(e), e);
});
test('found at the point, by polygon, or on the 50-mile ring; quiet otherwise', async () => {
  const none = async () => [];
  assert.equal(await stormAlertNear(30, -87, [{ event: 'Flood Watch' }], none), true);
  assert.equal(await stormAlertNear(30, -87, [], none), false);
  const warn = la => async q => (q.startsWith('event=') ? [{ geometry: box(la, -87), properties: { event: 'Tornado Warning' } }] : []);
  assert.equal(await stormAlertNear(30, -87, [], warn(30.7)), true);
  assert.equal(await stormAlertNear(30, -87, [], warn(31.2)), false);
  let n = 0;
  assert.equal(await stormAlertNear(30, -87, [], async q => (q.startsWith('point=') && ++n === 3 ? [{ properties: { event: 'Tornado Watch' } }] : [])), true);
  assert.equal(await stormAlertNear(30, -87, [], async () => { throw new Error('down'); }), false);
});
test('the VTEC key survives updates, and a Tornado Watch ranks over a Flood Watch', () => {
  const p = a => ({ parameters: { VTEC: [`/O.${a}.KMOB.TO.A.0741.261223T1705Z-261224T0000Z/`] } });
  assert.equal(vtecKey(p('NEW')), 'KMOB.TO.A.0741'); assert.equal(vtecKey(p('CON')), vtecKey(p('NEW')));
  assert.equal(vtecKey({}), null);
  assert.ok(alertRank('Tornado Watch') < alertRank('Flood Watch'));
});
test('a new priority watch skips the 45-minute hold; one already sent does not', () => {
  const src = readFileSync(new URL('../scan.js', import.meta.url), 'utf8');
  const a = src.indexOf('const vk = i =>'), b = src.indexOf('const claims =');
  const hard = (due, last) => new Function('dueItems', 'lastAlert', 'ns', 'isPriorityAlert', src.slice(a, b) + ';return dueItems.some(newPriority)')(due, last, 'h#', e => e === 'Tornado Watch');
  const it = { kind: 'nws', cat: 'nws-watch', label: 'Tornado Watch', vkey: 'K1', cks: ['nws_a'] };
  assert.equal(hard([it], {}), true);
  assert.equal(hard([it], { 'h#nws_a': 1 }), false, 'sent before this update');
  assert.equal(hard([it], { 'h#nws_v:K1': 1 }), false, 'updated watch, new id');
  assert.equal(hard([{ ...it, label: 'Flood Watch' }], {}), false);
});
