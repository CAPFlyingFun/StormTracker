// Deterministic radar timing checks. No network, browser, or extra packages.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const radar = fs.readFileSync('docs/js/radar.js', 'utf8');
const storms = fs.readFileSync('docs/js/storms.js', 'utf8');

function setup() {
  let now = 100000, id = 0;
  const timers = new Map(), messages = [];
  class Clock extends Date { static now() { return now; } }
  const c = vm.createContext({
    Date: Clock,
    setTimeout(fn, ms) { timers.set(++id, { fn, at: now + ms }); return id; },
    clearTimeout(i) { timers.delete(i); },
    console: { log() {}, warn() {} },
    S: { lat: 30, lon: -87, radarSource: 'nexrad', scanRadius: 200 },
    LTG_CONTRADICT_HOLD_MS: 120000,
    RADAR_LATENCY_MS: 300000,
    isUSLocation: () => true,
    noaaReady: () => false,
    radarSrcLabel: src => src,
    toast: m => messages.push(m),
    scanRadarForStorms() {},
    probeNoaaRadar: async () => false,
    lonToTileX: lon => lon < -87 ? 0 : 1,
    latToTileY: () => 0,
    nexradToDbz: () => 0,
    rvToDbz: () => 0,
    lightningContradictsRadar: () => 0,
  });
  vm.runInContext(
    radar.slice(radar.indexOf('let _nexradBadUntil='),
      radar.indexOf('// v7.24: NOAA as a THIRD radar leg,')), c);
  vm.runInContext(
    radar.slice(radar.indexOf('async function runRadarScan('),
      radar.indexOf('// v5.46: unified post-scan commit pipeline')), c);
  return {
    c, messages,
    async advance(ms) {
      const end = now + ms;
      while (true) {
        const next = [...timers].filter(([, t]) => t.at <= end)
          .sort((a, b) => a[1].at - b[1].at)[0];
        if (!next) break;
        now = next[1].at; timers.delete(next[0]); next[1].fn();
        await new Promise(resolve => setImmediate(resolve));
      }
      now = end;
      await new Promise(resolve => setImmediate(resolve));
    },
  };
}

function testScanStatus() {
  const nodes = new Map();
  for (let i = 1; i <= 3; i++) {
    nodes.set(`scan-dot${i}-c`, { textContent: '🟡' });
    nodes.set(`scan-dot${i}-t`, { textContent: 'Scanning…' });
  }
  const c = vm.createContext({
    S: { _scanOverlayReqId: 11, _locReqId: 12, travelMode: false },
    document: { getElementById: id => nodes.get(id) || null },
    scheduleAutoRefresh() {},
  });
  vm.runInContext(radar.slice(radar.indexOf('function hideScanOverlay(outcome'),
    radar.indexOf('function startScanRefreshTimer()')), c);
  c.hideScanOverlay('cancelled', 11);
  assert.equal(nodes.get('scan-dot2-c').textContent, '⚫');
  assert.equal(nodes.get('scan-dot2-t').textContent, 'Radar');
  c.S._scanOverlayReqId = 12;
  nodes.get('scan-dot2-c').textContent = '🟡';
  nodes.get('scan-dot2-t').textContent = 'Scanning radar tiles...';
  c.hideScanOverlay('failed', 11);
  assert.equal(nodes.get('scan-dot2-t').textContent, 'Scanning radar tiles...',
    'an older scan cannot overwrite the current scan status');
  c.hideScanOverlay('done', 12);
  assert.equal(nodes.get('scan-dot2-c').textContent, '🟢');
  assert.equal(nodes.get('scan-dot2-t').textContent, 'Radar');
}

testScanStatus();

