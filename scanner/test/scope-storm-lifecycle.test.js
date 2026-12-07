import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Lifecycle = require('../../docs/js/storm-lifecycle.js');

function frame(at, values, overrides = {}) {
  return {
    meta: {
      validAt: at,
      recordedAt: at + 2 * 60_000,
      source: 'nexrad',
      radarAgeMs: 2 * 60_000,
      qualityOk: true,
      configKey: 'nexrad|80|standard|2|8',
      ...overrides.meta,
    },
    cells: [{
      id: 'cell-a',
      peakDbz: values.dbz,
      area30: values.area30,
      area40: values.area40,
    }],
  };
}

function record(analyzer, values, times) {
  times.forEach((at, i) => analyzer.recordScan(frame(at, values[i])));
}

test('classifies a convergent, divergent, crossflow, and mixed sector pattern', () => {
  const sectors = radial => radial.map((radialMph, i) => ({
    radialMph,
    tangentialMph: i % 2 ? 0.5 : -0.5,
  }));
  assert.equal(Lifecycle.classifyFlowSectors(sectors([-8, -7, -6, -5])).type, 'convergence');
  assert.equal(Lifecycle.classifyFlowSectors(sectors([8, 7, 6, 5])).type, 'divergence');
  assert.equal(Lifecycle.classifyFlowSectors([
    { radialMph: 0.5, tangentialMph: 8 },
    { radialMph: -0.5, tangentialMph: -7 },
    { radialMph: 1, tangentialMph: 6 },
    { radialMph: -1, tangentialMph: 5 },
  ]).type, 'crossflow');
  assert.equal(Lifecycle.classifyFlowSectors([
    { radialMph: -6, tangentialMph: 1 },
    { radialMph: 5, tangentialMph: 1 },
    { radialMph: 0, tangentialMph: 0 },
    { radialMph: -1, tangentialMph: 1 },
  ]).type, 'mixed');
});

test('only reports lifecycle when radar and fresh observed lightning agree', () => {
  const analyzer = Lifecycle.createAnalyzer();
  const times = [1_000_000, 1_600_000, 2_200_000];
  record(analyzer, [
    { dbz: 30, area30: 4, area40: 0 },
    { dbz: 36, area30: 8, area40: 2 },
    { dbz: 43, area30: 14, area40: 5 },
  ], times);
  const now = times[2] + 3 * 60_000;
  const growing = analyzer.summary('cell-a', {
    source: 'glm', receivedAt: now - 30_000, recent: 5, previous: 0,
  }, now);
  assert.equal(growing.status, 'intensifying');
  assert.equal(growing.confidence, 'moderate evidence');
  assert.equal(growing.evidence.length, 2);
  assert.match(growing.evidence[0], /reflectivity/);
  assert.match(growing.evidence[1], /observed flashes/);

  const noLightning = analyzer.summary('cell-a', null, now);
  assert.equal(noLightning.status, 'insufficient_data');
  assert.match(noLightning.reason, /observed lightning/);
});

test('labels developing, steady, weakening, and dissipating only with matching evidence', () => {
  const times = [3_000_000, 3_600_000, 4_200_000];
  const summarize = (values, lightning) => {
    const analyzer = Lifecycle.createAnalyzer();
    record(analyzer, values, times);
    const now = times[2] + 2 * 60_000;
    return analyzer.summary('cell-a', { source: 'warpulse', receivedAt: now, ...lightning }, now);
  };
  assert.equal(summarize([
    { dbz: 24, area30: 1, area40: 0 },
    { dbz: 28, area30: 3, area40: 0 },
    { dbz: 33, area30: 6, area40: 0 },
  ], { recent: 5, previous: 0 }).status, 'developing');
  assert.equal(summarize([
    { dbz: 40, area30: 8, area40: 2 },
    { dbz: 41, area30: 8, area40: 2 },
    { dbz: 40, area30: 9, area40: 2 },
  ], { recent: 3, previous: 3 }).status, 'steady');
  assert.equal(summarize([
    { dbz: 52, area30: 18, area40: 12 },
    { dbz: 47, area30: 12, area40: 8 },
    { dbz: 41, area30: 9, area40: 4 },
  ], { recent: 0, previous: 5 }).status, 'weakening');
  assert.equal(summarize([
    { dbz: 43, area30: 12, area40: 3 },
    { dbz: 36, area30: 7, area40: 1 },
    { dbz: 30, area30: 4, area40: 0 },
  ], { recent: 0, previous: 5 }).status, 'dissipating');
});

