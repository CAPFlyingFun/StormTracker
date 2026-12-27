// v7.94: the headline leads with the first arrival, cell timing is flagged when
// radar measures a very different speed, and Technical Analysis says each
// timing once.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const weather = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
const slice = (a, b) => { const i = weather.indexOf(a), j = weather.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return weather.slice(i, j); };
const SRC = [
  slice('function _scopeNowWindow(', 'function _scopeGroup('),
  slice('function _scopeBriefItem(', 'function _scopeRelationShort('),
  slice('function _scopeBriefUncertainty(', 'function _scopeTechnicalAnalysis('),
  slice('function _scopeTechnicalAnalysis(', 'function _scopeSummaryCells('),
].join('\n');

function ctx(over = {}) {
  const c = vm.createContext({
    Date, Math, JSON, RC_NEAR_RAIN_MI: 5, RC_LOCAL_HIT_MI: 3,
    S: { radarMetric: false, scanRadius: 200, lat: 30, lon: -87, _rainClockData: over.d },
    _sonarCfg: {},
    fmtClock: (dt) => dt.toISOString().slice(11, 16),
    _fmtRingOffset: (m) => '+' + Math.floor(m / 60) + 'h' + String(Math.round(m % 60)).padStart(2, '0'),
    _dirWithDegrees: (deg, dir) => (dir || 'W') + ' (' + Math.round(deg) + '°)',
    _rcWindowOrigin: (w) => w.org || null,
    _rcLocalCell: () => null,
    _rcNearestRelation: () => null,
    _rcHoldHeadline: (ms, from) => ({ ms, from, pendingMs: null }),
    _scopeEscapeHtml: (t) => String(t),
    _scopeForecastState: () => ({ body: '' }),
    _frontModelData: () => null,
    _frontModelProvenance: () => '',
    getRainFloorDbz: () => 15,
    DBZ_SCALE: [{ min: 20, label: 'Light rain' }, { min: 25, label: 'Light–moderate rain' }],
    getSteeringMv: over.steer || (() => null),
    lineMotionBest: over.line || (() => null),
    _lineArrivalTxt: over.explain || (() => ''),
  });
  vm.runInContext(SRC, c);
  return c;
}

const cellWindow = { startMin: 290, endMin: 297, org: { mi: 150, brg: 237, dir: 'WSW', centerMin: 295 } };
const echo = { arrival: { etaMin: 142, fromDeg: 262, fromDir: 'W', peakDbz: 32 }, minDbz: 20 };

test('headline leads with rain due before the first tracked cell', () => {
  const c = ctx({ d: { ready: true, windows: [cellWindow] } });
  const out = c._scopeStatusStrip(echo, null);
  assert.match(out, /RAIN MAY ARRIVE ~/);
  assert.match(out, /IN 2H22 · LIGHT–MODERATE RAIN FROM THE W \(262°\) · STORM CELL ~[0-9:]+, 150 MI WSW \(237°\)/);
  assert.doesNotMatch(out, /CELL CENTER ETA/);
});

test('the cell keeps the headline when it really is first', () => {
  const c = ctx({ d: { ready: true, windows: [cellWindow] } });
  const out = c._scopeStatusStrip({ arrival: { etaMin: 300, fromDeg: 262 } }, null);
  assert.match(out, /CELL CENTER ETA/);
});

test('a large storm vs line/front speed difference is stated neutrally (v7.98)', () => {
  const d = { ready: true, windows: [cellWindow] };
  const c = ctx({ d, steer: () => ({ speed: 28, source: 'aloft' }), line: () => ({ speed: 5, source: 'radar' }) });
  const out = c._scopeBriefUncertainty();
  assert.match(out, /Storms are traveling at about 28 mph, while the line\/front is moving at 5 mph\. Both can be right/);
  assert.doesNotMatch(out, /rain area/i);
  assert.doesNotMatch(out, /later|earlier/);
  const close = ctx({ d, steer: () => ({ speed: 25, source: 'aloft' }), line: () => ({ speed: 31, source: 'radar' }) });
  assert.equal(close._scopeBriefUncertainty(), '');
});

