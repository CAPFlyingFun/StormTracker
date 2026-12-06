// Geometry regression check; no weather network or extra packages required.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync('docs/js/weather.js', 'utf8');
const context = vm.createContext({});
vm.runInContext(
  source.slice(source.indexOf('function _scopeGeom('), source.indexOf('function _scopeMarker(ctx,')),
  context
);
const ctx = {
  font: '',
  save() {},
  restore() {},
  measureText(text) {
    // Deliberately generous widths for mobile 12-hour labels.
    return { width: [...text].length * parseFloat(this.font.match(/([\d.]+)px/)[1]) * 0.68 };
  },
};
let count = 0;
for (const size of [240, 280, 320, 360, 402, 480, 600]) {
  const g = context._scopeGeom(size, true);
  for (const time of ['12:15 AM', '11:59 PM', '00:15', '23:59']) {
    const occupied = Array.from({ length: 4 }, (_, q) => {
      const a = q * Math.PI / 2 - Math.PI / 2;
      return context._scopeMarkerBounds(ctx, size / 2 + Math.cos(a) * g.LAB_R,
        size / 2 + Math.sin(a) * g.LAB_R, time, q ? '+3h' : 'NOW', size);
    });
    const nowBox = occupied[0];
    for (const right of [false, true]) {
      const clip = context._scopeArrowClip(size, right, nowBox, Math.max(5, size * 0.016));
      assert.ok(clip.left >= 0 && clip.right <= size && clip.left < clip.right);
      assert.ok(right ? clip.left > nowBox.left + nowBox.w : clip.right < nowBox.left);
    }
    for (const box of occupied) {
      assert.ok(box.left >= 0 && box.left + box.w <= size);
      assert.ok(box.top >= 0 && box.top + box.h <= size);
    }
    for (let degree = 0; degree < 360; degree++) {
      const a = degree * Math.PI / 180 - Math.PI / 2;
      const b = context._scopeRainMarkerLayout(ctx, size / 2, size / 2, g.LAB_R,
        a, time, size, occupied);
      assert.ok(b, `No placement at ${size}px / ${time} / ${degree}°`);
      assert.ok(b.left >= 0 && b.left + b.w <= size);
      assert.ok(b.top >= 0 && b.top + b.h <= size);
      assert.ok(!occupied.some(o => b.left < o.left + o.w + 5 && b.left + b.w > o.left - 5
        && b.top < o.top + o.h + 5 && b.top + b.h > o.top - 5));
      count++;
    }
  }
}
console.log(`PASS scope markers: ${count} placements without overlap or clipping`);
