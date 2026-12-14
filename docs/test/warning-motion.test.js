// v7.97: NWS eventMotionDescription parsing and the nearby-line selection.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../js/storms.js', import.meta.url), 'utf8');
const slice = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return src.slice(i, j); };
const hav = (a, b, c, d) => { const R = 3958.8, r = Math.PI / 180; const x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
function ctx(S) {
  const c = vm.createContext({ Date, Math, Number, S, haversine: hav, isNWSCoverage: () => true });
  vm.runInContext(slice('function _blendDir(', 'function _aloftMv(') + slice('function parseWarningMotion(', 'function _warnStormPoint(') + slice('const _WM_EVENTS', 'function lineMotionBest('), c);
  return c;
}
const alert = (emd, event = 'Special Marine Warning') => ({ properties: { event, senderName: 'NWS New Orleans LA', parameters: { eventMotionDescription: [emd] } } });

test('parses the api.weather.gov form (Grand Isle line, Dec 13)', () => {
  const m = ctx({}).parseWarningMotion(alert('2026-12-13T05:03:00-00:00...storm...306DEG...29KT...29.11,-89.8 28.92,-89.91 28.77,-89.99'));
  assert.equal(m.fromDeg, 306);
  assert.equal(m.toDeg, 126);
  assert.equal(m.kt, 29);
  assert.equal(m.mph, 33);
  assert.equal(m.points.length, 3);
  assert.equal(m.isLine, true);
  assert.equal(m.t, Date.parse('2026-12-13T05:03:00Z'));
  assert.equal(m.office, 'New Orleans LA');
});

test('a single point is one storm, not a line; the coded form still parses', () => {
  const one = ctx({}).parseWarningMotion(alert('2026-12-13T05:04:00-00:00...storm...292DEG...8KT...28.72,-90.65'));
  assert.equal(one.isLine, false);
  const coded = ctx({}).parseWarningMotion(alert('2026-12-13T05:03:00-00:00...storm...261DEG...26KT...3429 9829'));
  assert.equal(coded.points[0].lat, 34.29);
  assert.equal(coded.points[0].lon, -98.29);
});

test('v8.10: owner example — radar 60°, NWS 65° reads 63°', () => {
  const c = ctx({});
  const r = c.nwsMotionBlend({ direction: 60, speed: 30 }, [{ toDeg: 65, mph: 35, ageMin: 10, distMi: 20 }]);
  assert.equal(r.direction, 63);
  assert.equal(r.speed, 33);
  assert.equal(r.share, 0.6);
});

test('v8.10: weights fade with age (30-60 min) and distance (25-50 mi); none beyond', () => {
  const c = ctx({});
  assert.equal(c.nwsBlendWeight(10, 10), 1);
  assert.equal(c.nwsBlendWeight(45, 10), 0.5);
  assert.equal(c.nwsBlendWeight(10, 37.5), 0.5);
  assert.equal(c.nwsBlendWeight(70, 10), 0);
  assert.equal(c.nwsBlendWeight(10, 60), 0);
  assert.equal(c.nwsMotionBlend({ direction: 60, speed: 30 }, [{ toDeg: 120, mph: 30, ageMin: 10, distMi: 80 }]), null);
});

test('v8.10: directions near north average the short way round', () => {
  const r = ctx({}).nwsMotionBlend({ direction: 350, speed: 20 }, [{ toDeg: 10, mph: 20, ageMin: 5, distMi: 5 }]);
  assert.equal(r.direction, 2);
});

test('v8.10: nearby statements: lines and single storms are kept apart; far and stale ones still listed but weigh 0', () => {
  const now = Date.now();
  const mk = (t, pts) => ({ t, toDeg: 90, mph: 35, isLine: pts.length > 1, points: pts, event: 'Special Marine Warning', office: 'Mobile AL' });
  const S = { lat: 30.42, lon: -87.22, _warnMotions: [mk(now - 5 * 60000, [{ lat: 30.48, lon: -88.02 }]), mk(now - 5 * 60000, [{ lat: 30.3, lon: -87.5 }, { lat: 30.2, lon: -87.6 }])] };
  const c = ctx(S);
  assert.equal(c._nwsNearby(false).length, 1);
  assert.equal(c._nwsNearby(true).length, 1);
  const single = c._nwsNearby(false)[0];
  assert.ok(single.distMi > 45 && single.distMi < 50, String(single.distMi));   // Middle Bay Light, today's warning
});

test('v8.10: CELLS: a single-storm statement nudges the motion in Auto, not when pinned', () => {
  const a = src.indexOf('// v8.10: single-storm warnings'), b = src.indexOf('function _getSteeringMvBase(', a);
  const run = (mode, base, near) => {
    const c = vm.createContext({ Math, getMotionSource: () => mode, _getSteeringMvBase: () => base, _nwsNearby: () => near });
    vm.runInContext(slice('function _blendDir(', 'function _aloftMv(') + slice('const NWS_BLEND_MAX_MI', 'function _nwsNearby(') + src.slice(a, b), c);
    return c.getSteeringMv();
  };
  const near = [{ toDeg: 87, mph: 35, ageMin: 5, distMi: 38, event: 'Special Marine Warning' }];   // today, 1:13 PM
  const r = run('auto', { direction: 54, speed: 50, source: 'aloft' }, near);
  // 38 mi away: half strength, so NWS gets ~29% here
  assert.equal(r.direction, 63);
  assert.equal(r.speed, 46);
  assert.equal(r.nws.share, 0.29);
  assert.equal(r.source, 'aloft');
  assert.ok(r.nws);
  assert.equal(run('aloft', { direction: 54, speed: 50, source: 'aloft' }, near).direction, 54);
  assert.equal(run('auto', null, near).source, 'nws');
});