test('Technical Analysis gives the echo-path time once', () => {
  const explain = () => ' The nearest echo (19 mi): sliding past. An echo ≥20 dBZ ... reaches you around 21:16 from the W (262°).';
  const d = { ready: true, windows: [cellWindow], nearest: { mi: 19 } };
  const c = ctx({ d, explain });
  const out = c._scopeTechnicalAnalysis(echo, null, 'Arrival times shifted ~4 min earlier to account for radar age', '');
  assert.equal((out.match(/21:16/g) || []).length, 1);
  assert.doesNotMatch(out, /Echo-path estimate|Nearest-echo motion|Additional timing notes/);
  assert.match(out, /Tracked-cell window threshold/);
});

test('with no tracked cell, the headline still says what rain and from where', () => {
  const c = ctx({ d: { ready: true, windows: [] } });
  const out = c._scopeStatusStrip(echo, null);
  assert.match(out, /RAIN MAY ARRIVE/);
  assert.match(out, /Light–moderate rain from the W \(262°\)\. Radar estimate; not a guaranteed arrival\./);
});

// v8.72: light echo far out gets no clock time; a band that crosses you first does
const weak = { arrival: { etaMin: 84, mi: 78, fromDeg: 224, fromDir: 'SW', peakDbz: 27 }, minDbz: 20 };   // lodge, Dec 27
const text = (html) => html.replace(/<[^>]+>/g, ' ');
const run = (la, fe, windows = []) => { const c = ctx({ d: { ready: true, windows } }); c._passDistance = (mi) => Math.round(mi) + ' mi'; const f = c._scopeBandFor(la, fe); return { c, f, out: text(c._scopeStatusStrip(la, f)) }; };
test('light rain far out is "possible later", with no clock time for the headline or the bar', () => {
  const { c, out } = run(weak, null);
  assert.match(out, /RAIN POSSIBLE LATER\s+Light–moderate rain about 78 mi SW \(224°\)\. It may fade or shift before it gets here\./);
  assert.doesNotMatch(out, /\d:\d\d|MAY ARRIVE/);
  assert.equal(c.S._scopeLineEta, null);
});
test('near, stronger, or followed by stronger rain keeps its time', () => {
  for (const la of [{ ...weak, arrival: { ...weak.arrival, etaMin: 30 } }, { ...weak, arrival: { ...weak.arrival, peakDbz: 30 } }, { ...weak, behind: { leadDbz: 27, dbz: 45, leadMin: 84, etaMin: 92 } }])
    assert.match(run(la, null).out, /RAIN MAY ARRIVE \d/);
});
test('a firm storm cell leads, with the light rain named as possible sooner', () => {
  const { out } = run(weak, null, [cellWindow]);
  assert.match(out, /CELL CENTER ETA .*LIGHT RAIN POSSIBLE SOONER/);
  assert.doesNotMatch(run({ ...weak, arrival: { ...weak.arrival, etaMin: 320 } }, null, [cellWindow]).out, /SOONER/);
});
test('home, Dec 27: the band due 5:53 beats the echo due 7:29', () => {
  const echo36 = { arrival: { etaMin: 251, mi: 196, fromDeg: 250, fromDir: 'WSW', peakDbz: 36 }, minDbz: 20 }, band = { isLine: true, etaMin: 154, missMi: 0 };
  const { c, f, out } = run(echo36, band);
  assert.equal(f, band); assert.match(out, /RAIN MAY ARRIVE.*Rain band\./);
  assert.ok(Math.abs(c.S._scopeLineEta.ms - Date.now() - 154 * 60000) < 5000);
  assert.equal(run(echo36, { ...band, missMi: 19 }).f, null, 'a band off to the side is ignored');
  assert.equal(run(echo36, { ...band, missMi: null }).f, null);
  assert.equal(run(echo36, { ...band, etaMin: 245 }).f, null, 'only when it is clearly sooner');
  const later = run(weak, { ...band, etaMin: 200 });
  assert.match(later.out, /RAIN MAY ARRIVE.*Rain band\. Light rain is possible sooner\./);
});
