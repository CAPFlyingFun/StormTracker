import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const weather = fs.readFileSync(new URL('../../docs/js/weather.js', import.meta.url), 'utf8');
const storms = fs.readFileSync(new URL('../../docs/js/storms.js', import.meta.url), 'utf8');

function runWeatherSlice(start, end, values = {}) {
  const context = vm.createContext(values);
  const a = weather.indexOf(start);
  const b = weather.indexOf(end, a);
  assert.ok(a >= 0 && b > a, `could not find source range ${start} → ${end}`);
  vm.runInContext(weather.slice(a, b), context);
  return context;
}

test('motion notes distinguish model steering from observed radar confidence', () => {
  const c = runWeatherSlice('function _scopeMotionProvenance(', 'function _renderScopeKeyBands(', {
    S: {
      _aloftProviderInfo: { provider: 'open-meteo', label: 'Open-Meteo', fetchedAt: Date.now() - 120000 },
      _aloftData: [{ p: 1013, isSfc: true }, { p: 700 }, { p: 500 }],
    },
  });
  const notes = c._scopeMotionProvenance([
    { lbl: 'cells', source: 'aloft', confidence: 0 },
    { lbl: 'line', source: 'corfidi' },
    { lbl: 'upper' },
    { lbl: 'surface' },
  ]);
  assert.match(notes[0], /CELLS: winds-aloft steering/);
  assert.match(notes[0], /radar motion unavailable/);
  assert.doesNotMatch(notes.join(' '), /Motion confidence 0%/);
  assert.match(notes.join(' '), /LINE: Corfidi estimate · same winds-aloft profile/);
  assert.match(notes.join(' '), /UPPER: 500 hPa wind · same Open-Meteo/);
  assert.match(notes.join(' '), /SURFACE: model surface-level wind \(no station within 30 mi\) · same Open-Meteo/);
  assert.match(notes.join(' '), /agreement is not independent confirmation/);

  const observed = c._scopeMotionProvenance([
    { lbl: 'cells', source: 'frames', confidence: 0.42 },
  ]);
  assert.match(observed[0], /radar-frame motion · 42% radar confidence/);
  assert.match(c._scopeMotionProvenance([
    { lbl: 'cells', source: 'hybrid', confidence: 0.4 },
  ])[0], /40% radar blend weight/);
  assert.match(c._scopeMotionProvenance([
    { lbl: 'cells', source: 'observed', confidence: 0.8 },
  ])[0], /80% track confidence/);
});

test('airflow summaries disclose all quadrants, resolution, source, validity, and both ages', () => {
  const context = vm.createContext({});
  const a = storms.indexOf('function formatStormRelativeAirflow(');
  const b = storms.indexOf('function getStormLifecycleOverview(', a);
  assert.ok(a >= 0 && b > a);
  vm.runInContext(storms.slice(a, b), context);
  const sectors = {
    ahead: { distanceMi: 70, radialMph: -15 },
    behind: { distanceMi: 74, radialMph: 8 },
    left: { distanceMi: 76, radialMph: -3 },
    right: { distanceMi: 71, radialMph: 1 },
  };
  const summary = context.formatStormRelativeAirflow({
    status: 'regional_model_context',
    source: 'Open-Meteo',
    resolutionMi: 76,
    ageMs: 9 * 60_000,
    downloadAgeMs: 2 * 60_000,
    validAt: Date.now(),
    motionSource: 'radar',
    requested: [
      { radiusMi: 25, status: 'insufficient_resolution', resolutionMi: 76 },
      { radiusMi: 50, status: 'insufficient_resolution', resolutionMi: 76 },
    ],
    regional: { radiusMi: 76, resolutionMi: 76, status: 'available', type: 'mixed', sectors },
  }, false);
  assert.match(summary, /ahead 70 mi inward 15 mph/);
  assert.match(summary, /behind 74 mi outward 8 mph/);
  assert.match(summary, /left 76 mi inward 3 mph/);
  assert.match(summary, /right 71 mi mostly crosswise 1 mph/);
  assert.match(summary, /model data 9 min old, downloaded 2 min ago/);
  assert.match(summary, /25 mi: insufficient resolution/);
});

