// v7.97: the forecast temperature must agree with the front type (owner's idea).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../js/fronts.js', import.meta.url), 'utf8');
const a = src.indexOf('function _thetaE('), b = src.indexOf("if(typeof window!=='undefined')window.frontPassages", a);
function ctx() { const c = vm.createContext({ Date, Math, Number }); vm.runInContext(src.slice(a, b), c); return c; }

// 60 hourly points starting 12 h ago; a SW→NW wind shift with drying at hour 30
function series({ tempAfter }) {
  const t0 = Date.now() - 12 * 3.6e6, n = 60, m = { times: [], temperature_2m: [], dew_point_2m: [], pressure_msl: [], wind_direction_10m: [], wind_speed_10m: [] };
  for (let i = 0; i < n; i++) {
    const after = i > 30;
    const diurnal = 4 * Math.sin((i / 24) * 2 * Math.PI);
    m.times.push(t0 + i * 3.6e6);
    m.temperature_2m.push((after ? tempAfter : 18) + diurnal);
    m.dew_point_2m.push(after ? 4 : 16);
    m.pressure_msl.push(1010);
    m.wind_direction_10m.push(after ? 320 : 210);
    m.wind_speed_10m.push(12);
  }
  return m;
}

test('a cold-type shift with the forecast cooling stays a cold front', () => {
  if (src.indexOf('function _thetaE(') < 0) return;
  const fp = ctx().frontPassages(series({ tempAfter: 10 }));
  const e = fp.events.find((x) => x.type === 'cold');
  assert.ok(e, JSON.stringify(fp.events));
  assert.ok(e.dT24F <= -10);
});

test('the same shift with no cooling in the forecast is only a wind shift', () => {
  const fp = ctx().frontPassages(series({ tempAfter: 18 }));
  assert.equal(fp.events.filter((x) => x.type === 'cold').length, 0, JSON.stringify(fp.events));
});

test('equal spans before and after keep the day/night swing out of it', () => {
  const c = ctx();
  const m = series({ tempAfter: 18 });
  const dT = c._frontTempChangeF(m, 30);
  assert.ok(Math.abs(dT) < 2, String(dT));
});
