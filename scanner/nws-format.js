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