test('per-cell source rules keep aloft-only zero radar weight distinct from estimate quality', () => {
  const a = storms.indexOf('function _aloftMv()');
  const b = storms.indexOf('// Fleet-level blend for aggregate displays', a);
  assert.ok(a >= 0 && b > a);
  const c = vm.createContext({
    S: { stormMovement: null, _upperWindDir: 90, _upperWindSpd: 16.093 },
    getCellTrack: () => null,
    getMotionSource: () => 'auto',
    frameMotionAt: () => null,
    frameMotionMv: () => null,
    _blendDir: (a, b, w) => Math.round(a * (1 - w) + b * w),
  });
  vm.runInContext(storms.slice(a, b), c);
  const aloft = c.getHybridMovement({ lat: 30, lng: -87 });
  assert.equal(aloft.source, 'aloft');
  assert.equal(aloft.confidence, 0, 'zero means no radar track contribution, not zero overall estimate confidence');

  c.getCellTrack = () => ({ dir: 120, speed: 28, confidence: 0.4 });
  const hybrid = c.getHybridMovement({ lat: 30, lng: -87 });
  assert.equal(hybrid.source, 'hybrid');
  assert.equal(hybrid.confidence, 0.4);

  c.getCellTrack = () => ({ dir: 120, speed: 28, confidence: 0.8 });
  assert.equal(c.getHybridMovement({ lat: 30, lng: -87 }).source, 'observed');

  c.getMotionSource = () => 'frames';
  c.frameMotionAt = () => ({ direction: 210, speed: 25, confidence: 0.6, local: true });
  const frames = c.getHybridMovement({ lat: 30, lng: -87 });
  assert.equal(frames.source, 'frames');
  assert.equal(frames.confidence, 0.6);
});

test('nearest echo motion requires a nearby local storm track', () => {
  const movement = new Map([
    ['receding', { direction: 90, speed: 20, source: 'observed' }],
    ['inbound', { direction: 270, speed: 24, source: 'hybrid' }],
  ]);
  const c = runWeatherSlice(
    'function _rcNearestRelation(nearest)',
    '// v7.41: where the rain in THIS window is actually coming from.',
    {
      S: { _topStorms: [
        { lat: 0, lng: 0.01, id: 'receding' },
        { lat: 0, lng: 0.03, id: 'inbound' },
      ] },
      haversine: (a, b, c, d) => Math.hypot(a - c, b - d) * 69,
      getHybridMovement: cell => movement.get(cell.id),
    },
  );
  const nearest = { lat: 0, lon: 0.01, brg: 90 };
  const local = c._rcNearestRelation(nearest);
  assert.equal(local.receding, true);
  assert.equal(local.source, 'observed');
  assert.match(c._rcNearestRelationText(local, 'receding'), /local cell tracking shows it moving away/);

  const otherCell = c._rcNearestRelation({ lat: 0, lon: 0.03, brg: 90 });
  assert.equal(otherCell.closing, true, 'a separate inbound cell keeps its own local direction');
  assert.equal(otherCell.source, 'hybrid');

  c.S._topStorms = [{ lat: 0, lng: 1, id: 'unrelated' }];
  assert.equal(c._rcNearestRelation(nearest), null, 'do not apply scene steering to a distant, unmatched echo');
});

test('line ETA labels keep projected echoes and connected bands as separate estimates', () => {
  const c = runWeatherSlice('function _scopeLineEtaKinds(', 'function _scopeStatusStrip(', {});
  const echoOnly = c._scopeLineEtaKinds(
    { arrival: { etaMin: 33 }, minDbz: 20, corridorMi: 3 },
    null,
  );
  assert.equal(echoOnly.length, 1);
  assert.equal(echoOnly[0].kind, 'echo-path', 'point projection must not be mislabeled as a band');
  assert.equal(echoOnly[0].dbz, 20);
  assert.equal(echoOnly[0].pathMi, 3);
  const bandOnly = c._scopeLineEtaKinds(null, {
    isLine: true, etaMin: 50, minDbz: 30, minLengthMi: 60, minElongation: 2,
  });
  assert.equal(bandOnly.length, 1);
  assert.equal(bandOnly[0].kind, 'connected-band');
  assert.equal(bandOnly[0].dbz, 30);
  assert.equal(bandOnly[0].minLengthMi, 60);
  const both = c._scopeLineEtaKinds(
    { arrival: { etaMin: 33 }, minDbz: 20, corridorMi: 3 },
    { isLine: true, etaMin: 50, minDbz: 30, minLengthMi: 60, minElongation: 2 },
  );
  assert.deepEqual(Array.from(both, x => x.kind), ['echo-path', 'connected-band']);
});

