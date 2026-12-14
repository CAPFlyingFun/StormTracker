// v8.07: next-hour card helpers (Pirate Weather minutely data).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync(new URL('../js/pirate.js', import.meta.url), 'utf8');
const c = vm.createContext({});
vm.runInContext(src.slice(src.indexOf('function pwBarHeight('), src.indexOf('function renderNextHour(')), c);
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
  assert.equal(c.pwBarHeight(2), 1);
  assert.equal(c.pwRateLabel(0.1), 'Moderate');
});
test('drizzle counts as wet and gets its own label', () => {
  assert.ok(c.pwBarHeight(0.001) > 0);
  assert.equal(c.pwRateLabel(0.003), 'Drizzle');
  assert.equal(c.pwNextHourLine(mins([...Array(55).fill(0), ...Array(6).fill(0.002)])), 'Rain starting in about 55 min.');
});
