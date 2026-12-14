// v8.06: the share picture can drop the street address and exact coordinates.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const core = fs.readFileSync(new URL('../js/core.js', import.meta.url), 'utf8');
const share = fs.readFileSync(new URL('../js/share.js', import.meta.url), 'utf8');
const c = vm.createContext({});
vm.runInContext(core.slice(core.indexOf('function _splitAddr('), core.indexOf('function setStatusLoc(')), c);
vm.runInContext(share.slice(share.indexOf('function shareRedactions('), share.indexOf('function _shareLoadLib(')), c);
const NAME = '123 Example Lane, Pensacola, FL', LAT = 30.4213, LON = -87.2169;

test('hidden: street, city, state and ZIP are all gone', () => {
  const name = '123 Example Lane, Pensacola, FL 32501';
  const reps = c.shareRedactions(name, LAT, LON, 'hide');
  assert.equal(c.shareRedactText('Live · ' + name, reps), 'Live · My location');
  const t = c.shareRedactText('Rain over Pensacola now; FL 32501 area; 123 Example Lane; at 30.4213, -87.2169', reps);
  for (const w of ['Pensacola', '32501', 'Example', '30.4213', '87.2169']) assert.ok(!t.includes(w), w + ' left in: ' + t);
  assert.equal(c.shareTitleLoc(name, 'hide'), '');
});
test('whole words only: FL does not change FLOOD, and other numbers stay', () => {
  const reps = c.shareRedactions(NAME, LAT, LON, 'hide');
  assert.equal(c.shareRedactText('FLOOD WATCH', reps), 'FLOOD WATCH');
  assert.equal(c.shareRedactText('Pressure 30.42 inHg', reps), 'Pressure 30.42 inHg');
  assert.equal(c.shareRedactText(', ', reps), ', ');
});
test('show changes nothing', () => {
  assert.equal(c.shareRedactions(NAME, LAT, LON, 'full').length, 0);
  assert.equal(c.shareTitleLoc(NAME, 'full'), NAME);
});
test('a street name without a house number is hidden too', () => {
  const reps = c.shareRedactions('West Main Street, Pensacola, Florida', 30.41, -87.21, 'hide');
  assert.equal(c.shareRedactText('near West Main Street', reps), 'near •••');
});
