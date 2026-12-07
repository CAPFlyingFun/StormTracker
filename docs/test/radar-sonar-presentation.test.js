import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const weather = fs.readFileSync(new URL('../js/weather.js', import.meta.url), 'utf8');

function presentationContext(overrides = {}) {
  const start = weather.indexOf('function _scopeGroup(');
  const end = weather.indexOf('function _scopeStatusStrip(', start);
  assert.ok(start >= 0 && end > start);
  const context = vm.createContext({
    S: { radarSource: 'nexrad', _radarAgeMs: 120000, scanRadius: 80, _scanStep: 2, radarMetric: false },
    getStormLifecycleOverview: () => ({
      summary: {
        status: 'insufficient_data',
        scanCount: 1,
        spanMs: 0,
        reason: 'Need three comparable radar scans.',
        confidence: 'not rated',
        radarSource: 'nexrad',
        radarAgeMs: 120000,
      },
      airflow: null,
    }),
    _scopeEscapeHtml: value => String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[ch]),
    getRainFloorDbz: () => 25,
    radarSrcLabel: source => source === 'nexrad' ? 'NEXRAD' : source,
    _frontModelData: () => null,
    _frontModelProvenance: () => '',
    _frontEstimateUpdateNote: () => '',
    ...overrides,
  });
  vm.runInContext(weather.slice(start, end), context);
  return context;
}

test('Radar Sonar keeps lifecycle progress plain and places diagnostics in a closed disclosure', () => {
  const context = presentationContext();
  const brief = context._scopeLifecycleGroup();
  const technical = context._scopeTechnicalAnalysis(null, null, '');
  assert.match(brief, /Trend not rated yet; gathering radar history/);
  assert.doesNotMatch(brief, /1 comparable radar observation|0 min|Need three comparable/);
  assert.match(technical, /<details class="sonar-technical">/);
  assert.doesNotMatch(technical, /<details[^>]*\sopen/);
  assert.match(technical, /1 comparable radar observation over 0 min/);
  assert.match(technical, /Need three comparable radar scans/);
  assert.match(technical, /NEXRAD.*rain threshold ≥25 dBZ/);
  assert.match(technical, /Confidence: not rated/);
});

test('Not rated distinguishes stale, incomplete and conflicting evidence', () => {
  for (const [reason, expected] of [
    ['The latest radar observation is stale.', /fresh radar scan/],
    ['Radar observations are too close together.', /scans farther apart/],
    ['No observed lightning feed is available.', /lightning confirmation/],
    ['Radar and observed lightning trends do not agree.', /Radar and lightning trends differ/],
    ['Radar intensity or echo-footprint samples are missing.', /samples are incomplete/],
  ]) {
    const context = presentationContext({
      getStormLifecycleOverview: () => ({ summary: { status: 'insufficient_data', reason } }),
    });
    assert.match(context._scopeLifecycleGroup(), expected);
  }
});

test('Storm development text escapes provider content', () => {
  const context = presentationContext({
    getStormLifecycleOverview: () => ({ summary: { status: 'steady', label: '<script>bad()</script>' } }),
  });
  assert.doesNotMatch(context._scopeLifecycleGroup(), /<script>/);
  assert.match(context._scopeLifecycleGroup(), /&lt;script&gt;/);
});

test('Rain-band outlook preserves separate echo-path and connected-band times', () => {
  const context = presentationContext({ fmtClock: date => date.toISOString().slice(11, 16) });
  const la = { arrival: { etaMin: 1 }, minDbz: 20 };
  const fe = { isLine: true, etaMin: 40, minDbz: 30 };
  const output = context._scopeBriefRainBand(la, fe);
  assert.match(output, /Echo path around now; Connected band edge around/);
  assert.match(output, /Separate from the tracked-cell rain window/);
  assert.match(output, /do not confirm a connected band/);
  assert.equal(context._scopeBriefRainBand(null, null), '');
});

test('Main summary retains stale and unavailable radar warnings', () => {
  for (const [data, expected] of [
    [{ ready: true, stale: true }, /Radar data is stale/],
    [{ ready: true, motionUnknown: true }, /Storm motion is unknown/],
    [{ ready: true, radarReady: false }, /Radar data is unavailable/],
    [{ ready: true, forecast: true }, /Timing and amount can shift/],
  ]) {
    const context = presentationContext({ S: { _rainClockData: data } });
    assert.match(context._scopeBriefUncertainty(), expected);
  }
});

test('Cold-front presentation keeps model timing and dew-point change, without filling missing values', () => {
  const context = presentationContext({
    _frontModelData: () => ({ _ageMs: 4 * 3600000 }),
    frontPassages: () => ({ events: [{ type: 'cold', t: Date.now() + 3600000, dTdF: -15, windTo: 251, windAfterMph: 7 }] }),
    _frontWhen: () => 'Monday at 05:30',
    _dirWithDegrees: () => 'WSW (251°)',
  });
  const output = context._scopeBriefOutlook();
  assert.match(output, /Passage estimated Monday · 05:30/);
  assert.match(output, /dew points drop about 15°F/i);
  assert.match(output, /forecast data 4 hours old/);
  context.frontPassages = () => ({ events: [], horizonH: null });
  assert.doesNotMatch(context._scopeBriefOutlook(), /NaN|undefined|null-day/);
});

test('Responsive layout responds to card width and preserves live canvas markup', () => {
  const css = fs.readFileSync(new URL('../css/style.css', import.meta.url), 'utf8');
  assert.match(css, /#mini-sonar-card\{container-type:inline-size\}/);
  assert.match(css, /@container \(min-width:640px\)/);
  assert.match(weather, /<canvas id="mini-sonar-canvas" onclick="_scopeTap\(event\)"/);
  assert.match(weather, /const expanded=!!\(disclosure&&disclosure.open\)/);
  assert.match(weather, /if\(updated\)updated.open=expanded/);
});