test('detects regeneration only after a measured decline and renewed growth', () => {
  const analyzer = Lifecycle.createAnalyzer();
  const times = [5_000_000, 5_600_000, 6_200_000, 6_800_000, 7_400_000];
  record(analyzer, [
    { dbz: 53, area30: 18, area40: 12 },
    { dbz: 46, area30: 13, area40: 8 },
    { dbz: 38, area30: 8, area40: 3 },
    { dbz: 44, area30: 11, area40: 5 },
    { dbz: 51, area30: 16, area40: 10 },
  ], times);
  const now = times[4] + 2 * 60_000;
  const result = analyzer.summary('cell-a', {
    source: 'glm', receivedAt: now, recent: 6, previous: 1,
  }, now);
  assert.equal(result.status, 'regenerating');
});

test('does not carry lifecycle evidence into a new track after a split or merge', () => {
  const analyzer = Lifecycle.createAnalyzer();
  const times = [7_800_000, 8_700_000, 9_600_000];
  record(analyzer, [
    { dbz: 30, area30: 4, area40: 0 },
    { dbz: 36, area30: 8, area40: 2 },
    { dbz: 43, area30: 14, area40: 5 },
  ], times);
  const child = frame(10_200_000, { dbz: 48, area30: 18, area40: 8 });
  child.cells[0].id = 'cell-b';
  analyzer.recordScan(child);
  const now = 10_400_000;
  assert.equal(analyzer.summary('cell-a', { source: 'glm', receivedAt: now, recent: 5, previous: 0 }, now).status, 'intensifying');
  assert.equal(analyzer.summary('cell-b', { source: 'glm', receivedAt: now, recent: 5, previous: 0 }, now).status, 'insufficient_data');
});

test('returns insufficient data for stale lightning, stale radar, short history, or source changes', () => {
  const analyzer = Lifecycle.createAnalyzer();
  const times = [8_000_000, 8_600_000, 9_200_000];
  record(analyzer, [
    { dbz: 30, area30: 4, area40: 0 },
    { dbz: 36, area30: 8, area40: 2 },
    { dbz: 43, area30: 14, area40: 5 },
  ], times);
  const now = times[2] + 2 * 60_000;
  assert.equal(analyzer.summary('cell-a', {
    source: 'glm', receivedAt: now - 11 * 60_000, recent: 5, previous: 0,
  }, now).status, 'insufficient_data');
  assert.equal(analyzer.summary('cell-a', {
    source: 'radar', receivedAt: now, recent: 5, previous: 0,
  }, now).status, 'insufficient_data');

  const switched = Lifecycle.createAnalyzer();
  switched.recordScan(frame(10_000_000, { dbz: 30, area30: 4, area40: 0 }));
  switched.recordScan(frame(10_600_000, { dbz: 36, area30: 8, area40: 2 }, {
    meta: { source: 'rainviewer', configKey: 'rainviewer|80|standard|2|7' },
  }));
  const result = switched.summary('cell-a', { source: 'glm', receivedAt: 11_100_000, recent: 5, previous: 0 }, 11_100_000);
  assert.equal(result.status, 'insufficient_data');
  assert.equal(result.scanCount, 1);
});

test('explains radar scan progress while lifecycle evidence is insufficient', () => {
  assert.equal(Lifecycle.lifecycleProgressMessage({
    status: 'insufficient_data', scanCount: 1, spanMs: 0,
    reason: 'Need three comparable radar scans.',
  }), 'Collecting radar history: 1/3 comparable scans; 0/15 min observed.');
  assert.equal(Lifecycle.lifecycleProgressMessage({
    status: 'insufficient_data', scanCount: 3, spanMs: 10 * 60_000,
    reason: 'Radar observations are too close together.',
  }), 'Radar history: 3 scans; 10/15 min observed. Waiting for a longer span.');
  assert.equal(Lifecycle.lifecycleProgressMessage({
    status: 'insufficient_data', scanCount: 3, spanMs: 20 * 60_000,
    reason: 'Observed lightning data is stale.',
  }), 'Insufficient data: Observed lightning data is stale (3 scans over 20 min).');
  assert.equal(Lifecycle.lifecycleProgressMessage({status: 'intensifying'}), '');
});

test('does not accept incomplete or stale radar scans as lifecycle evidence', () => {
  const analyzer = Lifecycle.createAnalyzer();
  analyzer.recordScan(frame(12_000_000, { dbz: 30, area30: 4, area40: 0 }, { meta: { qualityOk: false } }));
  analyzer.recordScan(frame(12_600_000, { dbz: 36, area30: 8, area40: 2 }, { meta: { radarAgeMs: 20 * 60_000 } }));
  assert.equal(analyzer.history('cell-a').length, 0);
});

