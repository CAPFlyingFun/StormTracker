// Alerts say what they are about, in the NWS's own words. Texts are real, Dec 2026.
import test from 'node:test';
import assert from 'node:assert/strict';
import { nwsDetail } from '../../scanner/nws-format.js';
const sws = description => nwsDetail({ event: 'Special Weather Statement', description });
export const ICE = `Roads remain wet in many locations across the western Carolinas
and northeast Georgia, following steady light precipitation which
fell on Christmas Eve. While winds developing through early
Christmas morning may promote drying in spots, as temperatures
fall into the 20s it is possible for wet road surfaces to freeze
over and produce black ice, particularly bridges and overpasses,
and roads that are not heavily traveled. Any ice could cause
slippery road conditions that would last until sunshine warms the
roads Christmas morning.`;
test('the lodge statement is about black ice, on bridges', () => {
  const d = sws(ICE);
  assert.equal(d.topic, 'Black ice'); assert.equal(d.icon, '🧊'); assert.match(d.text, /black ice, particularly bridges/); assert.ok(d.text.length <= 200);
});
test('a warning gives its hazard and impact, and keeps its own name', () => {
  const d = nwsDetail({ event: 'Severe Thunderstorm Warning', description: 'SVRTBW\n\n* Until 445 PM EST.\n\nHAZARD...60 mph wind gusts.\n\nSOURCE...Radar indicated.\n\nIMPACT...Expect damage to roofs, siding, and trees.\n\n* Locations impacted include...\nSarasota' });
  assert.deepEqual(d, { topic: '', icon: '', text: '60 mph wind gusts. Expect damage to roofs, siding, and trees.' });
});
test('advisories use WHAT and IMPACTS', () => {
  assert.equal(nwsDetail({ event: 'Cold Weather Advisory', description: '* WHAT...Very cold wind chills as low as 20\nexpected.\n\n* WHERE...Portions of south Alabama.\n\n* IMPACTS...Hypothermia could result.' }).text, 'Very cold wind chills as low as 20 expected. Hypothermia could result.');
});
test('a possible tornado in a statement leads', () => {
  const d = sws('HAZARD...40 to 50 mph wind and increased chance of a brief tornado.\n\nIMPACT...Tree damage.'); assert.equal(d.topic, 'Tornado possible');
});
test('something ruled out is not the topic', () => {
  assert.equal(sws('Snow is not expected with this system. Patchy dense fog will form overnight.').topic, 'Dense fog');
});
test('missing or empty text never breaks', () => {
  for (const p of [null, {}, { event: 'Air Quality Alert' }, { event: 'Special Weather Statement', description: '' }]) assert.equal(nwsDetail(p).text, '');
});
test('two statements about different things both count; two about the same thing are one', async () => {
  const { fetchNws } = await import('../../scanner/alerts.js'), real = globalThis.fetch;
  const f = (id, description) => ({ properties: { id, event: 'Special Weather Statement', description, ends: '2026-12-25T09:00:00Z' } });
  globalThis.fetch = async () => new Response(JSON.stringify({ features: [f('a', ICE), f('b', 'Dense fog will form overnight.'), f('c', ICE + ' ')] }));
  try { assert.deepEqual((await fetchNws(34.7, -83.5)).map(a => a.detail.topic).sort(), ['Black ice', 'Dense fog']); } finally { globalThis.fetch = real; }
});
