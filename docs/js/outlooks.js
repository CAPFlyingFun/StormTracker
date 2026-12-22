// StormTracker — Official outlooks (v8.35)
//
// Owner, Dec 21 (lodge in north Georgia): AccuWeather warned of flash flooding
// and 60+ mph thunderstorm winds Wednesday-Thursday, and the app showed none
// of the official outlooks behind that. This card shows, for the user's point
// (US only), the three free official products:
//   • SPC convective outlook, Days 1-3 (categorical risk, Marginal..High)
//   • WPC excessive-rainfall outlook, Days 1-5 (Marginal..High)
//   • the local NWS office's Hazardous Weather Outlook text
// It stays hidden when no risk covers the point. Results are kept 30 min.
//
// Level meanings are the agencies' own published definitions (SPC: "Severe
// Thunderstorm Risk Categories"; WPC: "Excessive Rainfall Outlook" key).

const _OL_TTL_MS = 30 * 60000;
const _OL_SPC = d => 'https://www.spc.noaa.gov/products/outlook/day' + d + 'otlk_cat.nolyr.geojson';
// v8.36: the probabilities behind the category. Days 1-2 publish tornado,
// damaging wind and large hail separately; Day 3 publishes one combined
// severe probability. All are "chance of the hazard within 25 miles of a point".
const _OL_SPC_PROB = (d, kind) => 'https://www.spc.noaa.gov/products/outlook/day' + d + 'otlk_' + kind + '.nolyr.geojson';
const _OL_SPC_KINDS = d => d <= 2 ? ['torn', 'wind', 'hail'] : ['prob'];
// WPC's published floor for each excessive-rainfall level
const _OL_WPC_PCT = { 1: 5, 2: 15, 3: 40, 4: 70 };
const _OL_WPC = 'https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer';
const _OL_SPC_LEVELS = {
  MRGL: { n: 1, name: 'Marginal', what: 'isolated severe storms possible' },
  SLGT: { n: 2, name: 'Slight', what: 'scattered severe storms possible' },
  ENH:  { n: 3, name: 'Enhanced', what: 'numerous severe storms possible' },
  MDT:  { n: 4, name: 'Moderate', what: 'widespread severe storms likely' },
  HIGH: { n: 5, name: 'High', what: 'widespread, long-lived severe storms expected' }
};
const _OL_WPC_LEVELS = [
  { re: /^high/i, n: 4, name: 'High', what: 'at least a 70% chance of flash flooding within 25 miles' },
  { re: /^moderate/i, n: 3, name: 'Moderate', what: 'at least a 40% chance of flash flooding within 25 miles' },
  { re: /^slight/i, n: 2, name: 'Slight', what: 'at least a 15% chance of flash flooding within 25 miles' },
  { re: /^marginal/i, n: 1, name: 'Marginal', what: 'at least a 5% chance of flash flooding within 25 miles' }
];

function _olInPoly(lon, lat, ring) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) c = !c;
  }
  return c;
}
function _olCovers(geom, lon, lat) {
  if (!geom) return false;
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
  return polys.some(p => p && p[0] && _olInPoly(lon, lat, p[0]) && !p.slice(1).some(h => _olInPoly(lon, lat, h)));
}
// SPC stamps look like 202612231200 (UTC)
function _olSpcTime(s) {
  const m = String(s || '').match(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})/);
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) : null;
}
// Highest SPC category whose polygon covers the point, or null
function spcRiskAt(geojson, lat, lon) {
  let best = null;
  for (const f of (geojson && geojson.features) || []) {
    const p = f.properties || {}, lv = _OL_SPC_LEVELS[String(p.LABEL || '').toUpperCase()];
    if (!lv || !_olCovers(f.geometry, lon, lat)) continue;
    if (!best || lv.n > best.n) best = Object.assign({ start: _olSpcTime(p.VALID), end: _olSpcTime(p.EXPIRE), issued: _olSpcTime(p.ISSUE) }, lv);
  }
  return best;
}
// Highest probability (percent) whose polygon covers the point, plus whether
// the hatched "significant" area covers it. Labels arrive as "0.15",
// "15% Wind Risk", or a DN of 15 depending on the file.
function _olPct(p) {
  const l = String(p.LABEL == null ? '' : p.LABEL).trim();
  if (/^0?\.\d+$/.test(l)) return Math.round(parseFloat(l) * 100);
  const m = String(p.LABEL2 || '').match(/(\d+(?:\.\d+)?)\s*%/);
  if (m) return Math.round(parseFloat(m[1]));
  if (/^\d+$/.test(l)) return +l;
  if (typeof p.DN === 'number' && p.DN > 0 && p.DN <= 100) return p.DN;
  return null;
}
function spcProbAt(geojson, lat, lon) {
  let pct = 0, sig = false;
  for (const f of (geojson && geojson.features) || []) {
    const p = f.properties || {};
    if (!_olCovers(f.geometry, lon, lat)) continue;
    if (/SIGN/i.test(String(p.LABEL || '') + String(p.LABEL2 || ''))) { sig = true; continue; }
    const v = _olPct(p);
    if (v != null && v > pct) pct = v;
  }
  return { pct, sig };
}