test('uses only supported wind-grid scales and keeps regional model context separate', () => {
  const now = 20_000_000;
  const grid = { lat: 30, lon: -90, N: 19, stepLat: 1.1, stepLon: 1.27, times: [now], downloadedAt: now, wind_speed_10m: [new Array(361).fill(12)], wind_direction_10m: [new Array(361).fill(180)], provider: 'Open-Meteo' };
  const coarse = Lifecycle.sampleStormRelativeAirflow({ lat: 30, lon: -90 }, grid, { direction: 0, speed: 20, source: 'observed' }, now);
  assert.equal(coarse.status, 'regional_model_context');
  assert.equal(coarse.observedStormScale, false);
  assert.equal(coarse.level, '10 m surface wind only');
  assert.equal(coarse.requested[0].status, 'insufficient_resolution');
  assert.equal(coarse.requested[1].status, 'insufficient_resolution');
  assert.equal(coarse.regional.resolutionMi > 50, true);
  assert.equal(Lifecycle.sampleStormRelativeAirflow({ lat: 30, lon: -90 }, null, { direction: 0, speed: 20 }, now).status, 'unavailable');
  assert.match(Lifecycle.sampleStormRelativeAirflow({ lat: 45, lon: -90 }, grid, { direction: 0, speed: 20 }, now).reason, /outside/);
  assert.match(Lifecycle.sampleStormRelativeAirflow({ lat: 30, lon: -90 }, { ...grid, ageMs: 7 * 60 * 60 * 1000 }, { direction: 0, speed: 20 }, now).reason, /stale/);
});

test('converts wind-from bearings to relative flow and keeps a 48-hour run bounded', () => {
  const now = 30_000_000, N = 9, lat = 30, lon = -90;
  const stepLat = 25 / 69, stepLon = 25 / (69.17 * Math.cos(lat * Math.PI / 180));
  const speeds = [], directions = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const east = (i - 4) * 25, north = (4 - j) * 25;
    const towardCenter = (Math.atan2(-east, -north) * 180 / Math.PI + 360) % 360;
    speeds.push(20);
    directions.push((towardCenter + 180) % 360); // reported direction is FROM
  }
  const grid = {
    lat, lon, N, stepLat, stepLon, times: [now], downloadedAt: now,
    wind_speed_10m: [speeds], wind_direction_10m: [directions],
    provider: 'synthetic test',
  };
  const flow = Lifecycle.sampleStormRelativeAirflow({ lat, lon }, grid, { direction: 0, speed: 10 }, now);
  assert.equal(flow.requested[0].status, 'available');
  assert.equal(flow.requested[0].type, 'convergence');
  assert.deepEqual(Object.keys(flow.requested[0].sectors).sort(), ['ahead', 'behind', 'left', 'right']);
  assert.equal(flow.requested[0].sectors.ahead.radialMph < 0, true);
  assert.equal(flow.requested[0].sectors.behind.radialMph < 0, true);
  const uniformGrid = {
    ...grid,
    wind_speed_10m: [new Array(N * N).fill(20)],
    wind_direction_10m: [new Array(N * N).fill(270)], // westerly wind moves east
  };
  const uniform = Lifecycle.sampleStormRelativeAirflow(
    { lat, lon }, uniformGrid, { direction: 90, speed: 20, source: 'observed' }, now
  );
  assert.equal(uniform.requested[0].type, 'mixed');
  assert.equal(Object.values(uniform.requested[0].sectors).every(p => Math.abs(p.radialMph) < 2 && Math.abs(p.tangentialMph) < 2), true);

  const analyzer = Lifecycle.createAnalyzer();
  const start = 100_000_000;
  for (let i = 0; i < 576; i++) {
    const at = start + i * 5 * 60_000;
    analyzer.recordScan(frame(at, { dbz: 45 + (i % 3), area30: 10 + (i % 3), area40: 5 }));
  }
  assert.equal(analyzer.history('cell-a').length, Lifecycle.constants.MAX_SCANS);
  assert.equal(analyzer.history('cell-a').at(-1).validAt, start + 575 * 5 * 60_000);
});

test('footprint and coherent-band extraction are bounded and deterministic', () => {
  const footprint = Lifecycle.measureCellFootprint({ lat: 30, lon: -90 }, [
    { lat: 30, lng: -90, dbz: 35 },
    { lat: 30.035, lng: -90, dbz: 45 },
    { lat: 30.07, lng: -90, dbz: 42 },
    { lat: 31, lng: -90, dbz: 55 },
  ]);
  assert.equal(footprint.area30, 3);
  assert.equal(footprint.area40, 2);

  const points = [];
  for (let x = 0; x < 12; x++) for (let y = 0; y < 2; y++) {
    points.push({ lat: 30 + y * 0.05, lng: -90 + x * 0.05, dbz: x > 5 ? 42 : 28 });
  }
  const band = Lifecycle.extractDominantBand(points, 30, -90, 4);
  assert.ok(band);
  assert.equal(band.id, '__dominant_band__');
  assert.equal(band.area40 > 0, true);
  assert.equal(Number.isFinite(band.lat)&&Number.isFinite(band.lon), true);
  assert.equal(Lifecycle.extractDominantBand([{ lat: 30, lng: -90, dbz: 20 }], 30, -90), null);
});
