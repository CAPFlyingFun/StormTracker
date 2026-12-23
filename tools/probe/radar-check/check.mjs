// How the scanner's radar downloads behave from a GitHub runner (Pensacola city, public point)
const lat = 30.42, lon = -87.22;
const tile = (la, lo, z) => { const n = 2 ** z, r = la * Math.PI / 180; return [Math.floor((lo + 180) / 360 * n), Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n)]; };
const get = async (label, url, headers = {}) => { const t = Date.now(); try { const r = await fetch(url, { headers, signal: AbortSignal.timeout(20000) }); const b = await r.arrayBuffer(); console.log(label, r.status, r.headers.get('content-type'), b.byteLength + 'B', (Date.now() - t) + 'ms', r.status !== 200 ? Buffer.from(b).toString().replace(/\s+/g, ' ').slice(0, 160) : ''); } catch (e) { console.log(label, 'ERR', e.name, e.cause && e.cause.code || e.message, (Date.now() - t) + 'ms'); } };
const [x, y] = tile(lat, lon, 8);
for (let round = 1; round <= 3; round++) {
  console.log('round', round);
  await Promise.all([0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => get('iem z8', `https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/${x - 1 + i % 3}/${y - 1 + Math.floor(i / 3)}.png`)));
  await get('iem+UA', `https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/${x}/${y}.png`, { 'User-Agent': 'StormTracker/1.0 (github.com/CAPFlyingFun/StormTracker)' });
  await new Promise(r => setTimeout(r, 6000));
}
await get('rainviewer list', 'https://api.rainviewer.com/public/weather-maps.json');
const rv = await fetch('https://api.rainviewer.com/public/weather-maps.json').then(r => r.json()); const p = rv.radar.past.at(-1).path; const [a, b] = tile(lat, lon, 7);
await Promise.all([0, 1, 2, 3].map(i => get('rv z7', `https://tilecache.rainviewer.com${p}/256/7/${a - (i % 2)}/${b - (i >> 1)}/2/1_1.png`)));