// WPC attributes: outlook "Slight (At Least 15%)", start_time / end_time
function wpcRiskFrom(attrs) {
  if (!attrs || !attrs.outlook) return null;
  const lv = _OL_WPC_LEVELS.find(l => l.re.test(String(attrs.outlook).trim()));
  if (!lv) return null;
  const t = v => { if (v == null) return null; if (typeof v === 'number') return v; const d = Date.parse(String(v).replace(' ', 'T') + (/[zZ]|[+-]\d\d:?\d\d$/.test(String(v)) ? '' : 'Z')); return isNaN(d) ? null : d; };
  return Object.assign({ start: t(attrs.start_time), end: t(attrs.end_time), issued: t(attrs.issue_time), validText: attrs.valid_time || '' }, lv);
}
// The useful part of an HWO: from the first ".DAY ONE" / "This hazardous
// weather outlook" line to the "$$" that ends the segment.
function hwoBody(text) {
  if (!text) return '';
  const t = String(text).replace(/\r/g, '');
  let i = t.search(/\.DAY ONE|This Hazardous Weather Outlook/i);
  if (i < 0) i = 0;
  let j = t.indexOf('$$', i);
  if (j < 0) j = t.length;
  return t.slice(i, j).replace(/\n{3,}/g, '\n\n').trim();
}

