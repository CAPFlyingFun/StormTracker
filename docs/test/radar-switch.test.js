// v8.79: switching radars replaces everything on the map. On Dec 31 2026 the area past 150 mi kept
// NEXRAD's echoes for up to 10 min under the RainViewer label, and a scan still running when you
// switched put the old radar's echoes back.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const radar = read('radar.js'), hexfar = read('hexfar.js'), storms = read('storms.js');
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return s.slice(i, j); };

function outer(over = {}) {
  const reads = [], waits = [];
  const S = { lat: 34.6, lon: -83.5, radarSource: 'nexrad', scanRadius: 200 };
  const c = vm.createContext({
    S, console: { log() {}, warn() {} }, performance, Date, Object, Math, setTimeout: f => waits.push(f), HF_STALE_MS: 25 * 60000, HF_REFRESH_MS: 10 * 60000,
    _hfWanted: () => true, _hfHere: () => !!S._hexFar, _clearOuterScan() { S.cleared = (S.cleared || 0) + 1; }, renderOuterScan() {}, hexRangeMi: () => 450, _hfInner: () => 150, gridBricks: () => true,
    isUSLocation: () => true, nexradBenched: () => !!S.benched, _fetchRvScanFrames: async () => ({ tilePath: '/v2/x' }), hfSites: () => [], hfSeen: () => false, hfUnknown: () => [], _hfShow() {}, hexFarWinds() {}, sgRedraw() { S.redrawn = true; },
    hfRead: async cfg => { reads.push(cfg.rv ? 'rv' : 'us'); if (over.during) { const f = over.during; over.during = null; f(S, c); } return { cells: new Map([[1, {}]]), strong: [], failed: [], total: 4 }; },
  });
  vm.runInContext(cut(hexfar, 'let _hfBusy=false', '// Also called by fronts.js'), c);
  return { S, c, reads, waits };
}
test('the outer area is read again at once from the new radar, not 10 minutes later', async () => {
  const { S, c, reads } = outer();
  await c.maybeRunOuterScan(); await c.maybeRunOuterScan(); assert.deepEqual(reads, ['us'], 'same radar: once in 10 min');
  S.radarSource = 'rainviewer'; await c.maybeRunOuterScan(); assert.deepEqual(reads, ['us', 'rv']); assert.equal(S._hexFar.src, 'RainViewer');
  await c.maybeRunOuterScan(); assert.equal(reads.length, 2);
  S.radarSource = 'nexrad'; await c.maybeRunOuterScan(); assert.equal(S._hexFar.src, 'NEXRAD');
  S.benched = true; await c.maybeRunOuterScan(); assert.equal(S._hexFar.src, 'RainViewer', 'NEXRAD went down');
});
test('an outer read that a switch overtook is thrown away and done again', async () => {
  const o = outer({ during: S => { S.radarSource = 'rainviewer'; } });
  await o.c.maybeRunOuterScan(); assert.equal(o.S._hexFar, undefined); assert.equal(o.waits.length, 1);
  await o.waits[0](); await new Promise(r => setImmediate(r)); assert.equal(o.S._hexFar.src, 'RainViewer');
});
test('a switch drops the old outer echoes and close-up detail straight away', () => {
  const { S, c } = outer(); S._hexFar = { at: Date.now() }; S._fineHex = {}; c.hexFarForget();
  assert.equal(S._hexFar, null); assert.equal(S._fineHex, null); assert.ok(S.cleared && S.redrawn);
});
test('the switch button marks running scans old, forgets the outer area, then scans', async () => {
  const log = [], S = { radarSource: 'nexrad', lat: 34.6, lon: -83.5, stormMarkers: [] }, n = k => () => { log.push(k); };
  const c = vm.createContext({ S, toast() {}, _clearRadarWatchdog() {}, armRadarWatchdog() {}, clearStormCone() {}, clearStormZones() {}, isUSLocation: () => true, clearRadarSourceBench() {}, renderStorms() {}, updateStormBadges() {}, showRadarLayer: n('layer'), hexFarForget: n('forget'), maybeRunOuterScan: n('outer'), scanRadarForStorms: async () => { log.push('scan'); } });
  vm.runInContext(cut(radar, 'function radarSwitchMark', 'function showScanOverlay'), c);
  const old = c.radarSwitchMark(); assert.equal(old(), false);
  c.toggleRadarSource({}); assert.equal(old(), true); assert.equal(S.radarSource, 'rainviewer'); assert.equal(c.radarSwitchMark()(), false);
  await new Promise(r => setImmediate(r)); assert.deepEqual(log, ['forget', 'layer', 'scan', 'outer']);
});
test('every scan checks the mark before it puts echoes on the map', () => {
  for (const [src, a, b] of [[storms, 'async function scanRadarForStorms', 'let _hiResTierDismissed'], [radar, 'async function scanRadarForView', 'async function scanRadarHiRes'], [radar, 'async function scanRadarHiRes', 'function stormArrowSvg'], [radar, 'async function pollOverheadRain', 'function stopOverheadPoll']]) {
    const f = cut(src, a, b), mark = f.indexOf('_switched=radarSwitchMark()'), scan = f.indexOf('await runRadarScan'), check = f.indexOf('_switched())return;', scan), commit = f.indexOf('await commitScanResults');
    assert.ok(mark > 0 && mark < scan && scan < check && check < commit, a);
    if (!a.includes('Overhead')) assert.match(f, /abortCheck:\(\)=>[^\n]*!_switched\(\)/, a);
  }
});