test('line echo projection reports threshold, corridor and radar-age correction', () => {
  const a = storms.indexOf('const _LA_HIT_MI=');
  const b = storms.indexOf("if(typeof window!=='undefined')window.lineArrivalEstimate", a);
  assert.ok(a >= 0 && b > a);
  const c = vm.createContext({
    S: { lat: 0, lon: 0, _radarAgeMs: 5 * 60000, _rawScanPts: [{ lat: 0, lng: -10 / 69.17, dbz: 22 }] },
    lineMotionBest: () => ({ direction: 90, speed: 30, source: 'radar' }),
    degToDir: () => 'W',
    haversine: () => 10,
  });
  const h = storms.indexOf('const _HB_MI=');   // the heavier-rain-behind helper it calls
  vm.runInContext(storms.slice(h, storms.indexOf('\n}\n', storms.indexOf('function heavierBehind(', h)) + 3), c);
  vm.runInContext(storms.slice(a, b), c);
  const estimate = c.lineArrivalEstimate();
  assert.equal(estimate.estimateKind, 'echo-path');
  assert.equal(estimate.minDbz, 20);
  assert.equal(estimate.corridorMi, 3);
  assert.equal(estimate.radarAgeMin, 5);
  assert.equal(estimate.arrival.etaMin, 15);
});

test('line narrative can show both methods without treating either as ground truth', () => {
  const a = weather.indexOf('function _lineArrivalTxt(');
  const b = weather.indexOf('function _frontWhen(', a);
  assert.ok(a >= 0 && b > a);
  const c = vm.createContext({
    S: { radarMetric: false, _rainClockData: null },
    fmtClock: () => '9:18 PM',
    _dirWithDegrees: () => 'WSW (251°)',
    _fmtEtaLong: () => '~32m',
    _passDistance: value => value + ' mi',
    _rcNearestRelation: () => null,
    _rcNearestRelationText: () => '',
    DBZ_SCALE: [],
  });
  vm.runInContext(weather.slice(a, b), c);
  const narrative = c._lineArrivalTxt({
    arrival: { etaMin: 32, fromDeg: 251 },
    minDbz: 20, corridorMi: 3, radarAgeMin: 6, source: 'radar', speed: 42,
  }, {
    isLine: true, etaMin: 18, leadMi: 65,
    minDbz: 30, minLengthMi: 60, minElongation: 2, radarAgeMin: 4,
  });
  assert.match(narrative, /point projection/);
  assert.match(narrative, /does not confirm a connected band/);
  assert.match(narrative, /separate connected-band estimate/);
  assert.match(narrative, /≥30 dBZ/);
  assert.match(narrative, /65 mi away/);
});