async function _olJson(url, ms) {
  const r = await fetch(url, { signal: AbortSignal.timeout(ms || 9000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
async function fetchOutlooks(lat, lon) {
  const out = { lat, lon, at: Date.now(), spc: [], wpc: [], hwo: null, errors: [] };
  await Promise.all([
    ...[1, 2, 3].map(d => _olJson(_OL_SPC(d)).then(async g => {
      const r = spcRiskAt(g, lat, lon);
      if (!r) return;
      r.probs = {};
      await Promise.all(_OL_SPC_KINDS(d).map(k => _olJson(_OL_SPC_PROB(d, k)).then(pg => { r.probs[k] = spcProbAt(pg, lat, lon); })
        .catch(e => out.errors.push('SPC day ' + d + ' ' + k + ': ' + e.message))));
      const vals = Object.values(r.probs).map(x => x.pct);
      r.pct = vals.length ? Math.max(...vals) : null;
      out.spc.push(Object.assign({ day: d }, r));
    })
      .catch(e => out.errors.push('SPC day ' + d + ': ' + e.message))),
    ...[0, 1, 2, 3, 4].map(id => _olJson(_OL_WPC + '/' + id + '/query?geometry=' + lon + ',' + lat +
      '&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=*&returnGeometry=false&f=json')
      .then(j => { const a = j && j.features && j.features[0] && j.features[0].attributes; const r = wpcRiskFrom(a); if (r) out.wpc.push(Object.assign({ day: id + 1 }, r)); })
      .catch(e => out.errors.push('WPC day ' + (id + 1) + ': ' + e.message))),
    (async () => {
      try {
        const pp = (typeof getNwsPointProps === 'function') ? await getNwsPointProps(8000) : null;
        const office = pp && pp.gridId;
        if (!office) return;
        const list = await _olJson('https://api.weather.gov/products/types/HWO/locations/' + office);
        const item = list && list['@graph'] && list['@graph'][0];
        if (!item) return;
        const p = await _olJson(item['@id']);
        const body = hwoBody(p.productText);
        if (body) out.hwo = { office, issued: Date.parse(p.issuanceTime) || null, text: body };
      } catch (e) { out.errors.push('HWO: ' + e.message); }
    })()
  ]);
  out.spc.sort((a, b) => a.day - b.day);
  out.wpc.forEach(r => { r.pct = _OL_WPC_PCT[r.n] || null; });
  out.wpc.sort((a, b) => a.day - b.day);
  if (out.errors.length) console.log('[Outlooks] ' + out.errors.join('; '));
  console.log('[Outlooks] SPC ' + (out.spc.map(r => 'd' + r.day + ' ' + r.name).join(', ') || 'none') +
    ' ' + out.spc.map(r => JSON.stringify(r.probs)).join(' ') + ' · WPC ' + (out.wpc.map(r => 'd' + r.day + ' ' + r.name).join(', ') || 'none') + ' · HWO ' + (out.hwo ? out.hwo.office : 'none'));
  return out;
}

function _olDay(ms) {
  if (ms == null) return '';
  const d = new Date(ms), now = new Date();
  const dayDiff = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
  return dayDiff === 0 ? 'Today' : dayDiff === 1 ? 'Tomorrow' : d.toLocaleDateString([], { weekday: 'long' });
}
function _olClock(ms) {
  if (ms == null) return '';
  const d = new Date(ms);
  return (typeof fmtClock === 'function') ? fmtClock(d) : d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}
function _olSpan(r) {
  if (r.start == null || r.end == null) return r.validText || '';
  return _olDay(r.start) + ' ' + _olClock(r.start) + ' – ' + _olDay(r.end) + ' ' + _olClock(r.end);
}
function _olEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
const _OL_CLR = ['#9ca3af', '#4ade80', '#facc15', '#fb923c', '#ef4444', '#e879f9'];

function outlooksHtml(o) {
  if (!o || (!o.spc.length && !o.wpc.length)) return '';
  // v8.36: lead with the published chance; the level becomes the label
  const head = (what, r, max, plus) => r.pct != null
    ? `${_olEsc(what)}: ${r.pct}%${plus ? '+' : ''} chance <span style="font-weight:500;color:var(--text-muted)">within 25 mi · ${_olEsc(r.name)}, ${r.n} of ${max}</span>`
    : `${_olEsc(what)}: ${_olEsc(r.name)} <span style="font-weight:500;color:var(--text-muted)">(${r.n} of ${max})</span>`;
  const hazards = r => {
    const pr = r.probs || {}, parts = [];
    // SPC's lowest contour is 2% (tornado) or 5% (wind, hail, any): outside it is "under", not zero
    const one = (k, icon, label) => { const x = pr[k]; if (x) parts.push(icon + ' ' + label + ' ' + (x.pct > 0 ? x.pct + '%' : '&lt;' + (k === 'torn' ? 2 : 5) + '%') + (x.sig ? ' <span title="Significant: hatched area" style="color:#f87171">(significant)</span>' : '')); };
    one('wind', '💨', 'Wind'); one('hail', '🧊', 'Hail'); one('torn', '🌪️', 'Tornado'); one('prob', '⛈️', 'Any severe');
    return parts.length ? `<div style="font-size:0.82em;color:var(--text-primary,#e5e7eb);margin-top:1px">${parts.join(' · ')}</div>` : '';
  };
  const row = (icon, what, r, max, srcName, plus, extra) => `<div class="ol-row" style="display:flex;gap:8px;align-items:flex-start;margin:6px 0">
      <span style="font-size:1.2em;line-height:1.2">${icon}</span>
      <div style="flex:1"><div style="font-weight:700;color:${_OL_CLR[r.n] || '#facc15'}">${head(what, r, max, plus)}</div>${extra || ''}
      <div style="font-size:0.82em;color:var(--text-secondary)">${_olEsc(_olSpan(r))} · ${_olEsc(r.what)}</div>
      <div style="font-size:0.7em;color:var(--text-muted)">${_olEsc(srcName)}</div></div></div>`;
  const rows = [
    ...o.spc.map(r => row('⛈️', 'Severe storms', r, 5, 'NOAA Storm Prediction Center · Day ' + r.day + ' outlook', false, hazards(r))),
    ...o.wpc.map(r => row('🌊', 'Flash flooding', r, 4, 'NOAA Weather Prediction Center · Day ' + r.day + ' excessive rainfall outlook', true, ''))
  ].join('');
  const hwo = o.hwo ? `<details style="margin-top:6px"><summary style="cursor:pointer;font-size:0.8em;color:var(--accent-cyan)">NWS Hazardous Weather Outlook (${_olEsc(o.hwo.office)})</summary>
      <div style="white-space:pre-wrap;font-size:0.74em;color:var(--text-secondary);margin-top:6px">${_olEsc(o.hwo.text)}</div></details>` : '';
  return `<div class="ol-card" style="margin:0 0 10px;padding:10px 12px;border:1px solid rgba(250,204,21,0.35);border-radius:12px;background:rgba(250,204,21,0.06)">
    <div style="font-size:0.8em;font-weight:800;letter-spacing:0.08em;color:#facc15;text-transform:uppercase">⚠️ Official outlooks</div>${rows}${hwo}</div>`;
}

function outlooksRenderAll() {
  const o = (typeof S !== 'undefined') ? S._outlooks : null;
  const fresh = o && typeof S !== 'undefined' && Math.abs(o.lat - S.lat) < 0.01 && Math.abs(o.lon - S.lon) < 0.01 ? o : null;
  const html = outlooksHtml(fresh);
  if (typeof document === 'undefined') return html;
  document.querySelectorAll('.outlook-mount').forEach(m => { if (m._ol !== html) { m._ol = html; m.innerHTML = html; m.style.display = html ? '' : 'none'; } });
  return html;
}
// Ticker lines (used by updateThreatTicker) — one per product, highest level
function outlookTickerMsgs() {
  const o = (typeof S !== 'undefined') ? S._outlooks : null;
  if (!o || Math.abs(o.lat - S.lat) >= 0.01 || Math.abs(o.lon - S.lon) >= 0.01) return [];
  const msgs = [], top = a => a.reduce((b, r) => (!b || r.n > b.n ? r : b), null);
  const s = top(o.spc), w = top(o.wpc);
  if (s) msgs.push('⛈️ SPC: ' + (s.pct != null ? s.pct + '% severe-storm chance ' : '') + _olEsc(_olDay(s.start)) + ' (' + _olEsc(s.name) + ')');
  if (w) msgs.push('🌊 WPC: ' + (w.pct != null ? w.pct + '%+ flash-flood chance ' : '') + _olEsc(_olSpan(w)) + ' (' + _olEsc(w.name) + ')');
  return msgs;
}
let _olRunning = false;
function maybeFetchOutlooks() {
  if (typeof S === 'undefined' || S.lat == null || _olRunning) return;
  if (typeof isUSLocation === 'function' && !isUSLocation(S.lat, S.lon)) { S._outlooks = null; outlooksRenderAll(); return; }
  const o = S._outlooks;
  if (o && Math.abs(o.lat - S.lat) < 0.01 && Math.abs(o.lon - S.lon) < 0.01 && Date.now() - o.at < _OL_TTL_MS) { outlooksRenderAll(); return; }
  _olRunning = true;
  const lat = S.lat, lon = S.lon;
  fetchOutlooks(lat, lon).then(r => {
    if (S.lat !== lat || S.lon !== lon) return;
    S._outlooks = r;
    outlooksRenderAll();
    if (typeof updateThreatTicker === 'function') try { updateThreatTicker(); } catch (e) {}
  }).catch(e => console.log('[Outlooks] failed: ' + (e && e.message))).finally(() => { _olRunning = false; });
}
if (typeof window !== 'undefined') Object.assign(window, { maybeFetchOutlooks, outlooksRenderAll, outlookTickerMsgs });
if (typeof module !== 'undefined' && module.exports) module.exports = { spcRiskAt, spcProbAt, wpcRiskFrom, hwoBody, outlooksHtml, _olCovers };
