// v8.05: the header can show the address in full, blurred, or city only.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync(new URL('../js/core.js', import.meta.url), 'utf8');
const a = src.indexOf('function _addrMode('), b = src.indexOf('function syncAddrBtns(', a);
function ctx(mode) {
  const el = { textContent: '', kids: [], appendChild(n) { this.kids.push(n); this.textContent += n.textContent; } };
  const c = vm.createContext({
    localStorage: { getItem: () => mode },
    document: {
      getElementById: () => el,
      createElement: () => ({ style: {}, textContent: '' }),
      createTextNode: t => ({ textContent: t }),
    },
    setTimeout, clearTimeout,
  });
  vm.runInContext(src.slice(a, b), c);
  return { c, el };
}
const ADDR = '123 Example Lane, Pensacola, FL';

test('full shows everything', () => {
  const { c, el } = ctx('full');
  c.setStatusLoc('Live · ', ADDR);
  assert.equal(el.textContent, 'Live · ' + ADDR);
});
test('city only drops the street part', () => {
  const { c, el } = ctx('city');
  c.setStatusLoc('Live · ', ADDR);
  assert.equal(el.textContent, 'Live · Pensacola, FL');
  assert.ok(!el.textContent.includes('123'));
});
test('blurred is the default', () => {
  const { c, el } = ctx(null);
  c.setStatusLoc('Live · ', ADDR);
  assert.equal(el.kids[0].className, 'addr-blur');
});
test('blurred puts the street in a blurred span', () => {
  const { c, el } = ctx('blur');
  c.setStatusLoc('Live · ', ADDR);
  assert.equal(el.kids[0].className, 'addr-blur');
  assert.match(el.kids[0].style.cssText, /blur\(5px\)/);
  assert.equal(el.kids[1].textContent, ', Pensacola, FL');
});
test('a plain place name is never hidden', () => {
  for (const m of ['blur', 'city']) {
    const { c, el } = ctx(m);
    c.setStatusLoc('Live · ', 'Pensacola, FL');
    assert.equal(el.textContent, 'Live · Pensacola, FL');
  }
});
test('city only also drops a street name without a house number', () => {
  const { c, el } = ctx('city');
  c.setStatusLoc('Live · ', 'West Main Street, Pensacola, Florida');
  assert.equal(el.textContent, 'Live · Pensacola, Florida');
});