(async () => {
  // Slow weather startup must not consume any radar request time.
  let t = setup(), c = t.c;
  c.armRadarWatchdog(30, -87);
  await t.advance(30000);
  assert.equal(c.S.radarSource, 'nexrad');
  assert.equal(c.radarWatchdogPending(), false);
  c._startRadarWatchdog(30, -87);
  await t.advance(29999);
  assert.equal(c.S.radarSource, 'nexrad');
  await t.advance(1);
  assert.equal(c.S.radarSource, 'rainviewer');
  assert.equal(t.messages.length, 1);

  // The first decoded tile stops fallback before all tiles have finished.
  t = setup(); c = t.c;
  c.armRadarWatchdog(30, -87);
  let tile = 0, finished = false;
  c.scanTileForPoints = () => new Promise(resolve => {
    const n = tile++;
    c.setTimeout(() => resolve(n === 0 ? [{ dbz: 30 }] : null), n === 0 ? 12000 : 25000);
  });
  const scan = c.runRadarScan({ lat: 30, lon: -87, radiusMi: 200, zoom: 8 })
    .then(result => { finished = true; return result; });
  await t.advance(12000);
  assert.ok(c.S._nexradProvenAt);
  assert.equal(c.radarWatchdogPending(), false);
  assert.equal(finished, false);
  await t.advance(13000);
  const result = await scan;
  assert.equal(c.S.radarSource, 'nexrad');
  assert.equal(result.points.length, 1);
  assert.equal(t.messages.length, 0);

  // Ordinary NEXRAD scans use a fresh, strictly increasing cache-buster.
  t = setup(); c = t.c;
  const urls = [];
  c.scanTileForPoints = async url => { urls.push(url); return []; };
  await c.runRadarScan({ lat: 30, lon: -87, radiusMi: 200, zoom: 8 });
  const firstToken = new URL(urls[0]).searchParams.get('t');
  assert.ok(firstToken);
  assert.ok(urls.every(url => new URL(url).searchParams.get('t') === firstToken));
  urls.length = 0;
  await c.runRadarScan({ lat: 30, lon: -87, radiusMi: 200, zoom: 8 });
  const secondToken = new URL(urls[0]).searchParams.get('t');
  assert.ok(Number(secondToken) > Number(firstToken));

  // A fully decoded dry tile is valid proof, not an outage.
  t = setup(); c = t.c; c.armRadarWatchdog(30, -87);
  c.scanTileForPoints = async () => [];
  await c.runRadarScan({ lat: 30, lon: -87, zoom: 8 });
  await t.advance(31000);
  assert.equal(c.S.radarSource, 'nexrad');
  assert.equal(t.messages.length, 0);

  // Late completions from the previous location cannot prove the new one.
  t = setup(); c = t.c;
  c.armRadarWatchdog(30, -87); c._startRadarWatchdog(30, -87);
  const old = c._radarRequestContext(30, -87);
  c.S.lat = 31; c.armRadarWatchdog(31, -87); c._startRadarWatchdog(31, -87);
  c._radarSourceProved('nexrad', old);
  assert.equal(c.S._nexradProvenAt, 0);
  await t.advance(30000);
  assert.equal(c.S.radarSource, 'rainviewer');

  // Repeated scans cannot restart the budget; a manual RV choice is respected.
  t = setup(); c = t.c; c.armRadarWatchdog(30, -87); c._startRadarWatchdog(30, -87);
  await t.advance(12000); c._startRadarWatchdog(30, -87);
  await t.advance(18000);
  assert.equal(c.S.radarSource, 'rainviewer');
  t = setup(); c = t.c; c.armRadarWatchdog(30, -87); c._startRadarWatchdog(30, -87);
  c.S.radarSource = 'rainviewer';
  await t.advance(30000);
  assert.equal(t.messages.length, 0);
  c.S.radarSource = 'nexrad';
  c.armRadarWatchdog(30, -87);
  c._startRadarWatchdog(30, -87);
  await t.advance(30000);
  assert.equal(c.S.radarSource, 'rainviewer');

  // The image loader must allow a NEXRAD tile to succeed after the old 15s cap.
  t = setup(); c = t.c;
  let image;
  c.Image = class { constructor() { image = this; } };
  vm.runInContext(storms.slice(storms.indexOf('function loadTileImage('),
    storms.indexOf('async function decodeRvRgba(')), c);
  let loaded = false;
  const loading = c.loadTileImage('nexrad-test', 30000).then(r => { loaded = true; return r; });
  await t.advance(28000);
  assert.equal(loaded, false);
  image.onload();
  assert.equal(await loading, image);
  assert.match(storms, /loadTileImage\(url,url\.includes\('\/nexrad-'\)\?RADAR_WATCHDOG_MS:15000\)/);
  console.log('PASS radar: 30s watchdog, tile proof/timeout, scan-status lifecycle, location safety, cache-busters, dry scans, manual retry');
})().catch(e => { console.error(e); process.exitCode = 1; });
