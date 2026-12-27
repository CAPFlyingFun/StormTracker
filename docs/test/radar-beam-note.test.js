// v8.55: say when radar may miss low rain; Today tile says "Raining now".
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const rd = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); assert.ok(i >= 0 && j > i, a); return s.slice(i, j); };
function ctx(lat, lon) {
  const c = vm.createContext({ Math, Number, S: { lat, lon }, isUSLocation: () => true, RADAR_SITES: [{ id: 'GSP', lat: 34.8833, lon: -82.22 }] });
  vm.runInContext(cut(rd('radar.js'), 'function radarBeamFt', 'function findNearestRadar'), c);
  vm.runInContext(cut(rd('weather.js'), 'const _BEAM_NOTE_FT', 'function _scopeStatusStrip'), c);
  return c;
}
test('beam height follows the 4/3-earth formula', () => {
  const c = ctx(34.8833, -82.22);
  assert.equal(c.radarBeamFt(34.8833, -82.22), 0);
  const ft = c.radarBeamFt(34.8833 + 100 / 111.195, -82.22);   // 100 km: 0.873 + 0.589 km
  assert.ok(Math.abs(ft - 4794) < 60, String(ft));
  assert.equal(c.radarBeamFt(10, -82), null);
});
test('the note needs close rain and a high beam', () => {
  const far = ctx(34.71, -83.52);
  assert.match(far._beamMissTxt(3), /may already be raining: radar looks about [5-7],\d00 ft up/);
  assert.equal(far._beamMissTxt(6), ''); assert.equal(far._beamMissTxt(null), '');
  assert.equal(ctx(34.9, -82.4)._beamMissTxt(2), '');
});
test('the Today tile says Raining now only on fresh radar', () => {
  const s = rd('fc16.js'), c = vm.createContext({ S: {} });
  vm.runInContext(cut(s, 'function _rainNow()', 'function _css()'), c);
  const set = d => { c.S._rainClockData = d; return c._rainNow(); };
  assert.equal(set({ ready: true, rainingNow: true }), true);
  assert.equal(set({ ready: true, rainingNow: true, stale: true }), false);
  assert.equal(set({ ready: true, rainingNow: false }), false); assert.equal(set(null), false);
  assert.match(s, /x\.k===0&&_rainNow\(\)\?_nowTxt\(\)/);
  assert.equal(c._nowTxt(), 'Raining now');                                  // v8.72: names the mix like the headline
  for (const [kind, txt] of [['mix', 'Rain & snow now'], ['snow', 'Snowing now'], ['ice', 'Freezing rain now'], ['rain', 'Raining now']]) { c.precipKindNow = () => ({ kind }); assert.equal(c._nowTxt(), txt); }
});
