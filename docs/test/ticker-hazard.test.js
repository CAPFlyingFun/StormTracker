// v8.40: Dec 23 the alert bar read "Not dangerous, just wet" one minute in three
// during a Tornado Watch. activeHazardAlert names the most serious watch/warning.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../js/radar.js', import.meta.url), 'utf8');
const a = src.indexOf('const _TICKER_HAZARDS'), b = src.indexOf("if(typeof window!=='undefined')window.activeHazardAlert");
const { activeHazardAlert } = new Function(src.slice(a, b) + '; return { activeHazardAlert };')();
const al = (...evs) => evs.map(e => ({ properties: { event: e } }));

test('a Tornado Watch outranks a Flood Watch and advisories', () => {
  assert.equal(activeHazardAlert(al('Flood Watch', 'High Surf Advisory', 'Tornado Watch', 'Rip Current Statement')), 'Tornado Watch');
});
test('a warning outranks a watch', () => {
  assert.equal(activeHazardAlert(al('Tornado Watch', 'Severe Thunderstorm Warning')), 'Severe Thunderstorm Warning');
  assert.equal(activeHazardAlert(al('Tornado Watch', 'Tornado Warning')), 'Tornado Warning');
});
test('advisories and statements alone are not hazards for this purpose', () => {
  assert.equal(activeHazardAlert(al('Flood Advisory', 'High Surf Advisory', 'Special Weather Statement')), null);
  assert.equal(activeHazardAlert([]), null);
  assert.equal(activeHazardAlert(undefined), null);
});
test('a Flood Watch alone still blocks the "not dangerous" wording', () => {
  assert.equal(activeHazardAlert(al('Flood Watch')), 'Flood Watch');
});
test('the light-rain line is replaced under a hazard', () => {
  assert.match(src, /const _hz=activeHazardAlert\(S\.alerts\);/);
  assert.match(src, /_hz\s*\n?\s*\?`🌧️ \$\{allApproaching\.length\} rain area/);
});
