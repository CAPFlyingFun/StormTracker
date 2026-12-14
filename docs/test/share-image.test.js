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

test('city only: street and coordinates are removed, the city stays', () => {
  const reps = c.shareRedactions(NAME, LAT, LON, 'city');
  assert.equal(c.shareRedactText('Live · ' + NAME, reps), 'Live · Pensacola, FL');
  assert.equal(c.shareRedactText('123 Example Lane', reps), '•••');
  assert.equal(c.shareRedactText('at 30.4213, -87.2169', reps), 'at ••, ••');
  assert.equal(c.shareTitleLoc(NAME, 'city'), 'Pensacola, FL');
});
test('hidden: nothing of the address is left', () => {
  const reps = c.shareRedactions(NAME, LAT, LON, 'hide');
  assert.equal(c.shareRedactText('Live · ' + NAME, reps), 'Live · My location');
  assert.equal(c.shareTitleLoc(NAME, 'hide'), '');
});
test('full changes nothing', () => {
  assert.equal(c.shareRedactions(NAME, LAT, LON, 'full').length, 0);
  assert.equal(c.shareTitleLoc(NAME, 'full'), NAME);
});
test('text without the address is left alone, separators too', () => {
  const reps = c.shareRedactions(NAME, LAT, LON, 'city');
  assert.equal(c.shareRedactText(', ', reps), ', ');
  assert.equal(c.shareRedactText('Pressure 30.42 inHg', reps), 'Pressure 30.42 inHg');
});
test('a street name without a house number counts as the street', () => {
  const reps = c.shareRedactions('West Main Street, Pensacola, Florida', 30.41, -87.21, 'city');
  assert.equal(c.shareRedactText('West Main Street, Pensacola, Florida', reps), 'Pensacola, Florida');
  assert.equal(c.shareTitleLoc('Oak Ln, Pensacola, FL', 'city'), 'Pensacola, FL');
  assert.equal(c.shareTitleLoc('Pensacola Beach, FL', 'city'), 'Pensacola Beach, FL');
  assert.equal(c.shareTitleLoc('Gulf Breeze', 'city'), 'Gulf Breeze');
});
