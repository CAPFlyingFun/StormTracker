// StormTracker — Trip alerts (v8.63, owner's idea): phone alerts for a place you are
// visiting, on top of the places already watched, between two dates. Set it ahead of
// time or on arrival. The dates travel with the push subscription, so the server
// starts and ends them (and deletes the finished trip) even if the app stays closed.
const TRIP_MAX = 3;
let _tripDraft = null;   // the open form: { idx, lat, lon, name, start, end }

function _tripDay(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
// First moment of the start day to the last of the end day, in the phone's time zone
function tripWindow(t) {
  const p = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '')); return m ? [+m[1], +m[2] - 1, +m[3]] : null; };
  const a = p(t && t.start), b = p(t && t.end);
  if (!a || !b) return null;
  return { from: new Date(a[0], a[1], a[2]).getTime(), to: new Date(b[0], b[1], b[2] + 1).getTime() };
}
function _readTrips() {
  try { const a = JSON.parse(localStorage.getItem('st_trips') || '[]'); return Array.isArray(a) ? a.filter(t => t && typeof t.lat === 'number' && typeof t.lon === 'number' && tripWindow(t)) : []; }
  catch (e) { return []; }
}
function _saveTrips(a) { try { localStorage.setItem('st_trips', JSON.stringify(a)); } catch (e) {} }
// Current and coming trips; finished ones are deleted here
function getTrips(now = Date.now()) {
  const all = _readTrips(), keep = all.filter(t => tripWindow(t).to > now);
  if (keep.length !== all.length) _saveTrips(keep);
  return keep;
}
function tripCheck(t, now = Date.now()) {
  if (!t || typeof t.lat !== 'number' || typeof t.lon !== 'number') return 'Pick a place first';
  const w = tripWindow(t);
  if (!w) return 'Pick a start and end date';
  if (w.to <= w.from) return 'The end date is before the start date';
  if (w.to <= now) return 'Those dates are already over';
  if (w.to - w.from > 367 * 86400000) return 'A trip can be up to a year long';
  return '';
}
// Watch entries for the subscription. A trip to a place already watched adds nothing.
function tripWatchLocs(base, now = Date.now()) {
  return getTrips(now).filter(t => !(base || []).some(b => Math.abs(b.lat - t.lat) < 0.01 && Math.abs(b.lon - t.lon) < 0.01))
    .map(t => ({ id: 'trip-' + pushLocId(t.lat, t.lon), lat: t.lat, lon: t.lon, name: t.name, ...tripWindow(t) }));
}
function tripDates(t) { return _tripSpan(tripWindow(t)); }
function _tripSpan(w) {
  const o = { month: 'short', day: 'numeric' }, f = ms => new Date(ms).toLocaleDateString('en-US', o);
  const a = f(w.from), b = f(w.to - 1);
  return a === b ? a : a + ' – ' + b;
}
// What is really set up on the server for this trip, not just saved on the phone
function tripStatus(t, now = Date.now()) {
  const w = tripWindow(t), sub = _getPushSub(), base = _basePushLocs();
  if (!sub) return { ok: false, text: 'Phone alerts are off' };
  const near = base.find(b => Math.abs(b.lat - t.lat) < 0.01 && Math.abs(b.lon - t.lon) < 0.01);
  if (near) return { ok: true, text: 'Already watched all the time' };
  const id = 'trip-' + pushLocId(t.lat, t.lon);
  if (!(sub.locs || []).some(l => l.id === id && l.from === w.from && l.to === w.to)) return { ok: false, text: 'Not set up yet' };
  if (now >= w.from) return { ok: true, text: 'On now' };
  const d = Math.max(1, Math.round((w.from - new Date(new Date(now).setHours(0, 0, 0, 0)).getTime()) / 86400000));
  return { ok: true, text: d === 1 ? 'Starts tomorrow' : 'Starts in ' + d + ' days' };
}

