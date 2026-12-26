// v8.71: strike history, age colours, alert ring and the 30-minute all-clear.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const rd = f => readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const src = rd('lightning.js'), M = 60000;
const hav = (a1, o1, a2, o2) => Math.hypot((a2 - a1) * 69, (o2 - o1) * 69 * Math.cos(a1 * Math.PI / 180));
const make = (store = {}) => {
  const S = { lat: 34.6, lon: -83.5 }, sent = [];
  const f = new Function('S', 'haversine', 'LTG_FRESH_MS', 'localStorage', '_sendBrowserNotification', 'Date', 'window', 'document', '_afterPushCfg',
    src + '; return { ltgWindowMin, ltgRingMi, ltgAgeColor, ltgAgeKey, ltgRemember, ltgMapStrikes, ltgClearState, ltgClearText, ltgClearTick, setLtgRing };');
  const clock = { t: 1e12 }, D = { now: () => clock.t };
  const m = f(S, hav, 10 * M, { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } }, (t, b) => sent.push(t + '|' + b), D,
    undefined, { getElementById: () => null, hidden: false }, () => sent.push('push'));
  return { m, S, clock, sent, store, at: (mi, ageMin) => ({ lat: 34.6 + mi / 69, lon: -83.5, t: clock.t - ageMin * M }) };
};
// one regular answer: strikes, complete for the last 15 minutes
const feed = (x, fl) => { x.m.ltgRemember(fl, 'warpulse', x.clock.t, x.clock.t - 15 * M); x.S._ltgStrikes = { ts: x.clock.t, src: 'warpulse', flashes: fl }; };

