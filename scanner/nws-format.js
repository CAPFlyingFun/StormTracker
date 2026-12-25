// NWS alert wording, shared by the scanner and the Worker's fast alert path (v8.47)
// so both send the same words. Pure functions, no imports.

// Format an NWS ISO timestamp into a short human local time. When the
// subscriber's IANA zone (`tz`) is known we render in THEIR zone and honor their
// 12h/24h preference (`h24` -> "20:00" vs "8:00 PM"); otherwise we fall back to
// the alert area's own UTC offset (carried in the ISO string). The weekday is
// shown only when the time isn't today in the rendering zone, so a same-day
// window stays compact ("until 8:00 PM") and a later one is unambiguous
// ("until Fri 6:00 PM").
function fmtAlertTime(iso, tz, h24) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  let zone = tz || null;
  if (zone) { try { new Intl.DateTimeFormat('en-US', { timeZone: zone }); } catch (e) { zone = null; } }
  if (zone) {
    const partsOf = dt => {
      const p = new Intl.DateTimeFormat('en-US', { timeZone: zone, weekday: 'short', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', ...(h24 ? { hourCycle: 'h23' } : { hour12: true }) }).formatToParts(dt);
      const g = t => (p.find(x => x.type === t) || {}).value || '';
      return { wd: g('weekday'), md: g('month') + '/' + g('day'), hour: g('hour'), minute: g('minute'), ap: g('dayPeriod') };
    };
    const tp = partsOf(d), np = partsOf(new Date());
    const time = h24 ? `${tp.hour}:${tp.minute}` : `${tp.hour}:${tp.minute}${tp.ap ? ' ' + tp.ap : ''}`;
    return tp.md === np.md ? time : `${tp.wd} ${time}`;
  }
  // No usable subscriber zone: render in the alert area's own UTC offset.
  const m = String(iso).match(/([+-])(\d{2}):?(\d{2})$/);
  const offMin = m ? (m[1] === '-' ? -1 : 1) * (parseInt(m[2], 10) * 60 + parseInt(m[3], 10)) : 0;
  const local = new Date(d.getTime() + offMin * 60000);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  let h = local.getUTCHours();
  const mn = local.getUTCMinutes();
  if (h24) return `${days[local.getUTCDay()]} ${String(h).padStart(2, '0')}:${String(mn).padStart(2, '0')}`;
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${days[local.getUTCDay()]} ${h}:${String(mn).padStart(2, '0')} ${ap}`;
}

// Human "in effect" window for an NWS alert, in the subscriber's zone + format.
// short=true -> "until Wed 8:00 PM" for compact digest lines; short=false -> a
// fuller phrase for a single alert.
function nwsWindow(a, short, tz, h24) {
  const end = fmtAlertTime(a && a.ends, tz, h24);
  const start = fmtAlertTime(a && a.onset, tz, h24);
  const future = a && a.onset && new Date(a.onset).getTime() > Date.now();
  if (short) return end ? `until ${end}` : '';
  if (future && start && end) return `Begins ${start} · until ${end}`;
  if (future && start) return `Begins ${start}`;
  if (end) return `In effect until ${end}`;
  return '';
}

function nwsIcon(event) {
  const e = (event || '').toLowerCase();
  if (e.includes('tornado')) return '🌪️';
  if (e.includes('hurricane')) return '🌀';
  if (e.includes('tropical storm')) return '🌀';
  if (e.includes('severe thunderstorm')) return '⛈️';
  if (e.includes('flood')) return '🌊';
  if (e.includes('fire') || e.includes('red flag')) return '🔥';
  if (e.includes('winter') || e.includes('snow') || e.includes('blizzard') || e.includes('ice')) return '❄️';
  if (e.includes('heat')) return '🥵';
  if (e.includes('wind')) return '💨';
  return '⚠️';
}

export { fmtAlertTime, nwsWindow, nwsIcon };

// v8.63 trip alerts: a watched place may carry a start and end time (ms). Places
// outside their window are skipped; those without one are always on. A phone can have
// 5 saved places plus 3 trips.
export const MAX_LOCS = 8;
export function activeLocs(locs, now = Date.now()) {
  return (Array.isArray(locs) ? locs : []).filter(l => l && !(typeof l.from === 'number' && now < l.from) && !(typeof l.to === 'number' && now >= l.to)).slice(0, MAX_LOCS);
}

// ── What an alert is ABOUT, in the NWS's own words (owner's idea, Dec 24 2026) ──
// A black ice statement reached the phone as "Severe weather warning … seek shelter":
// only the alert's NAME was passed on, and the AI wording guessed the rest. The API
// already carries the text, so take the useful line from it. Every alert type works,
// known or not; the keyword list is for the catch-all types, whose name says nothing.
const TOPICS = [
  ['Tornado possible', '🌪️', /\btornado(?:es)?\b/i],
  ['Landspouts', '🌪️', /\blandspouts?\b/i],
  ['Waterspouts', '🌪️', /\bwaterspouts?\b/i],
  ['Funnel clouds', '🌪️', /\bfunnel clouds?\b/i],
  ['Black ice', '🧊', /\b(black ice|ic(?:y|ing)\b.{0,25}\b(?:roads?|spots?|bridges|conditions)|refreez\w*|flash freeze)\b/i],
  ['Freezing rain', '🧊', /\b(freezing (?:rain|drizzle)|ice accumulations?|glaze)\b/i],
  ['Snow squalls', '🌨️', /\bsnow squalls?\b/i],
  ['Snow', '❄️', /\b(snow(?:fall| showers?)?|flurries|wintry mix|sleet)\b/i],
  ['Hail', '🧊', /\bhail\b/i],
  ['Strong storms', '⛈️', /\b(strong|severe|significant)\s+(?:thunder)?storms?\b/i],
  ['Flooding', '🌊', /\b(flood(?:ing|ed|s)?|ponding of water|excessive runoff)\b/i],
  ['Heavy rain', '🌧️', /\b(heavy (?:rain\w*|downpours?)|torrential)\b/i],
  ['Dense fog', '🌫️', /\b(fog|visibilit(?:y|ies))\b/i],
  ['Gusty winds', '💨', /\b(gusty (?:showers|winds?)|(?:wind )?gusts|strong winds?|high winds?|windy)\b/i],
  ['Wind chill', '🥶', /\b(wind chills?|bitter(?:ly)? cold|very cold|dangerously cold)\b/i],
  ['Frost or freeze', '🥶', /\b(frost|freez(?:e|ing) temperatures|hard freeze|sub-?freezing)\b/i],
  ['Fire danger', '🔥', /\b(fire (?:danger|weather|spread)|wildfires?|low (?:relative )?humidit(?:y|ies))\b/i],
  ['Smoke', '🌫️', /\bsmok[ey]\b/i],
  ['Heat', '🥵', /\b(heat ind(?:ex|ices)|hot temperatures|excessive heat)\b/i],
  ['Rough surf', '🌊', /\b(rip currents?|high surf|rough surf|sneaker waves?)\b/i],
  ['Lightning', '⚡', /\blightning\b/i],
];
const NEGATED = /\b(no longer|not expected|not anticipated|unlikely|little (?:to|or) no|has ended|have ended|will not)\b/i;
const VAGUE = /^(special weather statement|hazardous weather outlook|short term forecast|weather alert)$/i;
const MAX_SAY = 200;

const flat = s => String(s || '').replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
const sentences = s => flat(s).split(/(?<=[a-z0-9)%][.!?])\s+(?=[A-Z])/).map(x => x.trim()).filter(Boolean);
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
function clip(s, max) {
  if (s.length <= max) return s;
  return s.slice(0, max - 1).replace(/[\s,;:.-]*\S*$/, '') + '…';
}
// A long sentence is cut at its commas so the part that names the hazard survives
function around(s, re, max) {
  if (s.length <= max) return s;
  const parts = s.split(/,\s+/);
  let a = parts.findIndex(p => re.test(p)), b = a;
  if (a < 0) return clip(s, max);
  const text = () => parts.slice(a, b + 1).join(', ');
  for (let grew = true; grew;) {
    grew = false;
    if (b + 1 < parts.length && (text() + ', ' + parts[b + 1]).length <= max - 2) { b++; grew = true; }
    else if (a > 0 && (parts[a - 1] + ', ' + text()).length <= max - 2) { a--; grew = true; }
  }
  const t = text();
  if (t.length > max - 2) { const i = Math.max(0, t.search(re) - 60); return '…' + clip(t.slice(i).replace(i ? /^\S*\s/ : /^/, ''), max - 1); }
  return (a > 0 ? '…' : '') + t.replace(/\.$/, '') + (b < parts.length - 1 ? '…' : '.');
}
const fill = (first, rest) => rest && !first.endsWith('…') && (first + ' ' + rest).length <= MAX_SAY ? first + ' ' + rest : first;

// p: the properties of one api.weather.gov alert -> { topic, icon, text }. `topic` and
// `icon` are set only when the alert's own name does not already say what it is.
export function nwsDetail(p) {
  const event = String((p && p.event) || ''), raw = String((p && p.description) || '');
  const out = { topic: '', icon: '', text: '' };
  const field = n => { const m = raw.match(new RegExp('(?:^|\\n)\\s*\\*?\\s*' + n + '\\s*\\.\\.\\.\\s*([\\s\\S]*?)(?=\\n\\s*\\n|\\n\\s*\\*|$)', 'i')); return m ? flat(m[1]) : ''; };
  const dot = s => (s && !/[.!?…]$/.test(s) ? s + '.' : s);
  const what = field('HAZARDS?') || field('WHAT'), impact = field('IMPACTS?');
  const free = sentences(raw.replace(/(?:^|\n)\s*(?:Locations impacted include|\* Locations impacted)[\s\S]*$/i, ''));
  const find = list => { for (const [topic, icon, re] of TOPICS) { const s = list.find(x => re.test(x) && !NEGATED.test(x)); if (s) return { topic, icon, re, s }; } return null; };
  const hit = VAGUE.test(event) ? (what && find([what])) || find(free) : null;
  if (hit) { out.topic = hit.topic; out.icon = hit.icon; }
  if (what) {
    const w = sentences(cap1(dot(what)));
    out.text = fill(clip(w.slice(1).reduce(fill, w[0]), MAX_SAY), sentences(cap1(dot(impact)))[0]);
  } else if (hit) out.text = cap1(around(hit.s, hit.re, MAX_SAY));
  else if (free.length) out.text = clip(free.find(s => s.length > 25 && !/^\S+$|has (?:issued|extended|cancell?ed)/.test(s)) || free[0], MAX_SAY);
  return out;
}
