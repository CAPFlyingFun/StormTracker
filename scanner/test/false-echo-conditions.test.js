// v8.66: what the alert scanner knows of the sky, and that it fails toward keeping echoes.
import test from 'node:test';
import assert from 'node:assert/strict';
const now = Date.now(), J = o => new Response(JSON.stringify(o), { headers: { 'Content-Type': 'application/json' } });
let W;
globalThis.fetch = async u => {
  u = String(u instanceof Request ? u.url : u);
  if (u.includes('/points/')) return J({ properties: { observationStations: 'https://api.weather.gov/st' } });
  if (u.endsWith('/st')) return J({ features: [{ properties: { stationIdentifier: 'KAAA' }, geometry: { coordinates: [-87.2, 30.4] } }] });
  if (u.includes('/observations/latest')) return J({ properties: { timestamp: new Date(now - 18e5).toISOString(), textDescription: W.text, temperature: { value: -2 }, dewpoint: { value: -3 }, windSpeed: { value: W.wind }, windGust: { value: null }, cloudLayers: [{ amount: W.cloud }] } });
  if (u.includes('aviationweather')) return J([]);
  if (u.includes('open-meteo')) return J({ current: { temperature_2m: -2, precipitation: 0, wind_speed_10m: 0 }, hourly: { pressure_msl: [1010, 1011, 1012, 1013, 1014, 1030, 1031, 1032], precipitation: [9, 0, 0, 0, 0, 0, W.rain, 0], precipitation_probability: [90, 0, 0, 0, 0, 0, W.prob, 0] } });
  throw new Error('offline ' + u);
};
const { fetchConditions } = await import('../alerts.js');
const { falseEchoSky } = await import('../detect.js');
const base = { text: 'Clear', wind: 0, cloud: 'CLR', rain: 0, prob: 0 };
let lat = 30.5;
const ask = async o => { W = { ...base, ...o }; lat += 0.05; const c = await fetchConditions(lat, -87.3); return { c, ok: falseEchoSky(c._stations, c._dry, false) }; };
test('clear, calm and dry reads as a false-echo sky; the pressure trend still ends at this hour', async () => {
  const { c, ok } = await ask({}); assert.equal(ok, true); assert.equal(c._baroTrendMb, 3);
});
test('cloud, wind, falling snow or rain due within 3 hours keeps the echoes', async () => {
  for (const o of [{ cloud: 'BKN' }, { cloud: '' }, { wind: 20 }, { text: 'Light Snow' }, { rain: 0.3 }, { prob: 50 }]) assert.equal((await ask(o)).ok, false, JSON.stringify(o));
});
