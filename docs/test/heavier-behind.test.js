// v8.47: "heavier rain possible close behind" in the rain countdown.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return s.slice(i, j); };
const storms = read('storms.js'), weather = read('weather.js');
const c = vm.createContext({ Math, Infinity, Number });
vm.runInContext(cut(storms, 'const _HB_MI=', 'const _LA_HIT_MI') + storms.match(/const _LA_HIT_MI[^\n]*/)[0], c);
const hb = (p, o = {}) => c.heavierBehind(p.map(([along, cross, dbz]) => ({ along, cross, dbz })), o.v ?? 42, o.age ?? 5, o.over ?? null);

test('light rain with stronger rain behind it (the lodge, Dec 23)', () => {
  const r = hb([[3, 1, 25], [8, 4.8, 35], [9, 4.5, 35]]);
  assert.equal(r.leadDbz, 25); assert.equal(r.dbz, 35); assert.ok(r.etaMin > 6 && r.etaMin < 7);
});
test('quiet when there is nothing clearly stronger, close, or solid', () => {
  assert.equal(hb([[3, 1, 25], [8, 1, 30], [9, 1, 30]]), null, 'only a small step up');
  assert.equal(hb([[3, 1, 20], [8, 6, 45], [9, 6, 45]]), null, 'passes too wide');
  assert.equal(hb([[3, 1, 20], [60, 1, 45], [61, 1, 45]]), null, 'too far behind');
  assert.equal(hb([[3, 1, 20], [8, 1, 45]]), null, 'a single spot');
  assert.equal(hb([[3, 1, 20], [-8, 1, 45], [-9, 1, 45]]), null, 'already past');
  assert.equal(hb([[3, 1, 20], [8, 1, 45], [9, 1, 45]], { age: 40 }), null, 'old radar');
  assert.equal(hb([[3, 1, 20], [8, 1, 45], [9, 1, 45]], { v: 1 }), null, 'no usable motion');
  assert.equal(hb([[40, 1, 20], [44, 1, 45], [45, 1, 45]]), null, 'rain still an hour away');
  assert.equal(hb([]), null);
});
test('one stray strong spot does not set the strength', () => {
  assert.equal(hb([[3, 1, 20], [8, 1, 60], [9, 1, 35], [10, 1, 35]]).dbz, 35);
});
test('works while light rain is already falling', () => {
  assert.equal(hb([[8, 1, 45], [9, 1, 45]], { over: 25 }).dbz, 45);
  assert.equal(hb([[8, 1, 45], [9, 1, 45]], { over: 40 }), null);
});
test('the countdown says it in every rain headline, and always as "possible"', () => {
  const scale = read('radar-shared.js').match(/const DBZ_SCALE=\[[\s\S]*?\];/)[0];
  const strip = (d, la) => { const k = vm.createContext({ Math, Date, Number, RC_NEAR_RAIN_MI: 5, RC_LOCAL_HIT_MI: 3, S: { _rainClockData: { ready: true, windows: [], ...d } }, fmtClock: () => '5:52 PM', _dirWithDegrees: (g, x) => x, _rcWindowOrigin: w => w.org, _rcLocalCell: () => null, _rcNearestRelation: () => null, _fmtRingOffset: m => '+' + m, rainOverUserNow: () => ({ label: 'light rain' }) });
    vm.runInContext(scale + cut(weather, 'function _scopeNowWindow(', 'function _scopeGroup(') + cut(weather, 'function _scopeRelationShort(', '\nfunction ') + cut(weather, 'function _scopeLineEtaKinds(', '// v6.88: three columns'), k); return k._scopeStatusStrip(la, null).replace(/<[^>]+>/g, ' '); };
  const la = { arrival: { etaMin: 2, fromDeg: 239, fromDir: 'WSW', peakDbz: 35 }, behind: { leadDbz: 20, leadMin: 2, dbz: 35, etaMin: 8 } };
  assert.match(strip({}, la), /RAIN MAY ARRIVE SOON.*Light rain from the WSW\. Moderate–heavy rain possible close behind\./);
  assert.match(strip({ windows: [{ startMin: 90, endMin: 99, org: { centerMin: 95 } }] }, la), /LIGHT RAIN FROM THE WSW · MODERATE–HEAVY RAIN POSSIBLE CLOSE BEHIND · STORM CELL/);
  assert.match(strip({ nearest: { mi: 3 } }, la), /RAIN NEARBY.*Moderate–heavy rain possible close behind\./);
  assert.match(strip({ rainingNow: true, windows: [{ startMin: 0, endMin: 20 }] }, la), /RAINING NOW · LIGHT RAIN.*LEFT · MODERATE–HEAVY RAIN POSSIBLE CLOSE BEHIND/);
  assert.match(strip({}, { ...la, behind: { ...la.behind, etaMin: 25 } }), /possible around 5:52 PM\./);
  assert.match(strip({}, { ...la, behind: { ...la.behind, dbz: 58 } }), /Very heavy rain possible/);
  assert.doesNotMatch(strip({}, { ...la, behind: null }), /possible/i);
});
test('"more rain around" is when the rain starts, the same as the rain window (18:53, not the cell center at 18:55)', () => {
  const k = vm.createContext({ Math, Date, Number, RC_NEAR_RAIN_MI: 5, RC_LOCAL_HIT_MI: 3, S: { _rainClockData: { ready: true, nearest: { mi: 4 }, windows: [{ startMin: 27, endMin: 38, org: { centerMin: 29, mi: 20, dir: 'SW' } }] } }, _sonarCfg: {}, fmtClock: d => 'T' + Math.round((d - Date.now()) / 60000), _dirWithDegrees: (g, x) => x, _rcWindowOrigin: w => w.org, _rcLocalCell: () => null, _rcNearestRelation: () => null, _fmtRingOffset: m => '+' + m });
  vm.runInContext(cut(weather, 'function _scopeNowWindow(', 'function _scopeGroup(') + cut(weather, 'function _scopeLineEtaKinds(', '// v6.88: three columns') + cut(weather, 'function _scopeBriefDist(', 'function _scopeBriefNext('), k);
  assert.match(k._scopeStatusStrip(null, null), /More rain is possible around T27\./);
  assert.match(k._scopeStatusStrip({ behind: { leadDbz: 20, leadMin: 1, dbz: 42, etaMin: 34 } }, null), /possible around T27\. .*possible around T34\./, 'both times are shown');
  assert.equal(k._scopeBriefNextArrival(null, null).etaMin, 27);
});
test('v8.51: a gap of a few minutes is not the end of the rain; a longer one is', () => {
  const k = vm.createContext({ Math });
  vm.runInContext(cut(weather, 'function _scopeNowWindow(', 'function _scopeStatusStrip(').split('\n// v6.88')[0], k);
  const now = { startMin: -5, endMin: 2, peakDbz: 18 }, soon = { startMin: 6, endMin: 9, peakDbz: 25 }, later = { startMin: 19, endMin: 32, peakDbz: 32 };
  assert.equal(k._scopeNowWindow({ windows: [now, soon, later] }).endMin, 9);
  assert.equal(k._scopeNowWindow({ windows: [now, later] }), now);
  assert.equal(k._scopeNowWindow({ windows: [later] }), null);
  // lodge, Dec 23 21:09: the tile said 9:09-9:12 while the row ran to 9:31
  const a = { startMin: 1, endMin: 3 }, b = { startMin: 5, endMin: 22 };
  assert.equal(k._scopeJoinGaps({ windows: [a, b, { startMin: 62, endMin: 70 }] }, a).endMin, 22);
});
