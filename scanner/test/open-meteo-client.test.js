import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createOpenMeteoClient, estimateWeightedCost, classifyRequest } =
  require('../../docs/js/open-meteo-client.js');

function memoryStorage(seed) {
  const values = new Map(Object.entries(seed || {}));
  return {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
  };
}

function memoryCache() {
  const values = new Map();
  return {
    async get(key) { return values.get(key) || null; },
    async set(key, value) { values.set(key, value); },
  };
}

function response(status, body, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...(headers || {}) },
  });
}

function pressureGridUrl() {
  const coords = Array.from({ length: 19 * 19 }, (_, i) => (20 + i / 100).toFixed(2));
  const query = new URLSearchParams({
    latitude: coords.join(','),
    longitude: coords.join(','),
    hourly: 'pressure_msl,temperature_2m,dew_point_2m,wind_speed_10m,wind_direction_10m',
    past_hours: '12',
    forecast_hours: '24',
  });
  return 'https://api.open-meteo.com/v1/forecast?' + query.toString();
}

test('weighted usage counts every grid location at the one-call minimum', () => {
  assert.equal(estimateWeightedCost(pressureGridUrl()), 361);
  assert.equal(classifyRequest(pressureGridUrl()).kind, 'pressure-grid');
  assert.equal(classifyRequest(pressureGridUrl()).ttlMs, 2 * 60 * 60 * 1000);
});

test('point forecasts and upper winds use separate cache intervals', () => {
  const point = 'https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&hourly=temperature_2m,wind_speed_10m&forecast_days=2';
  const winds = 'https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&current=wind_speed_925hPa,wind_direction_925hPa&forecast_days=1';
  assert.equal(classifyRequest(point).ttlMs, 15 * 60 * 1000);
  assert.equal(classifyRequest(winds).ttlMs, 30 * 60 * 1000);
});

test('provider metadata keeps model data age separate from download time', () => {
  const downloadedAt = Date.UTC(2026, 11, 6, 20, 0);
  const client = createOpenMeteoClient({
    target: {},
    storage: memoryStorage(),
    cache: memoryCache(),
    now: () => downloadedAt,
  });
  const headers = new Headers({
    'X-StormTracker-Fetched-At': String(downloadedAt - 10 * 60000),
    'X-StormTracker-Data-Age-Ms': String(10 * 60000),
  });
  const metadata = client.metadata({ headers });
  assert.equal(metadata.fetchedAt, downloadedAt - 10 * 60000);
  assert.equal(metadata.ageMs, 10 * 60000);
  assert.equal(metadata.downloadedAt, downloadedAt);
});

test('concurrent requests deduplicate and successful responses persist in cache', async () => {
  let calls = 0;
  const client = createOpenMeteoClient({
    target: {},
    storage: memoryStorage(),
    cache: memoryCache(),
    fetchImpl: async () => {
      calls++;
      await new Promise(resolve => setTimeout(resolve, 10));
      return response(200, { hourly: { time: ['2026-12-06T12:00'] } }, { 'X-RateLimit-Cost': '1' });
    },
  });
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&hourly=temperature_2m&forecast_days=1';
  const [first, second] = await Promise.all([client.request(url), client.request(url)]);
  assert.equal(first.status, 200);
  assert.equal(second.status, 200);
  assert.equal(calls, 1);
  const cached = await client.request(url);
  assert.equal(cached.headers.get('X-StormTracker-Cache'), 'HIT');
  assert.equal(calls, 1);
});

