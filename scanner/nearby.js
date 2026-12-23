// v8.42 (owner, Dec 23): what makes the full scan run every 5 minutes, and which
// official alerts skip the push queue.
//   * a radar cell of 48+ dBZ within 50 mi, or
//   * an official storm watch or warning within 50 mi
// The pushes themselves still depend only on alerts AT the user's location.

export const NEAR_MI = 50;
export const NEAR_DBZ = 48;
const UA = { 'User-Agent': 'StormTracker/1.0 (github.com/CAPFlyingFun/StormTracker)', Accept: 'application/geo+json' };

// New ones are pushed at once, and the worker's one-minute check looks for these
// same events — keep in step with PRIORITY_EVENTS in worker/index.js (tested).
export const PRIORITY_EVENTS = [
  'Tornado Warning', 'Severe Thunderstorm Warning', 'Flash Flood Warning',
  'Tornado Watch', 'Severe Thunderstorm Watch', 'Flash Flood Watch',
];
export const isPriorityAlert = ev => PRIORITY_EVENTS.includes(String(ev || ''));
// Order inside one push category, so a Tornado Watch headlines over a Flood Watch
export function alertRank(ev) { const i = PRIORITY_EVENTS.indexOf(String(ev || '')); return i < 0 ? PRIORITY_EVENTS.length : i; }

// Same alert across updates: office + phenomenon + significance + event number.
// The NWS gives every update a new id; this key stays put, so an update to a
// watch already sent is not "new".
export function vtecKey(props) {
  const v = props && props.parameters && props.parameters.VTEC;
  const m = String((Array.isArray(v) ? v[0] : v) || '').match(/^\/[A-Z]\.[A-Z]{3}\.([A-Z]{4})\.([A-Z]{2})\.([A-Z])\.(\d{4})\./);
  return m ? m.slice(1).join('.') : null;
}

const WARNINGS = ['Tornado Warning', 'Severe Thunderstorm Warning', 'Flash Flood Warning', 'Extreme Wind Warning', 'Snow Squall Warning', 'Special Marine Warning', 'Flood Warning', 'Hurricane Warning', 'Tropical Storm Warning'];
const STORM_ALERT = /(tornado|thunderstorm|flood|extreme wind|snow squall|special marine|hurricane|tropical storm|storm surge).*(watch|warning)$/i;
export const isStormAlert = ev => STORM_ALERT.test(String(ev || ''));

export function strongCellNear(cells, mi = NEAR_MI, dbz = NEAR_DBZ) {
  return (cells || []).some(c => c.dbz >= dbz && c.distance <= mi);
}

// Miles from a point to a GeoJSON polygon / multipolygon (0 when inside)
export function milesToGeometry(lat, lon, geom) {
  if (!geom || !geom.coordinates) return Infinity;
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
  const kx = 69.17 * Math.cos(lat * Math.PI / 180), ky = 69;
  let best = Infinity;
  for (const poly of polys) {
    const ring = (poly && poly[0]) || [];
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const x1 = (ring[j][0] - lon) * kx, y1 = (ring[j][1] - lat) * ky, x2 = (ring[i][0] - lon) * kx, y2 = (ring[i][1] - lat) * ky;
      if ((y1 > 0) !== (y2 > 0) && 0 < (x1 - x2) * (0 - y2) / (y1 - y2) + x2) inside = !inside;
      const dx = x2 - x1, dy = y2 - y1, len = dx * dx + dy * dy;
      const t = len ? Math.max(0, Math.min(1, -(x1 * dx + y1 * dy) / len)) : 0;
      best = Math.min(best, Math.hypot(x1 + t * dx, y1 + t * dy));
    }
    if (inside) return 0;
  }
  return best;
}

// 8 points on a circle: watches cover whole counties and carry no polygon, so
// asking at the edge of the range finds one that hasn't reached the user yet.
export function ringPoints(lat, lon, mi = NEAR_MI) {
  return Array.from({ length: 8 }, (_, i) => {
    const a = i * Math.PI / 4;
    return { lat: lat + Math.cos(a) * mi / 69, lon: lon + Math.sin(a) * mi / (69.17 * Math.cos(lat * Math.PI / 180)) };
  });
}

async function getAlerts(query) {
  const r = await fetch('https://api.weather.gov/alerts/active?' + query, { headers: UA, signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error('nws HTTP ' + r.status);
  return (await r.json()).features || [];
}

// Is there an official storm watch or warning within NEAR_MI? `here` = alerts
// already fetched for the point itself. A failed request counts as "not seen".
export async function stormAlertNear(lat, lon, here = [], fetchAlerts = getAlerts) {
  if (here.some(a => isStormAlert(a.event))) return true;
  const warn = await fetchAlerts('event=' + encodeURIComponent(WARNINGS.join(','))).catch(() => []);
  if (warn.some(f => milesToGeometry(lat, lon, f.geometry) <= NEAR_MI)) return true;
  const ring = await Promise.all(ringPoints(lat, lon).map(p => fetchAlerts(`point=${p.lat.toFixed(3)},${p.lon.toFixed(3)}`).catch(() => [])));
  return ring.some(list => list.some(f => isStormAlert(f.properties && f.properties.event)));
}
