// Air-mass forecast fallback checks; no weather network or extra packages.
const assert = require('node:assert/strict');
const store = new Map();
global.S = { lat: 41, lon: -87 };
global.window = {};
global.localStorage = {
  getItem: key => store.get(key) ?? null,
  setItem: (key, value) => store.set(key, value),
  removeItem: key => store.delete(key),
};
require('../docs/js/fronts.js');

const now = Date.now();
const times = Array.from({ length: 36 }, (_, i) => now - 12 * 3600000 + i * 3600000);
const fields = ['temperature_2m', 'dew_point_2m', 'pressure_msl',
  'wind_speed_10m', 'wind_direction_10m'];

for (const [fieldIndex, field] of fields.entries()) {
  const values = new Float32Array(25);
  values[12] = fieldIndex + 10;
  S._pgrid ??= { lat: S.lat, lon: S.lon, N: 5, times, fetchedAt: now - 60000 };
  S._pgrid[field] = times.map(() => values);
}
const fromGrid = window.frontMeteogramForLocation();
assert.equal(fromGrid._fromGrid, true);
assert.equal(fromGrid.temperature_2m[12], 10);
assert.ok(Math.abs(fromGrid._ageMs - 60000) < 1000);
assert.equal(fromGrid.provider, 'Open-Meteo');
assert.equal(fromGrid._sourceLabel, 'Open-Meteo regional pressure grid');
assert.equal(fromGrid.validFrom, times[0]);
assert.equal(fromGrid.modelInitializationAvailable, false);

S._pgrid = null;
const cached = {
  lat: S.lat, lon: S.lon, fetchedAt: now - 45 * 60000, times,
  temperature_2m: times.map(() => 10),
  dew_point_2m: times.map(() => 4),
  pressure_msl: times.map(() => 1010),
  wind_speed_10m: times.map(() => 8),
  wind_direction_10m: times.map(() => 220),
};
store.set('st_frontMeteogram', JSON.stringify(cached));
S._pmet = null;
const fromCache = window.frontMeteogramForLocation();
assert.equal(fromCache._fromGrid, false);
assert.ok(fromCache._ageMs > 30 * 60000);
assert.equal(fromCache.wind_direction_10m[0], 220);
assert.equal(fromCache.provider, 'Open-Meteo');
assert.equal(fromCache._sourceLabel, 'Open-Meteo cached point forecast');

S._pmet = {
  ...cached, fetchedAt: now - 1000, downloadedAt: now - 500,
  provider: 'Open-Meteo', sourceLabel: 'Open-Meteo point forecast',
  validFrom: times[0], validTo: times.at(-1),
};
const fromPoint = window.frontMeteogramForLocation();
assert.equal(fromPoint._sourceLabel, 'Open-Meteo point forecast');
assert.ok(fromPoint._downloadAgeMs >= 500 && fromPoint._downloadAgeMs < 1000);
S._pmet = null;

S._pmet = null;
store.clear();
const localTimes = times.map(t => new Date(t).toISOString().slice(0, 19));
S._lastWeatherLat = S.lat;
S._lastWeatherLon = S.lon;
S._lastWeatherFetch = now;
S._lastWeatherData = { timezone: 'UTC' };
S._hourlyData = {
  time: localTimes,
  temperature_2m: times.map(() => 20),
  dew_point_2m: times.map(() => 12),
  pressure_msl: times.map(() => 1012),
  wind_speed_10m: times.map(() => 16.09344),
  wind_direction_10m: times.map(() => 225),
};
const fromWeather = window.frontMeteogramForLocation();
assert.equal(fromWeather._fromWeather, true);
assert.ok(Math.abs(fromWeather.wind_speed_10m[0] - 10) < 0.0001,
  'convert weather km/h to the front classifier’s mph');
assert.ok(Math.abs(fromWeather.times[12] - now) < 1000, 'convert the model timezone to real timestamps');
const fmt = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
});
S._lastWeatherData.timezone = 'America/Chicago';
S._hourlyData.time = times.map(t => {
  const p = Object.fromEntries(fmt.formatToParts(new Date(t)).map(x => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}`;
});
const fromLocalTimezone = window.frontMeteogramForLocation();
assert.ok(Math.abs(fromLocalTimezone.times[12] - now) < 1000,
  'convert location-local model hours across time zones');

S._pmet = null;
S._pgrid = null;
S._lastWeatherData = null;
S._hourlyData = null;
store.set('st_frontMeteogram', JSON.stringify({ ...cached, fetchedAt: now - 7 * 3600000 }));
assert.equal(window.frontMeteogramForLocation(), null, 'do not label a forecast older than the stale limit as current guidance');

S.lat = 39;
assert.equal(window.frontMeteogramForLocation(), null, 'never reuse another location’s forecast');

(async () => {
  S.lat = 41;
  S._pmet = null;
  S._pmRunning = false;
  S._pmRetryAt = 0;
  S._pgrid = null;
  store.clear();
  const urls = [];
  global.fetch = async url => {
    urls.push(String(url));
    return { ok: false, status: 429, headers: { get: () => null } };
  };
  S._lastWeatherLat = S.lat;
  S._lastWeatherLon = S.lon;
  S._lastWeatherFetch = Date.now();
  S._lastWeatherData = { timezone: 'UTC' };
  S._hourlyData = {
    time: localTimes,
    temperature_2m: times.map(() => 20),
    dew_point_2m: times.map(() => 12),
    pressure_msl: times.map(() => 1012),
    wind_speed_10m: times.map(() => 16),
    wind_direction_10m: times.map(() => 225),
  };
  window.maybeFetchMeteogram();
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(urls.length, 0, 'reuse the current hourly weather forecast without another API call');
  S._lastWeatherLat = null;
  S._lastWeatherLon = null;
  S._hourlyData = null;
  window.maybeFetchMeteogram();
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(urls.length, 1, 'one rate-limited request per retry window');
  assert.ok(urls[0].includes('api.open-meteo.com'));
  assert.ok(!urls[0].includes('customer-api.open-meteo.com'));
  assert.ok(S._pmRetryAt > Date.now() + 4 * 60000);
  window.maybeFetchMeteogram();
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(urls.length, 1, '429 cooldown prevents repeated requests');
  console.log('PASS air-mass forecast: hourly weather/grid/cache fallbacks, location and timezone checks, and Open-Meteo 429 cooldown');
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