test('defaults, and only offered values are accepted', () => {
  assert.equal(make().m.ltgWindowMin(), 30); assert.equal(make().m.ltgRingMi(), 10);
  assert.equal(make({ st_ltgRing: '20', st_ltgWindow: '60' }).m.ltgRingMi(), 20);
  assert.equal(make({ st_ltgRing: '900' }).m.ltgRingMi(), 10);
  const x = make(); x.m.setLtgRing('15'); assert.equal(x.store.st_ltgRing, '15'); assert.ok(x.sent.includes('push'));
});
test('colours step white, yellow, orange, red; the key covers only the window', () => {
  const { m } = make();
  assert.equal(new Set([1, 10, 20, 45].map(m.ltgAgeColor)).size, 4);
  assert.equal(m.ltgAgeColor(5), m.ltgAgeColor(14)); assert.equal(m.ltgAgeColor(300), m.ltgAgeColor(45));
  assert.equal((m.ltgAgeKey(15).match(/<svg/g) || []).length, 2);
  assert.equal((m.ltgAgeKey(30).match(/<svg/g) || []).length, 3);
  assert.equal((m.ltgAgeKey(60).match(/<svg/g) || []).length, 4);
});
test('older strikes stay for the map window, without duplicates, then drop', () => {
  const x = make({ st_ltgWindow: '30' }), s = x.at(40, 1);
  feed(x, [s]); feed(x, [s]);
  assert.equal(x.m.ltgMapStrikes(x.clock.t).length, 1);
  x.clock.t += 14 * M; feed(x, []); x.clock.t += 10 * M; feed(x, []);
  assert.equal(x.m.ltgMapStrikes(x.clock.t).length, 1);
  x.clock.t += 10 * M; feed(x, []);
  assert.equal(x.m.ltgMapStrikes(x.clock.t).length, 0);
});
test('counts down from the last strike in the ring and restarts on a new one', () => {
  const x = make(); feed(x, [x.at(6, 5), x.at(20, 1)]);
  let st = x.m.ltgClearState(x.clock.t);
  assert.equal(st.state, 'wait'); assert.equal(st.left, 25 * M);
  assert.match(x.m.ltgClearText(st), /All clear in 25 min · last strike 6 mi away/);
  feed(x, [x.at(8, 0)]);
  assert.equal(x.m.ltgClearState(x.clock.t).left, 30 * M);
});
test('strikes outside the ring start nothing; a wider ring counts them', () => {
  const x = make(); feed(x, [x.at(18, 2)]);
  assert.equal(x.m.ltgClearState(x.clock.t), null);
  x.store.st_ltgRing = '20';
  assert.equal(x.m.ltgClearState(x.clock.t).state, 'wait');
});
test('all clear is told once, and mentions lightning still close by', () => {
  const x = make(); feed(x, [x.at(6, 1)]); x.m.ltgClearTick();
  for (let i = 0; i < 10; i++) { x.clock.t += 3 * M; feed(x, i === 9 ? [x.at(16, 1)] : []); x.m.ltgClearTick(); x.m.ltgClearTick(); }
  assert.equal(x.m.ltgClearState(x.clock.t).state, 'clear');
  assert.equal(x.sent.length, 1); assert.match(x.sent[0], /still lightning 16 mi away/); assert.doesNotMatch(x.sent[0], /✅/);
});
test('never says clear on old, late or gapped data', () => {
  const x = make(); feed(x, [x.at(6, 0)]);
  x.clock.t += 31 * M;                                    // feed stopped
  assert.equal(x.m.ltgClearState(x.clock.t).state, 'unknown');
  feed(x, []);                                            // back, but 16 minutes were never seen
  assert.equal(x.m.ltgClearState(x.clock.t).left, 15 * M); // so it counts from the end of the gap
  x.m.ltgRemember([], 'warpulse', x.clock.t, x.clock.t - 60 * M);   // past hour fetched
  assert.equal(x.m.ltgClearState(x.clock.t).state, 'clear');
  const y = make(); feed(y, [y.at(6, 0)]);                // snapshot lags: data ends 8 min before the mark
  y.clock.t += 14 * M; feed(y, []); y.clock.t += 8 * M; feed(y, []); y.clock.t += 9 * M;
  assert.equal(y.m.ltgClearState(y.clock.t).state, 'wait');
});
test('a cut-off answer adds strikes but proves nothing about gaps', () => {
  const x = make(); x.m.ltgRemember([x.at(6, 10)], 'warpulse', x.clock.t, null);
  assert.equal(x.m.ltgClearState(x.clock.t).state, 'unknown');
  x.S._ltgHist.okAt = x.clock.t;
  assert.equal(x.m.ltgClearState(x.clock.t).left, 30 * M);
});
test('the countdown survives closing and reopening the app', () => {
  const store = {}, x = make(store); feed(x, [x.at(6, 1)]);
  const y = make(store); y.clock.t += 5 * M; feed(y, []);
  assert.equal(y.m.ltgClearState(y.clock.t).left, 24 * M);
  const z = make(store); z.S.lat = 30.5; feed(z, []);
  assert.equal(z.m.ltgClearState(z.clock.t), null);
});
test('moving to another place forgets the old countdown', () => {
  const x = make(); feed(x, [x.at(6, 1)]); x.S.lat = 30.5;
  assert.equal(x.m.ltgClearState(x.clock.t), null);
});
test('alerts and storm logic still read only the last 15 minutes', () => {
  const st = rd('storms.js');
  assert.match(st, /_ltgBboxQS\(\),opts/); assert.match(st, /_near<=ltgRingMi\(\)/);
  assert.doesNotMatch(rd('ai.js') + rd('briefingEngine.js') + rd('stationui.js'), /_ltgHist|ltgMapStrikes/);
});
test('the background scan honours the chosen distance', () => {
  const sc = readFileSync(new URL('../../scanner/scan.js', import.meta.url), 'utf8');
  assert.match(rd('push.js'), /ltgMi: .*ltgRingMi\(\)/);
  const a = sc.indexOf('function fmtLightningObserved'), b = sc.indexOf('// Returns \'ok\'');
  const fn = new Function('haversine', 'bearingDeg', 'LTG_OBS_MI', 'degToDir', 'dirLong', sc.slice(a, b) + ';return fmtLightningObserved;')(hav, () => 0, 10, () => 'N', () => 'north');
  const obs = { src: 'warpulse', strikes: [{ lat: 34.6 + 15 / 69, lon: -83.5 }] };
  assert.equal(fn(obs, 34.6, -83.5), null); assert.equal(fn(obs, 34.6, -83.5, 10), null);
  assert.match(fn(obs, 34.6, -83.5, 20).body, /within 20 mi/);
});