test('daily quota exhaustion survives a client restart and pauses until reset', async () => {
  let now = Date.UTC(2026, 11, 6, 12);
  const reset = Date.UTC(2026, 11, 7, 0);
  const storage = memoryStorage();
  const cache = memoryCache();
  let calls = 0;
  const fetchImpl = async () => {
    calls++;
    if (calls === 1) {
      return response(429, { error: true, reason: 'Daily API request limit exceeded' }, {
        'X-RateLimit-Limit': '10000',
        'X-RateLimit-Remaining': '0',
        'X-RateLimit-Window': '86400',
        'X-RateLimit-Reset': String(Math.floor(reset / 1000)),
        'Retry-After': '120',
      });
    }
    return response(200, { current: { temperature_2m: 22 } });
  };
  const makeClient = () => createOpenMeteoClient({ target: {}, storage, cache, fetchImpl, now: () => now, random: () => 0 });
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&current=temperature_2m&forecast_days=1';
  assert.equal((await makeClient().request(url)).status, 429);
  assert.equal((await makeClient().request(url)).status, 429);
  assert.equal(calls, 1);
  const aloftUrl = 'https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&current=wind_speed_925hPa,wind_direction_925hPa&forecast_days=1';
  assert.equal((await makeClient().request(aloftUrl)).status, 429);
  assert.equal(calls, 1);
  now = reset + 1000;
  assert.equal((await makeClient().request(url)).status, 200);
  assert.equal(calls, 2);
});

test('transient 429 honors Retry-After and recovers without a daily lockout', async () => {
  let now = Date.UTC(2026, 11, 6, 12);
  let calls = 0;
  const client = createOpenMeteoClient({
    target: {},
    storage: memoryStorage(),
    cache: memoryCache(),
    now: () => now,
    fetchImpl: async () => {
      calls++;
      return calls === 1
        ? response(429, { error: true, reason: 'Too many concurrent requests' }, { 'Retry-After': '120' })
        : response(200, { current: { temperature_2m: 22 } });
    },
  });
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&current=temperature_2m&forecast_days=1';
  assert.equal((await client.request(url)).status, 429);
  assert.equal((await client.request(url)).status, 429);
  assert.equal(calls, 1);
  now += 121000;
  assert.equal((await client.request(url)).status, 200);
  assert.equal(calls, 2);
});

test('unauthenticated customer endpoint is rejected before any network call', async () => {
  let calls = 0;
  const client = createOpenMeteoClient({
    target: {},
    storage: memoryStorage(),
    cache: memoryCache(),
    fetchImpl: async () => { calls++; return response(200, {}); },
  });
  const result = await client.request('https://customer-api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&current=temperature_2m');
  assert.equal(result.status, 401);
  assert.equal(calls, 0);
});

test('optional model is skipped as estimated use reaches the safe budget', async () => {
  let calls = 0;
  const storage = memoryStorage({
    st_omBudget_v1: JSON.stringify({ day: '2026-12-06', estimatedUsed: 4500, knownUsed: 0, scopes: {} }),
  });
  const client = createOpenMeteoClient({
    target: {},
    storage,
    cache: memoryCache(),
    now: () => Date.UTC(2026, 11, 6, 12),
    fetchImpl: async () => { calls++; return response(200, {}); },
  });
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&current=temperature_2m&models=ncep_hrrr_conus';
  const result = await client.request(url);
  assert.equal(result.status, 503);
  assert.equal(result.headers.get('X-StormTracker-Budget-Deferred'), '1');
  assert.equal(calls, 0);
});

test('all Open-Meteo requests stop at the safe budget, not only expensive grids', async () => {
  let calls = 0;
  const storage = memoryStorage({
    st_omBudget_v1: JSON.stringify({ day: '2026-12-06', estimatedUsed: 6500, knownUsed: 0, scopes: {} }),
  });
  const client = createOpenMeteoClient({
    target: {},
    storage,
    cache: memoryCache(),
    now: () => Date.UTC(2026, 11, 6, 12),
    fetchImpl: async () => { calls++; return response(200, {}); },
  });
  const result = await client.request('https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&current=temperature_2m');
  assert.equal(result.status, 503);
  assert.equal(result.headers.get('X-StormTracker-Budget-Deferred'), '1');
  assert.equal(calls, 0);
});

test('concurrent distinct direct calls reserve quota before either response arrives', async () => {
  let calls = 0;
  const storage = memoryStorage({
    st_omBudget_v1: JSON.stringify({ day: '2026-12-06', estimatedUsed: 6498, knownUsed: 0, scopes: {} }),
  });
  const client = createOpenMeteoClient({
    target: {},
    storage,
    cache: memoryCache(),
    now: () => Date.UTC(2026, 11, 6, 12),
    fetchImpl: async () => {
      calls++;
      await new Promise(resolve => setTimeout(resolve, 10));
      return response(200, { current: { temperature_2m: 22 } });
    },
  });
  const base = 'https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&current=temperature_2m';
  const results = await Promise.all([
    client.request(base),
    client.request(base + '&timezone=UTC'),
    client.request(base + '&timezone=GMT'),
  ]);
  assert.equal(calls, 2);
  assert.equal(results.filter(result => result.status === 503).length, 1);
});

