// v8.70: tapping a strike shows its time, age, place and the nearest radar rain.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../js/radar.js', import.meta.url), 'utf8');
const a = src.indexOf('const LTG_RAIN_DBZ'), b = src.indexOf('// what a tap at this screen point');
const hav = (a1, o1, a2, o2) => Math.hypot((a2 - a1) * 69, (o2 - o1) * 69 * Math.cos(a1 * Math.PI / 180));
const now = Date.UTC(2026, 11, 26, 21, 19);
const make = extra => {
  const S = { lat: 34.6, lon: -83.5, scanRadius: 200, _rawScanPts: [], _lastRadarCoverage: { lat: 34.6, lon: -83.5, at: now - 60000, failed: 0 }, ...extra };
  return new Function('S', 'haversine', 'bearingDeg', 'fmtClock', '_dirWithDegrees', src.slice(a, b) + '; return { ltgRainNear, strikePopupHtml, _ltgAgo };')(
    S, hav, () => 299, d => d.toISOString().slice(11, 19), n => 'WNW (' + n + '°)');
};
const at = [35.3, -85.2];

test('a strike with no rain near it, inside full coverage, says so', () => {
  const m = make();
  assert.deepEqual(m.ltgRainNear(...at, now), { none: true });
  const h = m.strikePopupHtml(...at, [{ t: now - 8 * 60000 }], false, now);
  assert.match(h, /21:11:00/); assert.match(h, /8 min ago/); assert.match(h, /WNW \(299°\)/);
  assert.match(h, /none within 25 mi/); assert.match(h, /detection error/); assert.match(h, /WarPulse Lightning API/);
});
test('rain near the strike is measured from the strike', () => {
  const m = make({ _rawScanPts: [{ lat: 35.3 + 10 / 69, lng: -85.2, dbz: 35 }, { lat: 35.3, lng: -85.2, dbz: 12 }] });
  assert.ok(Math.abs(m.ltgRainNear(...at, now).mi - 10) < 0.1);
  assert.doesNotMatch(m.strikePopupHtml(...at, [{ t: now }], false, now), /detection error/);
});
test('never claims no rain without full, fresh coverage', () => {
  assert.equal(make({ scanRadius: 80 }).ltgRainNear(...at, now), null);
  assert.equal(make({ _lastRadarCoverage: { lat: 34.6, lon: -83.5, at: now - 60000, failed: 2 } }).ltgRainNear(...at, now), null);
  assert.equal(make({ _lastRadarCoverage: { lat: 34.6, lon: -83.5, at: now - 40 * 60000, failed: 0 } }).ltgRainNear(...at, now), null);
  assert.equal(make({ _lastRadarCoverage: null }).ltgRainNear(...at, now), null);
});
test('the far grid extends the coverage, unless it is partial', () => {
  const far = p => make({ scanRadius: 80, _hexFar: { lat: 34.6, lon: -83.5, range: 300, at: now, partial: p, cells: new Map() } });
  assert.deepEqual(far(false).ltgRainNear(...at, now), { none: true });
  assert.equal(far(true).ltgRainNear(...at, now), null);
});
test('type is shown only when the feed gives a real one', () => {
  const m = make(), h = type => m.strikePopupHtml(...at, [{ t: now, type }], false, now);
  for (const t of ['null', null, undefined, '', 'unknown']) assert.doesNotMatch(h(t), />Type</);
  assert.match(h('CG'), /cloud to ground/); assert.match(h('IC'), /inside the cloud/);
});
test('several strikes in one spot show the count, latest and earliest', () => {
  const h = make().strikePopupHtml(...at, [{ t: now - 600000 }, { t: now - 30000 }], true, now);
  assert.match(h, /2 strikes here/); assert.match(h, /30 sec ago/); assert.match(h, /Earliest/); assert.match(h, /underneath/);
});
