// v8.63: trip alerts — phone alerts for a place between two dates, on top of Home.
process.env.TZ = 'America/New_York';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const rd = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const NOW = new Date(2026, 11, 24, 20, 30).getTime();
const LODGE = { lat: 34.7, lon: -83.5, name: 'Lodge', start: '2026-12-17', end: '2027-01-02' }, HOME = { id: 'h', lat: 30.4, lon: -87.2, name: 'Home' };
function setup(trips = [], sub = null, base = [HOME]) {
  const ls = new Map([['st_trips', JSON.stringify(trips)]]);
  class D extends Date { constructor(...a) { a.length ? super(...a) : super(NOW); } static now() { return NOW; } }
  const c = vm.createContext({ Math, Date: D, JSON, Number, String, console, setTimeout() {}, toasts: [], calls: [], syncs: 0, S: {}, navigator: { serviceWorker: 1 }, PushManager: 1, window: { PushManager: 1 },
    document: { getElementById: () => null }, localStorage: { getItem: k => ls.get(k) ?? null, setItem: (k, v) => ls.set(k, v) } });
  vm.runInContext(`function toast(t){toasts.push(t)} function escHtml(s){return s} function pushLocId(a,b){return a.toFixed(3)+','+b.toFixed(3)}
    function _getPushSub(){return sub} function _basePushLocs(){return base} function syncPushAlerts(){syncs++} async function enablePushAlerts(s,o){calls.push(o.okMsg)}`, Object.assign(c, { sub, base }));
  vm.runInContext(rd('trips.js'), c); c.ls = ls;
  c.stored = () => JSON.parse(ls.get('st_trips'));
  return c;
}
const local = ms => { const d = new Date(ms); return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${d.getMinutes()}`; };
test('Dec 17 – Jan 2 runs from the first minute of Dec 17 to the end of Jan 2', () => {
  const c = setup(), w = c.tripWindow(LODGE);
  assert.equal(local(w.from), '12/17 0:0'); assert.equal(local(w.to), '1/3 0:0'); assert.equal(c.tripDates(LODGE), 'Dec 17 – Jan 2');
  assert.equal(c.tripDates({ start: '2026-12-25', end: '2026-12-25' }), 'Dec 25');
});
test('a trip is added to Home, with its dates', () => {
  const [t, ...more] = setup([LODGE]).tripWatchLocs([HOME]);
  assert.equal(more.length, 0); assert.equal(t.name, 'Lodge'); assert.ok(t.from < NOW && t.to > NOW); assert.match(t.id, /^trip-/);
});
test('a trip to a place already watched does not double the alerts', () => {
  assert.equal(setup([{ ...LODGE, lat: 30.401, lon: -87.201 }]).tripWatchLocs([HOME]).length, 0);
});
test('a finished trip deletes itself; its last day still counts', () => {
  const c = setup([{ ...LODGE, end: '2026-12-23' }, { ...LODGE, end: '2026-12-24' }]);
  assert.equal(c.getTrips().length, 1); assert.equal(c.stored().length, 1); assert.equal(c.stored()[0].end, '2026-12-24');
});
test('bad dates and missing places are refused', () => {
  const c = setup();
  assert.match(c.tripCheck({ ...LODGE, lat: undefined }), /place/); assert.match(c.tripCheck({ ...LODGE, end: '' }), /date/);
  assert.match(c.tripCheck({ ...LODGE, start: '2027-01-05' }), /before/); assert.match(c.tripCheck({ ...LODGE, end: '2026-12-20' }), /over/);
  assert.match(c.tripCheck({ ...LODGE, end: '2028-06-01' }), /year/); assert.equal(c.tripCheck(LODGE), '');
});
test('the 🔔 only shows once the server has the trip with the same dates', () => {
  const c = setup([LODGE]); assert.equal(c.tripStatus(LODGE).text, 'Phone alerts are off');
  c.sub = { locs: [HOME] }; assert.equal(c.tripStatus(LODGE).ok, false);
  c.sub = { locs: [HOME, ...c.tripWatchLocs([HOME])] }; assert.deepEqual({ ...c.tripStatus(LODGE) }, { ok: true, text: 'On now' });
  assert.equal(c.tripStatus({ ...LODGE, end: '2027-01-04' }).ok, false, 'dates changed but not sent');
});
test('a coming trip counts down in days', () => {
  for (const [start, txt] of [['2026-12-25', 'Starts tomorrow'], ['2026-12-27', 'Starts in 3 days']]) {
    const t = { ...LODGE, start }, c = setup([t]); c.sub = { locs: c.tripWatchLocs([HOME]) }; assert.equal(c.tripStatus(t).text, txt);
  }
});
test('saving stores the trip and sends it; a 4th trip is refused', async () => {
  const c = setup(); c.openTripForm(); vm.runInContext("Object.assign(_tripDraft,{lat:34.7,lon:-83.5,name:'Lodge',end:'2027-01-02'})", c); await c.saveTrip();
  assert.equal(c.stored().length, 1); assert.equal(c.stored()[0].start, '2026-12-24'); assert.match(c.calls[0], /Lodge, Dec 24 – Jan 2/);
  const f = setup([1, 2, 3].map(i => ({ ...LODGE, lat: 34 + i }))); f.openTripForm(); assert.match(f.toasts[0], /Max 3/);
});
test('on open, an ended or unsent trip is sent to the server again', () => {
  const a = setup([{ ...LODGE, end: '2026-12-20' }], { locs: [HOME] }); a.tripsOnOpen(); assert.equal(a.syncs, 1);
  const b = setup([LODGE], { locs: [HOME] }); b.tripsOnOpen(); assert.equal(b.syncs, 1);
  const c = setup([LODGE]); c.sub = { locs: c.tripWatchLocs([HOME]) }; c.tripsOnOpen(); assert.equal(c.syncs, 0);
});
test('trips never replace Home, and the map picker still sets the app location without a callback', () => {
  assert.match(rd('push.js'), /function _watchedPushLocs\(\) \{\s*const base = _basePushLocs\(\);[\s\S]{0,120}base\.concat\(tripWatchLocs\(base\)\)/);
  assert.match(rd('geo.js'), /if\(opts\)\{opts\.pick\(lat,lon,name\);opts\.done\(\);return\}\s*setLoc\(lat,lon,name\)/);
});