test('shared-cache hits do not count against the browser direct-call estimate', async () => {
  const client = createOpenMeteoClient({
    target: {},
    workerUrl: 'https://worker.example',
    storage: memoryStorage(),
    cache: memoryCache(),
    fetchImpl: async () => response(200, { current: { temperature_2m: 22 } }, {
      'X-StormTracker-Cache': 'HIT',
      'X-StormTracker-Fetched-At': String(Date.UTC(2026, 11, 6, 11)),
      'X-StormTracker-Data-Age-Ms': String(3600000),
    }),
  });
  await client.request('https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&current=wind_speed_925hPa,wind_direction_925hPa&forecast_days=1');
  assert.equal(client.status('weather').estimatedUsed, 0);
});

test('shared grid deferrals do not pause direct point forecasts', async () => {
  let directCalls = 0;
  const client = createOpenMeteoClient({
    target: {},
    workerUrl: 'https://worker.example',
    storage: memoryStorage(),
    cache: memoryCache(),
    fetchImpl: async (url) => {
      if (String(url).includes('/weather')) {
        return response(503, { error: true }, {
          'X-StormTracker-Budget-Deferred': '1',
          'Retry-After': '600',
        });
      }
      directCalls++;
      return response(200, { current: { temperature_2m: 22 } });
    },
  });
  const gridUrl = pressureGridUrl();
  assert.equal((await client.request(gridUrl)).status, 503);
  assert.equal(client.status('grid').blockedUntil > Date.now(), true);
  assert.equal(client.status('weather').blockedUntil, 0);
  const point = await client.request('https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&current=temperature_2m');
  assert.equal(point.status, 200);
  assert.equal(directCalls, 1);
});

test('Open-Meteo can be disabled without blocking NWS, MET Norway, or NEXRAD', async () => {
  let openMeteoCalls = 0, fallbackCalls = 0;
  const target = {
    location: { search: '?disableOpenMeteo=1' },
    fetch: async url => {
      if (String(url).includes('open-meteo.com')) openMeteoCalls++;
      else fallbackCalls++;
      return response(200, { ok: true });
    },
  };
  const { install } = require('../../docs/js/open-meteo-client.js');
  install(target);
  const blocked = await target.fetch('https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&current=temperature_2m');
  const nws = await target.fetch('https://api.weather.gov/points/30,-90');
  const met = await target.fetch('https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=30&lon=-90');
  const radar = await target.fetch('https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/30/50.png');
  assert.equal(blocked.status, 503);
  assert.equal(nws.status, 200);
  assert.equal(met.status, 200);
  assert.equal(radar.status, 200);
  assert.equal(openMeteoCalls, 0);
  assert.equal(fallbackCalls, 3);
});

test('v8.76: our own time limit on the shared cache is not turned into a server error or a pause', async () => {
  const winds = 'https://api.open-meteo.com/v1/forecast?latitude=30&longitude=-90&current=wind_speed_925hPa,wind_direction_925hPa&forecast_days=1';
  let slow = true;
  const client = createOpenMeteoClient({
    target: {}, workerUrl: 'https://worker.example', storage: memoryStorage(), cache: memoryCache(),
    fetchImpl: async (url, init) => {
      if (slow) return new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(init.signal.reason)));
      return response(200, { current: { wind_speed_925hPa: 4 } });
    },
  });
  const hold = setTimeout(() => {}, 2000);   // AbortSignal.timeout alone does not keep Node running
  await assert.rejects(client.request(winds, { signal: AbortSignal.timeout(20) }), /timeout|abort/i);
  clearTimeout(hold);
  assert.ok(!(client.status('weather').blockedUntil > Date.now()), 'no pause after a slow link');
  slow = false;
  assert.equal((await client.request(winds)).status, 200, 'the next try goes straight out');
});
