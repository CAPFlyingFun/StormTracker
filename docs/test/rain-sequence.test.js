// v8.48: the next hour as a sequence of rain strengths.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync(new URL('../js/pirate.js', import.meta.url), 'utf8');
const c = vm.createContext({});
vm.runInContext(src.slice(src.indexOf('const PW_REFRESH_MS'), src.indexOf('function renderNextHour()')), c);
const fill = (...a) => a.flatMap(([n, v]) => Array(n).fill(v));
const names = (v, k = 'dbz') => c.pwSequence(v, k).map(s => ['Dry', 'Light', 'Moderate', 'Heavy', 'Very heavy'][s.lvl] + '@' + s.start).join(' ');
const clock = m => 'T' + m;

test("the owner's example: light, moderate, heavy, light", () => {
  const v = fill([8, 25], [7, 32], [8, 42], [38, 25]);
  assert.equal(names(v), 'Light@0 Moderate@8 Heavy@15 Light@23');
  assert.equal(c.pwSequenceText(c.pwSequence(v, 'dbz'), clock), 'Light rain now, heaviest around T15 (heavy), then easing to light.');
});
test('a brief flicker is smoothed, a brief downpour is kept', () => {
  assert.equal(names(fill([20, 25], [2, 0], [39, 25])), 'Light@0');
  assert.equal(names(fill([20, 25], [1, 32], [40, 25])), 'Light@0', 'one minute is noise');
  assert.equal(names(fill([20, 25], [3, 48], [38, 25])), 'Light@0 Very heavy@20 Light@23');
});
test('"now" is what is really happening now, however briefly', () => {
  assert.equal(names(fill([1, 27], [3, 42], [57, 48])), 'Light@0 Very heavy@1', 'live case: light-moderate rain, not "heavy now"');
  assert.equal(names(fill([2, 0], [20, 25], [39, 0])), 'Dry@0 Light@2 Dry@22', 'live case: still dry');
});
test('the hour is always covered end to end, never more than six steps, and never loses its heaviest rain', () => {
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let k = 0; k < 400; k++) {
    const v = []; while (v.length < 61) v.push(...Array(1 + Math.floor(rnd() * 12)).fill(Math.floor(rnd() * 60))); v.length = 61;
    const q = c.pwSequence(v, 'dbz');
    assert.ok(q.length <= 6 && q[0].start === 0 && q[q.length - 1].end === 61);
    q.forEach((s, i) => { if (i) { assert.equal(s.start, q[i - 1].end); assert.notEqual(s.lvl, q[i - 1].lvl); } });
    assert.equal(q[0].lvl, c.pwLevel(v[0], 'dbz'));
    let run = 0, top = 0; v.forEach((x, i) => { run = i && c.pwLevel(x, 'dbz') === c.pwLevel(v[i - 1], 'dbz') ? run + 1 : 1; if (run >= 2) top = Math.max(top, c.pwLevel(x, 'dbz')); });
    assert.ok(Math.max(...q.map(s => s.lvl)) >= top, v.join());
  }
});
test('starting, stopping, breaks and steady rain read naturally', () => {
  const say = v => c.pwSequenceText(c.pwSequence(v, 'dbz'), clock);
  assert.equal(say(fill([12, 0], [20, 25], [29, 0])), 'Dry until around T12, then light rain, ending around T31.');
  assert.equal(say(fill([12, 25], [20, 0], [29, 42])), 'Light rain now, heaviest around T32 (heavy), still heavy in an hour.');
  assert.equal(say(fill([61, 32])), 'Moderate rain for the next hour.');
  assert.equal(say(fill([10, 0], [51, 32])), 'Dry until around T10, then moderate rain.');
  assert.equal(say(fill([10, 0], [10, 25], [10, 42], [31, 0])), 'Dry until around T10, then light rain, heaviest around T20 (heavy), ending around T29.');
  assert.equal(say(fill([10, 42], [51, 25])), 'Heavy rain now, then easing to light.');
  assert.equal(say(fill([61, 0])), '');
});
test('radar tells the story, the model adds what differs, and stands in when radar is dry', () => {
  const r = fill([20, 25], [10, 42], [31, 25]), txt = (a, b) => c.pwSequenceHtml(a, b, clock).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  assert.match(txt(r, fill([20, 0.02], [10, 0.3], [31, 0.02])), /Radar: Light rain now, heaviest around T20 \(heavy\), then easing to light\. $/);
  assert.match(txt(r, fill([40, 0.02], [21, 0.3])), /The model has its heaviest rain around T40\./);
  assert.match(txt(r, fill([61, 0.02])), /The model peaks lighter: light rain\./);
  assert.match(txt(r, fill([61, 0])), /The model stays dry\./);
  assert.match(txt(fill([61, 0]), fill([30, 0], [31, 0.15])), /Model: Dry until around T30, then moderate rain\..*Radar shows no rain reaching you yet\./);
  assert.match(txt(null, fill([61, 0.05])), /^ ?Light Now Model: Light rain for the next hour/);
  assert.match(txt(null, fill([61, 0.15])), /^ ?Moderate Now Model: Moderate rain for the next hour/);
  assert.equal(txt(r.map(() => 0), fill([61, 0])), '');
});
test("light rain starts at the user's own rain floor, like the rain window", () => {
  assert.equal(names(fill([20, 0], [41, 17])), 'Dry@0');
  c.getRainFloorDbz = () => 15;
  assert.equal(names(fill([20, 0], [41, 17])), 'Dry@0 Light@20');
  delete c.getRainFloorDbz;
});
test('heavier rain that may only pass close by is named when the steps do not show it', () => {
  const b = { dbz: 42, etaMin: 34 }, txt = r => c.pwSequenceHtml(r, fill([61, 0.02]), clock, b).replace(/<[^>]+>/g, ' ');
  assert.match(txt(fill([15, 0], [7, 25], [39, 0])), /Heavy rain may pass close by around T34\./);
  assert.doesNotMatch(txt(fill([15, 25], [7, 42], [39, 25])), /pass close by/);
});
