// v8.33: location suggestions drop matches in the wrong state or country.
// (Dec 21: with Nominatim down, Photon's first suggestion for a US street
// address was a same-named street in France.) Fictional address below.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../js/geo.js', import.meta.url), 'utf8');
function ctx(fetchImpl, census) {
  const box = { innerHTML: '', value: '', style: {}, addEventListener() {}, querySelectorAll: () => [], classList: { add() {}, remove() {}, toggle() {}, contains: () => false } };
  const el = () => box;
  const document = { getElementById: el, querySelectorAll: () => [], addEventListener() {}, createElement: () => ({ style: {}, remove() {} }), head: { appendChild() {} }, body: { appendChild() {} } };
  const c = vm.createContext({ console: { log() {}, warn() {} }, document, window: {}, navigator: {}, localStorage: { getItem: () => null, setItem() {} },
    fetch: fetchImpl, AbortSignal: { timeout: () => undefined }, netTimeout: () => undefined, setTimeout, clearTimeout, Math, Date, JSON, String, Number, Object, Array, RegExp, encodeURIComponent, Promise, S: {} });
  vm.runInContext(src, c);
  if (census) c.censusSearch = census;
  c.box = box;
  return c;
}
const photon = { features: [
  { properties: { name: '123 Fake Street', housenumber: '123', street: 'Fake Street', city: 'Le Mans', state: 'Pays de la Loire', country: 'France', countrycode: 'FR' }, geometry: { coordinates: [0.2, 48.0] } },
  { properties: { name: '123 Fake Street', housenumber: '123', street: 'Fake Street', city: 'Springfield', state: 'Illinois', country: 'United States', countrycode: 'US', postcode: '62701' }, geometry: { coordinates: [-89.65, 39.8] } } ] };
const fetchNomDown = async (url) => url.includes('nominatim') ? { ok: false, status: 503 } : { ok: true, json: async () => photon };

test('a wrong-country suggestion is dropped; the matching US one stays first', async () => {
  const c = ctx(fetchNomDown);
  await c.fetchSuggestions('123 Fake Street, Springfield, IL 62701');
  const r = vm.runInContext('_sugResults', c);
  assert.equal(r.length, 1, JSON.stringify(r));
  assert.match(r[0].display_name, /Springfield/);
  assert.doesNotMatch(c.box.innerHTML, /France|Le Mans/);
});

test('if every suggestion is in the wrong place, a US street address asks the Census geocoder', async () => {
  const onlyFrance = { features: [photon.features[0]] };
  let asked = '';
  const c = ctx(async (url) => url.includes('nominatim') ? { ok: false, status: 503 } : { ok: true, json: async () => onlyFrance },
    async (q) => { asked = q; return [{ lat: '39.8', lon: '-89.65', display_name: '123 FAKE ST, SPRINGFIELD, IL, 62701', address: { house_number: '123', road: 'FAKE ST', city: 'SPRINGFIELD', state: 'IL', postcode: '62701' } }]; });
  await c.fetchSuggestions('123 Fake Street, Springfield, IL 62701');
  const r = vm.runInContext('_sugResults', c);
  assert.ok(asked, 'census asked');
  assert.equal(r.length, 1);
  assert.match(r[0].display_name, /SPRINGFIELD/);
});
