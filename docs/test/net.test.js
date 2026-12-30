// v8.76: one speed test at launch; downloads wait for it and take their time limits from it.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const net = (fetchImpl) => {
  const c = vm.createContext({ Promise, Math, Date, Error, AbortController, AbortSignal, performance, setTimeout, clearTimeout, fetch: fetchImpl });
  vm.runInContext(src('net.js'), c); return c;
};
const after = (ms, v, fail) => new Promise((r, j) => setTimeout(() => fail ? j(new Error(v)) : r(v), ms));
const reply = (ms, text = '{}') => after(ms, { ok: true, text: async () => text });
const by = (list, own) => u => String(u).includes('rainviewer') ? list() : own();
test('time limits: normal up to 1.5 s, stretched past it, one minute at most', () => {
  const c = net();
  assert.equal(c.netWaitMs(5000), 5000, 'nothing measured yet');
  for (const [rtt, want] of [[200, 5000], [1500, 5000], [2000, 11000], [7197, 26591], [20000, 60000]]) { c.netMeasured(rtt, true); assert.equal(c.netWaitMs(5000), want, rtt + ' ms'); }
  c.netMeasured(null, true); assert.equal(c.netWaitMs(5000), 60000, 'no answer but online');
  c.netMeasured(null, false); assert.equal(c.netWaitMs(5000), 5000, 'offline fails fast');
  c.netMeasured(20000, true); assert.equal(c.netWaitMs(90000), 90000, 'never shorter than asked');
});
test('downloads wait for the first answer, then never again', async () => {
  const c = net(); let go = 0; c.netReady().then(() => go++);
  await after(20); assert.equal(go, 0); assert.equal(c.netIsReady(), false);
  c.netMeasured(300, true); await c.netReady(); assert.equal(go, 1);
  c.netMeasured(9000, true); assert.equal(await c.netReady(), 300); assert.equal(c.netMeasuredSlow(), true);
});
test('the ping measures the radar list, even when our own site answers sooner', async () => {
  const p = await net(by(() => reply(120, '{"radar":{}}'), () => reply(5))).netPing(3000);
  assert.ok(p.ms >= 110, 'took ' + p.ms); assert.equal(await p.list, '{"radar":{}}');
});
test('radar list failed: our own site settles it; both failed: it says so', async () => {
  const t = Date.now(), p = await net(by(() => after(5, 'HTTP down', true), () => reply(40))).netPing(3000);
  assert.ok(p.ms >= 30 && Date.now() - t < 1000); assert.equal(await p.list, null);
  await assert.rejects(net(by(() => after(5, 'no list', true), () => after(5, 'no site', true))).netPing(3000), /no list|no site/);
});
test('radar list hanging: the launch goes on 2.5 s after our own site answered', async () => {
  const t = Date.now(), p = await net(by(() => new Promise(() => {}), () => reply(20))).netPing(20000);
  assert.ok(p.ms < 500, 'took ' + p.ms); assert.ok(Date.now() - t < 3500);
});
test('no download keeps a fixed limit, and net.js loads first and offline', () => {
  for (const f of fs.readdirSync(new URL('../js/', import.meta.url)).filter(f => f.endsWith('.js') && f !== 'net.js')) assert.doesNotMatch(src(f), /AbortSignal\.timeout\(/, f);
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.ok(html.indexOf('js/net.js') > 0 && html.indexOf('js/net.js') < html.indexOf('js/radar-shared.js'));
  assert.match(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8'), /js\/net\.js/);
});
test('launch order: alerts, weather and radar wait for the test', () => {
  const g = src('geo.js'), body = g.slice(g.indexOf('function setLoc(lat'), g.indexOf('function getFavorites'));
  assert.match(body, /_net\.then\(\(\)=>\{if\(_reqId===S\._locReqId\)fetchAlerts\(true\)\}\)/);
  assert.match(body, /_weatherDone=_net\.then/); assert.match(body, /_radarDone=_net\.then/);
});
test('radar "not responding" clock starts at the speed test\'s answer', async () => {
  const r = src('radar.js'), body = r.slice(r.indexOf('function _startRadarWatchdog'), r.indexOf('function _radarWatchdogFire'));
  assert.match(body, /netReady\(\)\.then\(\(\)=>\{if\(_radarRequestCurrent\(request\)&&!S\._nexradProvenAt\)_armRadarClocks/);
  assert.match(body, /netWaitMs\(RADAR_WATCHDOG_MS\)/);
});
