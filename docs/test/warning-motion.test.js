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
  vm.runInContext(slice('function parseWarningMotion(', 'function _warnStormPoint(') + slice('const _WM_EVENTS', 'function lineMotionBest('), c);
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

test('the nearest recent LINE within 100 mi is chosen; stale, distant and single-storm ones are not', () => {
  const now = Date.now();
  const mk = (t, pts, mph = 33) => ({ t, toDeg: 126, mph, isLine: pts.length > 1, points: pts, office: 'X' });
  const S = { lat: 29.24, lon: -89.99, _warnMotions: [
    mk(now - 90 * 60000, [{ lat: 29.1, lon: -89.8 }, { lat: 28.9, lon: -89.9 }]),          // stale
    mk(now - 10 * 60000, [{ lat: 29.0, lon: -89.9 }]),                                       // single storm
    mk(now - 10 * 60000, [{ lat: 33.0, lon: -85.0 }, { lat: 33.5, lon: -84.5 }]),            // far
    mk(now - 12 * 60000, [{ lat: 29.11, lon: -89.8 }, { lat: 28.92, lon: -89.91 }], 33),     // the one
  ] };
  const best = ctx(S)._lineFromWarnings();
  assert.ok(best);
  assert.equal(best.wm.points[0].lat, 29.11);
  assert.ok(best.d < 15, String(best.d));
});
