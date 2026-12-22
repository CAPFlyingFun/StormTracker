// v8.35: official outlooks (SPC, WPC, NWS HWO) at the user's point.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { spcRiskAt, spcProbAt, wpcRiskFrom, hwoBody, outlooksHtml, _olCovers } = require('../js/outlooks.js');

const sq = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]];
const lodge = { lat: 34.607, lon: -83.506 };

test('the highest SPC category covering the point wins; general thunder is not a risk', () => {
  const g = { features: [
    { properties: { LABEL: 'TSTM', VALID: '202612231200', EXPIRE: '202612241200' }, geometry: { type: 'Polygon', coordinates: [sq(-90, 30, -75, 40)] } },
    { properties: { LABEL: 'MRGL', VALID: '202612231200', EXPIRE: '202612241200', ISSUE: '202612210730' }, geometry: { type: 'Polygon', coordinates: [sq(-86, 33, -82, 36)] } },
    { properties: { LABEL: 'SLGT', VALID: '202612231200', EXPIRE: '202612241200' }, geometry: { type: 'Polygon', coordinates: [sq(-89, 30, -86, 33)] } } ] };
  const r = spcRiskAt(g, lodge.lat, lodge.lon);
  assert.equal(r.name, 'Marginal');
  assert.equal(r.n, 1);
  assert.equal(r.start, Date.UTC(2026, 11, 23, 12, 0));
  const none = spcRiskAt({ features: [g.features[0]] }, lodge.lat, lodge.lon);
  assert.equal(none, null);
});

test('polygon holes and multipolygons are respected', () => {
  const holed = { type: 'Polygon', coordinates: [sq(-86, 33, -82, 36), sq(-84, 34, -83, 35)] };
  assert.equal(_olCovers(holed, lodge.lon, lodge.lat), false);
  const multi = { type: 'MultiPolygon', coordinates: [[sq(-100, 40, -99, 41)], [sq(-84, 34, -83, 35)]] };
  assert.equal(_olCovers(multi, lodge.lon, lodge.lat), true);
});

test('WPC excessive-rainfall attributes map to the four levels', () => {
  const r = wpcRiskFrom({ outlook: 'Slight (At Least 15%)', valid_time: '12Z 12/23/26 - 12Z 12/24/26', start_time: '2026-12-23 12:00:00', end_time: '2026-12-24 12:00:00', issue_time: '2026-12-21 20:22:00' });
  assert.equal(r.name, 'Slight');
  assert.equal(r.n, 2);
  assert.equal(r.start, Date.UTC(2026, 11, 23, 12));
  assert.equal(r.end, Date.UTC(2026, 11, 24, 12));
  assert.equal(wpcRiskFrom({ outlook: 'Moderate (At Least 40%)' }).n, 3);
  assert.equal(wpcRiskFrom({ outlook: 'Marginal (At Least 5%)' }).n, 1);
  assert.equal(wpcRiskFrom({ outlook: 'High (At Least 70%)' }).n, 4);
  assert.equal(wpcRiskFrom({ outlook: '' }), null);
  assert.equal(wpcRiskFrom(null), null);
});

test('HWO text keeps the outlook body up to the $$ marker', () => {
  const t = '000\nFLUS42 KGSP 211900\nHWOGSP\n\nHazardous Weather Outlook\n\n.DAY ONE...Tonight.\nNo hazardous weather.\n\n.DAYS TWO THROUGH SEVEN...\nHeavy rain Wednesday may cause flash flooding.\n\n$$\nnext segment';
  const b = hwoBody(t);
  assert.match(b, /^\.DAY ONE/);
  assert.match(b, /flash flooding\.$/);
  assert.doesNotMatch(b, /next segment/);
});

