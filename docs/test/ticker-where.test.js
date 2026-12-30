// v8.75: the bar says how far the cells are instead of calling them all "nearby".
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const radar = fs.readFileSync(new URL('../js/radar.js', import.meta.url), 'utf8');
const src = radar.slice(radar.indexOf('function tickerCellsWhere'), radar.indexOf('// v8.40: the most serious active NWS'));
const DIRS = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
const pool = (storms, S = {}) => {
  const c = vm.createContext({ Date, Math, Number, storms, S: { scanRadius: 200, radarMetric: false, scanTime: Date.now(), weather: { temperature_2m: 5, weather_code: 3, is_day: 0, wind_speed_10m: 9, wind_direction_10m: 0 }, ...S },
    degToDir: d => DIRS[Math.round(d / 22.5) % 16], fmtTemp: t => t + '°', fmtWind: v => v + ' mph', wmoDesc: () => 'Overcast' });
  return vm.runInContext(src + ';_tickerNearbyPool(storms)', c);
};
// Dec 30, 6:20 AM at home: ten cells, closest 63 mi, most past 185 mi
const dec30 = [186, 190, 63.2, 192, 193, 111, 196, 198, 199, 199].map((distance, i) => ({ distance, bearing: i === 2 ? 75 : 87, dbz: 35 }));
test('every message gives the closest distance and none says nearby', () => {
  const p = pool(dec30);
  assert.equal(p.length, 8);
  for (const m of p) { assert.match(m, /63 mi ENE of you/); assert.doesNotMatch(m, /nearby|in your area|in area|undefined|NaN|\.\./i); assert.match(m, /None (approaching|heading your way)|No storms heading your way/); }
  assert.match(p[0], /10 cells within 200 mi, closest 63 mi ENE of you\./);
});
test('one cell, and kilometres', () => {
  assert.match(pool([{ distance: 31, bearing: 96 }])[0], /1 cell within 200 mi, 31 mi E of you\./);
  assert.match(pool(dec30, { radarMetric: true })[0], /10 cells within 322 km, closest 102 km ENE of you\./);
});
test('no usable distance or no weather: still a clean sentence', () => {
  for (const m of pool([{ dbz: 30 }, { dbz: 31 }], { weather: null, scanTime: null })) assert.doesNotMatch(m, /undefined|NaN|closest/i);
});
test('weak echoes past 130 mi are not inbound once the nearer ones read as ground', () => {
  const a = radar.indexOf('function tickerFarWeak'), src2 = radar.slice(a, radar.indexOf('function _tickerCellLine'));
  const far = (falseEcho, dbz, first = null) => { const c = vm.createContext({ S: { _falseEcho: falseEcho }, FE_RADIUS_MI: 60, tickerFirstCellMs: () => first, storms: dbz.map(d => ({ dbz: d })) }); return vm.runInContext(src2 + ';tickerFarWeak(storms)', c); };
  assert.equal(far({ reach: 130 }, [28, 27]), true);
  assert.equal(far({ reach: 130 }, [28, 41]), false, 'a stronger cell');
  assert.equal(far({ reach: 130 }, [28], Date.now() + 36e5), false, 'the headline tracks an arrival');
  assert.equal(far({ reach: 60 }, [28]), false, 'cells just past 60 mi still count');
  assert.equal(far(null, [28]), false, 'no false echoes');
});
test('light rain more than 6 hours off is watched, not inbound', () => {
  const a = radar.indexOf('const TICKER_WATCH_MIN'), src3 = radar.slice(a, radar.indexOf('function _tickerCellLine'));
  const run = (code, S = {}) => vm.runInContext(src3 + ';' + code, vm.createContext({ S, Math, degToDir: d => DIRS[Math.round(d / 22.5) % 16] }));
  const split = list => JSON.parse(run(`JSON.stringify(tickerSplitFar(${JSON.stringify(list)},s=>s.m))`));
  const r = split([{ dbz: 31, m: 918 }, { dbz: 27, m: 905 }, { dbz: 30, m: 360 }, { dbz: 41, m: 900 }, { dbz: 28, m: null }]);
  assert.deepEqual(r.far.map(s => s.m), [918, 905]);
  assert.deepEqual(r.near.map(s => s.m), [360, 900, null], '6 h or less, strong cells, and no time given all stay');
  // home, Dec 30, 3:20 PM
  const line = (dbz, S) => run(`_tickerFarLine([{dbz:${dbz},distance:198.8,bearing:259},{dbz:27,distance:196.1,bearing:258.6}],()=>({spd:${S && S.radarMetric ? 20.9 : 13}}))`, S);
  assert.equal(line(31), '📡 Watching moderate rain 196 mi WSW of you, moving at 13 mph. It is more than 6 hours away, too far off to say if it will arrive.');
  assert.match(line(28), /Watching light rain/); assert.match(line(31, { radarMetric: true }), /316 km WSW of you, moving at 21 km\/h/);
  for (const w of [/_keepFar=!!_lineTxt\|\|!!activeHazardAlert\(S\.alerts\)\|\|_unk\|\|tickerFirstCellMs\(\)!=null/]) assert.match(radar, w);
});
