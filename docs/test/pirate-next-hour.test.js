// v8.07: next-hour card helpers (Pirate Weather minutely data).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync(new URL('../js/pirate.js', import.meta.url), 'utf8');
const c = vm.createContext({});
vm.runInContext(src.slice(src.indexOf('const PW_REFRESH_MS'), src.indexOf('function _pwDbzColor(')), c);
const mins = a => a.map(v => ({ precipIntensity: v }));

test('dry, starting, ending and steady rain lines', () => {
  assert.equal(c.pwNextHourLine(mins(Array(61).fill(0))), 'No rain expected in the next hour.');
  assert.equal(c.pwNextHourLine(mins([...Array(12).fill(0), ...Array(49).fill(0.05)])), 'Rain starting in about 12 min.');
  assert.equal(c.pwNextHourLine(mins([...Array(20).fill(0.1), ...Array(41).fill(0)])), 'Rain ending in about 20 min.');
  assert.equal(c.pwNextHourLine(mins(Array(61).fill(0.1))), 'Rain for the next hour.');
});
test('bars: dry is flat, light rain still shows, heavy tops out', () => {
  assert.equal(c.pwBarHeight(0), 0);
  assert.ok(c.pwBarHeight(0.01) > 0.1);
  assert.ok(c.pwBarHeight(0.0003, 0.0056) > 0.12, 'trace drizzle shows when the hour is drizzly');
  assert.equal(c.pwBarHeight(2), 1);
  assert.equal(c.pwRateLabel(0.1), 'Moderate');
});
test('drizzle counts as wet and gets its own label', () => {
  assert.ok(c.pwBarHeight(0.001) > 0);
  assert.equal(c.pwRateLabel(0.003), 'Trace drizzle');
  assert.equal(c.pwRateLabel(0.006), 'Drizzle');
  assert.equal(c.pwNextHourLine(mins([...Array(55).fill(0), ...Array(6).fill(0.002)])), 'Rain starting in about 55 min.');
});
test('the live 1 PM case: drizzle ending at 9 min and returning at 25 min', () => {
  const v = [0.0056,0.0048,0.0042,0.0036,0.0031,0.0023,0.0015,0.0009,0.0004, ...Array(16).fill(0), 0.0001,0.0002,0.0003,0.0005,0.0006,0.0008, ...Array(30).fill(0.001)];
  assert.equal(c.pwNextHourLine(mins(v)), 'Rain ending in about 9 min.');
  assert.ok(c.pwBarHeight(0.0001, 0.0056) > 0, 'the returning drizzle has a bar');
});
const z = n => Array(n).fill(0);
test('radar vs model: agree, model misses, model early, both dry', () => {
  assert.equal(c.pwCompare(z(61), z(61)).kind, 'agree-dry');
  const radar = [...z(20), ...Array(41).fill(35)], model = [...z(20), ...Array(41).fill(0.05)];
  assert.equal(c.pwCompare(radar, model).kind, 'agree');
  assert.equal(c.pwCompare(radar, z(61)).kind, 'model-dry');
  const early = [...z(5), ...Array(56).fill(0.05)];
  const r = c.pwCompare([...z(30), ...Array(31).fill(35)], early);
  assert.equal(r.kind, 'timing');
  assert.match(r.text, /25 min earlier/);
  assert.equal(c.pwCompare(z(61), Array(61).fill(0.05)).kind, 'radar-dry');
});
test('one side dry is never "agree", and a different start is said', () => {
  const brief = [...z(55), ...Array(6).fill(35)];   // home, Dec 29: radar rain at 8:16, model dry
  const r = c.pwCompare(brief, z(61)); assert.equal(r.kind, 'model-dry'); assert.match(r.text, /Only radar shows rain coming; the model stays dry/);
  assert.match(c.pwCompare([35, 35, 35, ...z(58)], z(61)).text, /Go by the radar/);
  assert.equal(c.pwCompare(z(61), [...z(58), 0.05, 0.05, 0.05]).kind, 'radar-dry');
  assert.equal(c.pwCompare([...z(5), ...Array(5).fill(35), ...z(51)], [...z(50), ...Array(5).fill(0.05), ...z(6)]).kind, 'timing');
});
test('both wet now: each source says when its own rain stops', () => {
  const r = c.pwCompare([...Array(40).fill(40), ...z(21)], [...Array(20).fill(0.05), ...z(41)]);
  assert.equal(r.kind, 'timing');
  assert.match(r.text, /Radar ends it in about 40 min; the model ends it in about 20 min\./);
  // the owner's lodge, Dec 23 20:55: radar has gaps, the model pauses for one minute at 38
  const rad = [...Array(3).fill(20), ...z(3), ...Array(4).fill(25), ...z(9), ...Array(14).fill(28), ...z(28)], mod = Array(61).fill(0.03); mod[38] = 0;
  assert.equal(c.pwCompare(rad, mod).text, 'Both show rain now. Radar has a break in about 10 min; the model keeps it going all hour.');
});
test('model rate to radar strength: today\'s 0.03 in/h is light rain (~21 dBZ), drizzle is sprinkles', () => {
  const src2 = fs.readFileSync(new URL('../js/pirate.js', import.meta.url), 'utf8');
  const c2 = vm.createContext({});
  vm.runInContext(src2.slice(src2.indexOf('function pwRateToDbz('), src2.indexOf('function renderNextHour(')), c2);
  assert.equal(Math.round(c2.pwRateToDbz(0.03)), 21);
  assert.ok(c2.pwRateToDbz(0.003) < 10);
  assert.ok(c2.pwRateToDbz(0.5) > 40);
  assert.equal(c2.pwRateToDbz(0), 0);
});
test('model colours only move forward as rain gets stronger', () => {
  const src2 = fs.readFileSync(new URL('../js/pirate.js', import.meta.url), 'utf8');
  const c2 = vm.createContext({});
  vm.runInContext(src2.slice(src2.indexOf('function pwModelColor('), src2.indexOf('function pwRateToDbz(')), c2);
  const order = ['#2E7BF0', '#28D028', '#FCE300', '#FF9D00', '#FF3B23'];   // defaults, no Settings loaded
  let last = 0;
  for (const r of [0.0005, 0.005, 0.009, 0.012, 0.02, 0.05, 0.09, 0.12, 0.3, 0.6, 1.5]) {
    const i = order.indexOf(c2.pwModelColor(r));
    assert.ok(i >= last, r + ' went back to ' + c2.pwModelColor(r));
    last = i;
  }
  assert.equal(c2.pwModelColor(0.02), '#28D028', 'light rain is green');
});
test('model colours come from the radar colours in Settings', () => {
  const src2 = fs.readFileSync(new URL('../js/pirate.js', import.meta.url), 'utf8');
  const custom = { 20: '#111111', 30: '#222222', 40: '#333333', 45: '#444444', 50: '#555555' };
  const c2 = vm.createContext({ dbzHex: d => custom[d] });
  vm.runInContext(src2.slice(src2.indexOf('function pwModelColor('), src2.indexOf('function pwRateToDbz(')), c2);
  assert.equal(c2.pwModelColor(0.005), '#111111');
  assert.equal(c2.pwModelColor(0.03), '#222222');
  assert.equal(c2.pwModelColor(0.15), '#333333');
  assert.equal(c2.pwModelColor(0.3), '#444444');
  assert.equal(c2.pwModelColor(1), '#555555');
});