test('the card is hidden when no risk covers the point, shown when one does', () => {
  assert.equal(outlooksHtml(null), '');
  assert.equal(outlooksHtml({ spc: [], wpc: [], hwo: null }), '');
  const html = outlooksHtml({ spc: [{ day: 3, n: 1, name: 'Marginal', what: 'isolated severe storms possible', start: Date.UTC(2026, 11, 23, 12), end: Date.UTC(2026, 11, 24, 12) }],
    wpc: [{ day: 3, n: 2, name: 'Slight', what: 'at least a 15% chance of flash flooding within 25 miles', start: Date.UTC(2026, 11, 23, 12), end: Date.UTC(2026, 11, 24, 12) }], hwo: { office: 'GSP', text: '<b>x</b>' } });
  assert.match(html, /Severe storms: Marginal/);
  assert.match(html, /\(1 of 5\)/);
  assert.match(html, /Flash flooding: Slight/);
  assert.match(html, /\(2 of 4\)/);
  assert.match(html, /Hazardous Weather Outlook \(GSP\)/);
  assert.doesNotMatch(html, /<b>x<\/b>/, 'HWO text is escaped');
});

test('v8.36: SPC probability files give the highest covering percent and the significant flag', () => {
  const g = { features: [
    { properties: { LABEL: '0.05', LABEL2: '5% Wind Risk' }, geometry: { type: 'Polygon', coordinates: [sq(-90, 30, -75, 40)] } },
    { properties: { LABEL: '0.15', LABEL2: '15% Wind Risk' }, geometry: { type: 'Polygon', coordinates: [sq(-86, 33, -82, 36)] } },
    { properties: { LABEL: '0.30', LABEL2: '30% Wind Risk' }, geometry: { type: 'Polygon', coordinates: [sq(-89, 30, -87, 32)] } },
    { properties: { LABEL: 'SIGN', LABEL2: 'Significant Severe' }, geometry: { type: 'Polygon', coordinates: [sq(-85, 34, -83, 35)] } } ] };
  assert.deepEqual(spcProbAt(g, lodge.lat, lodge.lon), { pct: 15, sig: true });
  assert.deepEqual(spcProbAt({ features: [{ properties: { LABEL2: '2% Tornado Risk' }, geometry: g.features[0].geometry }] }, lodge.lat, lodge.lon), { pct: 2, sig: false });
  assert.deepEqual(spcProbAt({ features: [] }, lodge.lat, lodge.lon), { pct: 0, sig: false });
});

test('v8.36: the card leads with the published chance and names each hazard', () => {
  const t = Date.UTC(2026, 11, 23, 12), t2 = Date.UTC(2026, 11, 24, 12);
  const html = outlooksHtml({ hwo: null,
    spc: [{ day: 1, n: 2, name: 'Slight', what: 'scattered severe storms possible', start: t, end: t2, pct: 15,
      probs: { torn: { pct: 2, sig: false }, wind: { pct: 15, sig: true }, hail: { pct: 5, sig: false } } }],
    wpc: [{ day: 2, n: 2, name: 'Slight', what: 'x', start: t, end: t2, pct: 15 }] });
  assert.match(html, /Severe storms: 15% chance/);
  assert.match(html, /within 25 mi · Slight, 2 of 5/);
  assert.match(html, /💨 Wind 15%.*\(significant\).*🧊 Hail 5%.*🌪️ Tornado 2%/s);
  assert.match(html, /Flash flooding: 15%\+ chance/);
  assert.match(html, /Slight, 2 of 4/);
  assert.doesNotMatch(html, /40%|50%/, 'no level-divided-by-total percentages');
});

test('v8.36: a hazard outside the lowest contour reads as under it, not 0%', () => {
  const t = Date.UTC(2026, 11, 23, 12);
  const html = outlooksHtml({ hwo: null, wpc: [], spc: [{ day: 2, n: 1, name: 'Marginal', what: 'x', start: t, end: t, pct: 5,
    probs: { torn: { pct: 0, sig: false }, wind: { pct: 5, sig: false }, hail: { pct: 0, sig: false } } }] });
  assert.match(html, /Hail &lt;5%/);
  assert.match(html, /Tornado &lt;2%/);
  assert.doesNotMatch(html, / 0%/);
});
