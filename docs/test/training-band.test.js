// v8.39: band-parallel training. Dec 22 at home: LINE 29°/30 mph, CELLS 14°/33
// mph, Flood Watch + WPC Slight. The app said "until 4:38 PM, 22 min left" and
// at 4:40 it was still very heavy rain, now "until 7:53 PM".
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../js/storms.js', import.meta.url), 'utf8');
const a = src.indexOf('const _TRAIN_MAX_DIFF'), b = src.indexOf("if(typeof window!=='undefined')window.trainingBandNow");
assert.ok(a > 0 && b > a, 'training-band block found');
function load(S, stalled = false) {
  return new Function('S', 'lineTrainingRisk', src.slice(a, b) + '; return { trainingBandNow, _trainFloodSignal, _trainAngDiff };')(S, () => stalled);
}
const S0 = { lat: 30.5, lon: -87.4, alerts: [], _outlooks: null };

test('Dec 22 case: parallel motion plus a Flood Watch is a training band', () => {
  const S = { ...S0, alerts: [{ properties: { event: 'Flood Watch' } }] };
  const { trainingBandNow } = load(S);
  const r = trainingBandNow({ direction: 29, speed: 30 }, { direction: 14, speed: 33 });
  assert.deepEqual(r, { diff: 15, why: 'flood alert' });
});

test('WPC Slight today also counts as the flood signal', () => {
  const S = { ...S0, _outlooks: { lat: 30.5, lon: -87.4, wpc: [{ day: 1, n: 2 }] } };
  const { trainingBandNow } = load(S);
  assert.equal(trainingBandNow({ direction: 30, speed: 30 }, { direction: 10, speed: 30 }).why, 'WPC flash-flood risk');
});

test('no flood signal and no stall: a fast parallel squall line is not flagged', () => {
  const { trainingBandNow } = load(S0);
  assert.equal(trainingBandNow({ direction: 30, speed: 40 }, { direction: 20, speed: 40 }), null);
});

test('motions more than 30° apart are not a training band', () => {
  const S = { ...S0, alerts: [{ properties: { event: 'Flash Flood Warning' } }] };
  const { trainingBandNow } = load(S);
  assert.equal(trainingBandNow({ direction: 90, speed: 25 }, { direction: 30, speed: 25 }), null);
});

test('angles wrap around north', () => {
  const { _trainAngDiff } = load(S0);
  assert.equal(_trainAngDiff(350, 10), 20);
  assert.equal(_trainAngDiff(10, 350), 20);
});

test('the stalled-line flag still counts without a flood alert', () => {
  const { trainingBandNow } = load(S0, true);
  assert.equal(trainingBandNow({ direction: 40, speed: 6 }, { direction: 30, speed: 20 }).why, 'stalled line');
});

test('v8.40: once on, the label holds until the angle opens past 40°', () => {
  const S = { ...S0, alerts: [{ properties: { event: 'Flood Watch' } }] };
  const { trainingBandNow } = load(S);
  const st = { direction: 359, speed: 47 };
  assert.equal(trainingBandNow({ direction: 33, speed: 38 }, st), null, '34° apart and not yet on: no label');
  assert.ok(trainingBandNow({ direction: 27, speed: 38 }, st), '28° turns it on');
  assert.ok(trainingBandNow({ direction: 31, speed: 38 }, st), '32° stays on (was flickering off in v8.39)');
  assert.ok(trainingBandNow({ direction: 38, speed: 38 }, st), '39° still on');
  assert.equal(trainingBandNow({ direction: 45, speed: 38 }, st), null, '46° releases it');
  assert.equal(trainingBandNow({ direction: 33, speed: 38 }, st), null, 'after release, 34° needs to come back under 30');
});

test('v8.40: the held label clears if the flood signal goes away', () => {
  const S = { ...S0, alerts: [{ properties: { event: 'Flood Watch' } }] };
  const { trainingBandNow } = load(S);
  const st = { direction: 0, speed: 40 };
  assert.ok(trainingBandNow({ direction: 20, speed: 30 }, st));
  S.alerts = [];
  assert.equal(trainingBandNow({ direction: 35, speed: 30 }, st), null);
});
