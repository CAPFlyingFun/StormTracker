// v7.92: the summary under the dial must not repeat itself or the headline.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const weather = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');
const slice = (a, b) => { const i = weather.indexOf(a), j = weather.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return weather.slice(i, j); };
const SRC = [
  slice('function _scopeNowWindow(', 'function _scopeGroup('),
  slice('function _scopeBriefItem(', 'function _scopeRelationShort('),
  slice('function _scopeLineEtaKinds(', 'function _scopeStatusStrip('),
  slice('function _scopeBriefDist(', 'function _scopeWatchLine('),
].join('\n');

function ctx({ d, cv = null, history = null, la = null }) {
  const c = vm.createContext({
    Date, Math, JSON,
    S: { radarMetric: false, scanRadius: 200, lat: 30, lon: -87, _locReqId: 1, _rainClockData: d, _regionalRadarHistory: history },
    _sonarCfg: {},
    fmtClock: (dt) => dt.toISOString().slice(11, 16),
    _fmtRingOffset: (m) => '+' + Math.floor(m / 60) + 'h' + String(m % 60).padStart(2, '0'),
    _dirWithDegrees: (deg, dir) => (dir || 'ENE') + ' (' + Math.round(deg) + '°)',
    _rcWindowOrigin: (w) => w.org || null,
    _scopeEscapeHtml: (t) => String(t),
    lineMotionBest: () => cv,
    watchDirHint: () => ({ fromDeg: 242, from: 'WSW' }),
    getSteeringMv: () => null,
    getStormLifecycleOverview: () => null,
  });
  vm.runInContext(SRC, c);
  return c;
}

test('raining now: Next is what comes AFTER this rain, never the end time again', () => {
  const now = { startMin: -5, endMin: 18 }, later = { startMin: 40, endMin: 55, org: { mi: 27, dir: 'SW', centerMin: 44 } };
  const c = ctx({ d: { ready: true, rainingNow: true, windows: [now, later] }, cv: { direction: 66, speed: 50, source: 'radar' } });
  const out = c._scopeBriefNext(null, null);
  assert.match(out, /More rain about .* \(in 40 min\) from a cell now 27 mi SW\./);
  assert.doesNotMatch(out, /18 min|Ends|Raining/);
  assert.doesNotMatch(out, /mph/, 'band speed stays in the LINE corner');
});

test('raining now with nothing behind it says so', () => {
  const c = ctx({ d: { ready: true, rainingNow: true, windows: [{ startMin: -5, endMin: 18 }] } });
  assert.match(c._scopeBriefNext(null, null), /Nothing else is tracked toward you after this rain/);
});

test('dry with nothing tracked: says so, without repeating the Watch tile', () => {
  const c = ctx({ d: { ready: true, rainingNow: false, windows: [] } });
  const out = c._scopeBriefNext(null, null);
  assert.match(out, /<strong>Next<\/strong><span>Nothing is tracked toward you\.<\/span>/);
  assert.doesNotMatch(out, /WSW/);
});

test('band arrival is reported once, without repeating the LINE corner', () => {
  const c = ctx({ d: { ready: true, rainingNow: false, windows: [] }, cv: { direction: 70, speed: 30, source: 'corfidi' } });
  const out = c._scopeBriefNext(null, { isLine: true, etaMin: 90 });
  assert.match(out, /The rain band reaches you about .* \(in 1h30\)\./);
  assert.doesNotMatch(out, /mph/);
});

test('an echo-path arrival is rain from a direction, never "the rain band" (v7.94)', () => {
  const c = ctx({ d: { ready: true, rainingNow: false, windows: [] } });
  c.DBZ_SCALE = [{ min: 20, label: 'Light rain' }, { min: 25, label: 'Light–moderate rain' }, { min: 30, label: 'Moderate rain' }];
  const out = c._scopeBriefNext({ arrival: { etaMin: 142, fromDeg: 262, fromDir: 'W', peakDbz: 27 } }, null);
  assert.match(out, /Light–moderate rain may reach you about .* \(in 2h22\) from the W \(262°\)\./);
  assert.doesNotMatch(out, /rain band/);
});

test('trend: a "mixed changes" result says nothing and is dropped', () => {
  const h = (label) => ({ key: '1|30|-87', result: { label, spanMin: 60, validAt: Date.now() } });
  assert.equal(ctx({ d: { ready: true }, history: h('Mixed radar changes') })._scopeBriefTrend(), '');
  assert.match(ctx({ d: { ready: true }, history: h('Little change in radar intensity and coverage') })._scopeBriefTrend(),
    /<strong>Trend<\/strong><span>Little change .* over the last 60 min\./);
});