function _tripApply(okMsg) {
  renderTrips();
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) { toast('🧳 Trip saved, but this device does not support phone alerts'); return Promise.resolve(); }
  return Promise.resolve(enablePushAlerts(false, { okMsg })).then(renderTrips, renderTrips);
}
function openTripForm(idx) {
  const t = idx == null ? null : getTrips()[idx];
  if (!t && getTrips().length >= TRIP_MAX) { toast('Max ' + TRIP_MAX + ' trips — remove one first'); return; }
  const now = new Date(), end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7);
  _tripDraft = t ? { idx, ...t } : { idx: null, start: _tripDay(now), end: _tripDay(end) };
  renderTrips();
}
function closeTripForm() { _tripDraft = null; renderTrips(); }
function _tripPlace(lat, lon, name) {
  if (!_tripDraft) return;
  Object.assign(_tripDraft, { lat: +lat, lon: +lon, name: name || `${(+lat).toFixed(3)}, ${(+lon).toFixed(3)}` });
  renderTrips();
}
function _tripBusy(txt) { const el = document.getElementById('trip-place'); if (el) el.textContent = txt; }
function tripUseHere() { if (S.lat == null) { toast('Set a location first'); return; } _tripPlace(S.lat, S.lon, S.locName); }
function tripUseGps() {
  if (!navigator.geolocation) { toast('GPS not available'); return; }
  const d = _tripDraft;
  _tripBusy('Finding you…');
  navigator.geolocation.getCurrentPosition(async p => {
    const { latitude: a, longitude: b } = p.coords, name = await reverseGeocode(a, b);
    if (_tripDraft === d) _tripPlace(a, b, name);
  }, () => { toast('📍 Could not get your GPS position'); if (_tripDraft === d) renderTrips(); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
}
function tripUseMap() { startMapPick({ pick: _tripPlace, label: 'Use This Place', done: () => toggleLocOverlay(true) }); }
async function tripSearch() {
  const q = (document.getElementById('trip-q').value || '').trim(), d = _tripDraft;
  if (!q) return;
  _tripBusy('Searching…');
  try {
    const { data, parsed } = await smartGeoSearch(q, 1);
    if (_tripDraft !== d) return;
    if (data.length) _tripPlace(parseFloat(data[0].lat), parseFloat(data[0].lon), _geoLabelFor(data[0], parsed));
    else { renderTrips(); toast('Location not found'); }
  } catch (e) { if (_tripDraft === d) renderTrips(); toast('Search failed'); }
}
function saveTrip() {
  const d = _tripDraft;
  if (!d) return;
  const t = { lat: d.lat, lon: d.lon, name: d.name, start: d.start, end: d.end }, bad = tripCheck(t);
  if (bad) { toast('⚠️ ' + bad); return; }
  const a = getTrips(), same = a.findIndex((x, i) => i !== d.idx && Math.abs(x.lat - t.lat) < 0.01 && Math.abs(x.lon - t.lon) < 0.01);
  if (same >= 0) { toast('You already have a trip there — edit that one'); return; }
  if (d.idx != null && a[d.idx]) a[d.idx] = t; else a.push(t);
  _saveTrips(a);
  _tripDraft = null;
  return _tripApply('🧳 Trip alerts set: ' + t.name + ', ' + tripDates(t));
}
function removeTrip(idx) {
  const a = getTrips(), t = a[idx];
  if (!t) return;
  a.splice(idx, 1);
  _saveTrips(a);
  _tripDraft = null;
  renderTrips();
  toast('🧳 Trip alerts removed: ' + t.name);
  if (_getPushSub()) syncPushAlerts();
}
function renderTrips() {
  const el = document.getElementById('trip-list'), add = document.getElementById('trip-add-btn');
  if (!el) return;
  const trips = getTrips(), d = _tripDraft;
  if (add) add.style.display = d || trips.length >= TRIP_MAX ? 'none' : '';
  let h = '';
  trips.forEach((t, i) => {
    if (d && d.idx === i) return;
    const st = tripStatus(t);
    h += `<div class="trip-row"><span>${st.ok ? '🔔' : '⚠️'}</span><div class="trip-main"><div class="trip-name">${escHtml(t.name)}</div>
      <div class="trip-sub">${escHtml(tripDates(t))} · <b class="${st.ok ? 'trip-ok' : 'trip-warn'}">${escHtml(st.text)}</b></div></div>
      ${st.ok ? '' : `<button class="trip-mini" onclick="_tripApply('🧳 Trip alerts are set')">Turn on</button>`}
      <button class="trip-mini" onclick="openTripForm(${i})" aria-label="Edit trip">✏️</button><button class="trip-mini" onclick="removeTrip(${i})" aria-label="Remove trip">✕</button></div>`;
  });
  if (d) h += `<div class="trip-form">
      <div class="trip-sub">Where</div>
      <div class="trip-name" id="trip-place">${d.lat != null ? '📍 ' + escHtml(d.name) : 'Pick a place below'}</div>
      <div class="trip-btns"><button onclick="tripUseHere()">👁️ Viewing now</button><button onclick="tripUseGps()">🛰️ GPS</button><button onclick="tripUseMap()">📌 Map</button></div>
      <div class="trip-find"><input type="text" id="trip-q" placeholder="City, ZIP, or address" autocomplete="off" onkeydown="if(event.key==='Enter'){event.preventDefault();tripSearch()}"><button onclick="tripSearch()" aria-label="Search">🔍</button></div>
      <div class="trip-dates"><label>First day<input type="date" value="${d.start}" onchange="_tripDraft.start=this.value"></label><label>Last day<input type="date" value="${d.end}" onchange="_tripDraft.end=this.value"></label></div>
      <div class="trip-btns"><button onclick="closeTripForm()">Cancel</button><button class="trip-save" onclick="saveTrip()">🔔 Save trip</button></div></div>`;
  if (!h) h = '<div class="trip-sub" style="padding:4px">Going somewhere? Get phone alerts for that place on just those days. It turns itself off after.</div>';
  el.innerHTML = h;
}
// On open: finished trips go away, and one the server does not have yet is sent again
function tripsOnOpen() {
  const before = _readTrips().length, left = getTrips();
  if (!_getPushSub()) return;
  if (left.length !== before || left.some(t => !tripStatus(t).ok)) syncPushAlerts();
}
if (typeof window !== 'undefined') setTimeout(() => { try { tripsOnOpen(); } catch (e) {} }, 5000);
