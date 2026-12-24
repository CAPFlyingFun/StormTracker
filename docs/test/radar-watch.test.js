// v8.55: check for new radar every minute; scan only when there is a new picture.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const s = fs.readFileSync(new URL('../js/radar.js', import.meta.url), 'utf8');
const a = s.indexOf('const _RW_MS='), b = s.indexOf('function toggleOverheadPoll()', a);
function ctx(over = {}) {
  const now = Date.now(), st = { scans: 0, t: Math.floor(now / 1000) - 300, slow: 90000 };
  const c = vm.createContext({ Date, Math, console: { log() {} }, document: { hidden: false }, localStorage: { v: {}, getItem(k) { return k in this.v ? this.v[k] : null; }, setItem(k, x) { this.v[k] = x; } },
    S: Object.assign({ lat: 34, lon: -83, radarSource: 'nexrad', lastScanMs: now }, over), isUSLocation: () => true, _getOverheadPollMs: () => st.slow,
    _fmIemListCache: {}, _fmNexradFrames: async () => [{ time: st.t, path: 'iem:x', type: 'past' }], _fetchRvScanFrames: async () => ({ frames: [{ time: st.t, path: '/v2/radar/x' }, { time: st.t + 600, path: '/v2/radar/nowcast_1' }] }),
    scanRadarForStorms: async () => { st.scans++; c.S.lastScanMs = Date.now(); } });
  vm.runInContext(s.slice(a, b), c);
  const look = () => { c.S._rwAt = 0; return c.checkNewRadar(); };
  return { c, st, look };
}
test('no scan until the picture changes, then exactly one', async () => {
  const { st, look } = ctx();
  await look(); await look(); assert.equal(st.scans, 0);
  st.t += 300; await look(); await look(); assert.equal(st.scans, 1);
});
test('RainViewer forecast frames are not new pictures', async () => {
  const { st, look } = ctx({ radarSource: 'rainviewer' });
  await look(); st.t += 600; await look(); assert.equal(st.scans, 1);
});
test('an old scan is refreshed on the first look (app reopened)', async () => {
  const { st, look } = ctx({ lastScanMs: Date.now() - 3600000 });
  await look(); assert.equal(st.scans, 1);
});
test('stays quiet when off, hidden, animating, or on a slow link', async () => {
  for (const f of [x => { x.c.localStorage.v.st_radarWatch = '0'; }, x => { x.c.document.hidden = true; }, x => { x.c.S._radarAnimPlaying = true; }, x => { x.st.slow = 300000; }, x => { x.c.S._fullScanActive = true; }]) {
    const x = ctx({ lastScanMs: Date.now() - 3600000 }); f(x); await x.look(); assert.equal(x.st.scans, 0);
  }
});
test('looks at most about once a minute', async () => {
  const { c, st } = ctx({ lastScanMs: Date.now() - 3600000 });
  await c.checkNewRadar(); st.t += 900; await c.checkNewRadar(); assert.equal(st.scans, 1);
});
test('a radar scan does not restart the weather refresh timer', () => {
  assert.match(s, /if\(!S\.travelMode&&!S\._autoRefreshTimer\)scheduleAutoRefresh\(\);/);
});
test('a picture listed just after the opening scan is not skipped', async () => {
  const { c, st, look } = ctx(); st.t = Math.floor(c.S.lastScanMs / 1000) - 30;
  await look(); assert.equal(st.scans, 1); await look(); assert.equal(st.scans, 1);
});
test('each look asks for a fresh list', async () => {
  const { c, look } = ctx(); c._fmIemListCache['20|5'] = { at: Date.now() };
  await look(); assert.equal(c._fmIemListCache['20|5'], undefined);
});