test('model rain is shown only when radar has nothing soon', () => {
  const base = { ready: true, fcReady: true, forecastReady: true, fcFirstMin: 20, windows: [] };
  assert.equal(ctx({ d: { ...base, rainingNow: true } })._scopeBriefModelRain(null, null), '');
  assert.equal(ctx({ d: { ...base, nearest: { mi: 12 } } })._scopeBriefModelRain(null, null), '');
  assert.equal(ctx({ d: base })._scopeBriefModelRain({ arrival: { etaMin: 45 } }, null), '');
  assert.equal(ctx({ d: base })._scopeBriefModelRain(null, null), '', 'v8.03: with nothing on radar, Next carries the model time');
  assert.match(ctx({ d: base })._scopeBriefModelRain({ arrival: { etaMin: 300 } }, null), /Rain forecast.*The model suggests rain around/);
  assert.doesNotMatch(ctx({ d: base })._scopeBriefModelRain(null, null), /separate from radar/);
});

test('moved summary items keep their text inside Technical Analysis', () => {
  const c = ctx({ d: { ready: true } });
  assert.equal(c._scopeBriefToTechnical('<div class="sonar-brief-item trend"><strong>Watch directions</strong><span>Primary · WSW.</span></div>'),
    '<h4>Watch directions</h4><p>Primary · WSW.</p>');
});

test('Next never repeats a time the headline strip already shows', () => {
  const later = { startMin: 40, endMin: 55, org: { mi: 27, dir: 'SW', centerMin: 44 } };
  const c = ctx({ d: { ready: true, rainingNow: false, windows: [later] }, cv: { direction: 66, speed: 50, source: 'radar' } });
  const t = new Date(Date.now() + 44 * 60000).toISOString().slice(11, 16);
  c.S._scopeStripTxt = 'CELL PASSING ~10:00 · More rain is possible around ' + t + '.';
  const out = c._scopeBriefNext(null, null);
  assert.equal(out, '', 'nothing new to add: the Next item is omitted');
});

test('a band arriving within minutes is left to the headline', () => {
  const c = ctx({ d: { ready: true, rainingNow: false, windows: [] }, cv: { direction: 67, speed: 12, source: 'radar' } });
  const out = c._scopeBriefNext({ arrival: { etaMin: 2 } }, null);
  assert.equal(out, '');
});

test('training risk alone gets its own label', () => {
  const c = ctx({ d: { ready: true, rainingNow: false, windows: [] }, cv: { direction: 67, speed: 12, source: 'radar', training: true } });
  const out = c._scopeBriefNext({ arrival: { etaMin: 2 } }, null);
  assert.match(out, /<strong>Training risk<\/strong><span>New cells may keep forming/);
});

test('trend: a clearly changing watch direction is reported ahead of the region (v7.94)', () => {
  const t = Date.now();
  const history = {
    key: '1|30|-87',
    result: { label: 'Little change in radar intensity and coverage', spanMin: 60, validAt: t },
    watch: { dir: 242, primary: { label: 'Increasing radar intensity and coverage', spanMin: 60, validAt: t, rows: [{ peak: 50 }] } },
  };
  const c = ctx({ d: { ready: true }, history });
  c.getSteeringMv = () => ({ direction: 62, speed: 30 });
  const out = c._scopeBriefTrend();
  assert.match(out, /Rain to the WSW \(242°\), your watch direction: increasing radar intensity and coverage over the last 60 min\./);
  history.watch.primary.label = 'Little change in radar intensity and coverage';
  assert.match(c._scopeBriefTrend(), /<span>Little change in radar intensity and coverage over the last 60 min\./);
});

test('v8.03: nothing on radar but a model rain time — Next says both', () => {
  const c = ctx({ d: { ready: true, rainingNow: false, windows: [], fcReady: true, forecastReady: true, fcFirstMin: 207 } });
  const out = c._scopeBriefNext(null, null);
  assert.match(out, /Nothing is tracked toward you on radar\. The forecast model suggests rain around .* \(in 3h27\)\./);
  assert.equal(c._scopeBriefModelRain(null, null), '', 'no second, separate forecast line');
});