test('Rain Clock detail identifies radar projection versus hourly model windows', () => {
  const a = weather.indexOf('function _rainClockRenderDetail(idx)');
  const b = weather.indexOf('function _rainClockViewCellOnRadar(', a);
  assert.ok(a >= 0 && b > a);
  const panel = { innerHTML: '' };
  const c = vm.createContext({
    S: {
      radarMetric: false,
      _rainClockData: {
        windows: [{ startMin: 0, endMin: 25, peakDbz: 35, cells: [{
          lat: 30, lng: -87, dbz: 35, dist: 4, bearing: 60,
          tIn: 0, tOut: 25, centerMin: 0, count: 1,
        }] }],
        rainingNow: false, forecast: false,
      },
    },
    document: { getElementById: () => panel },
    fmtClock: () => '9:18 PM',
    getRainFloorDbz: () => 25,
    dbzHex: () => '#f87171',
    _dirWithDegrees: () => 'ENE (60°)',
  });
  vm.runInContext(weather.slice(a, b), c);
  c._rainClockRenderDetail(0);
  assert.match(panel.innerHTML, /Radar projection window · now/);
  assert.match(panel.innerHTML, /Radar-tracked cell/);
  assert.match(panel.innerHTML, /threshold ≥25 dBZ/);

  c.S._rainClockData.forecast = true;
  c.S._rainClockData.windows[0].cells[0].forecast = true;
  c._rainClockRenderDetail(0);
  assert.match(panel.innerHTML, /Hourly forecast window/);
  assert.match(panel.innerHTML, /not a radar observation/);
});

test('front guidance reports source, data age, download age, validity and run metadata honestly', () => {
  const c = runWeatherSlice('function _frontModelStamp(', 'function _frontModelAgeNote(', {
    fmtClock: date => date.toISOString(),
    S: { lat: 30, lon: -87 },
    localStorage: { getItem: () => null, setItem: () => {} },
  });
  const now = Date.now();
  const note = c._frontModelProvenance({
    _sourceLabel: 'Open-Meteo point forecast',
    _ageMs: 14 * 60000,
    _downloadAgeMs: 2 * 60000,
    validFrom: now,
    validTo: now + 36 * 3600000,
    modelInitializationAvailable: false,
  }, now);
  assert.match(note, /Open-Meteo point forecast/);
  assert.match(note, /data 14 minutes old/);
  assert.match(note, /downloaded 2 minutes ago/);
  assert.match(note, /valid .* – /);
  assert.match(note, /model run time not supplied/);
});

test('front updates identify source and run changes without blaming radar-cell speed', () => {
  const c = runWeatherSlice('function _frontModelStamp(', 'function _frontModelAgeNote(', {
    fmtClock: date => date.toISOString(),
    S: { lat: 30, lon: -87 },
    localStorage: { getItem: () => null, setItem: () => {} },
  });
  const prev = { location: '30.000,-87.000', fetchedAt: 1, provider: 'Open-Meteo', eventAt: 1000000 };
  const sourceChanged = c._frontUpdateSummary(prev, {
    ...prev, fetchedAt: 2, provider: 'MET Norway', eventAt: 1000000 - 4 * 3600000,
  });
  assert.match(sourceChanged, /source changed from Open-Meteo to MET Norway/);
  assert.match(sourceChanged, /shifted earlier by about 240 minutes/);

  const runChanged = c._frontUpdateSummary({
    ...prev, modelInitializedAt: '2026-12-06T12:00:00Z',
  }, {
    ...prev, fetchedAt: 2, modelInitializedAt: '2026-12-06T18:00:00Z', eventAt: 1000000,
  });
  assert.match(runChanged, /model run changed/);

  const unknownRun = c._frontUpdateSummary(prev, {
    ...prev, fetchedAt: 2, eventAt: 1000000 + 3600000,
  });
  assert.match(unknownRun, /does not supply model-run time/);
  assert.doesNotMatch(unknownRun, /radar.*speed/i);

  const olderCachedData = c._frontUpdateSummary({
    ...prev, fetchedAt: 3, provider: 'Open-Meteo',
  }, {
    ...prev, fetchedAt: 2, provider: 'MET Norway', eventAt: 1000000 - 4 * 3600000,
  });
  assert.equal(olderCachedData, '', 'an older restored forecast must not be presented as a new update');

  const oldSnapshot = c._frontUpdateSummary({
    ...prev, recordedAt: Date.now() - 4 * 86400000,
  }, {
    ...prev, fetchedAt: 2, recordedAt: Date.now(), eventAt: 1000000 - 4 * 3600000,
  });
  assert.equal(oldSnapshot, '', 'do not compare against a forecast snapshot from days ago');
});

test('unverified short-horizon accuracy language is absent', () => {
  assert.doesNotMatch(weather, /95% accurate within 30/);
  assert.doesNotMatch(weather, /High confidence/);
});
