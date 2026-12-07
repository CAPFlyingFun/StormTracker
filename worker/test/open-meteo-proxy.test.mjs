import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../index.js';

class FakeStatement {
  constructor(db, sql) { this.db = db; this.sql = sql.replace(/\s+/g, ' ').trim(); this.args = []; }
  bind(...args) { this.args = args; return this; }
  async first() {
    if (/SELECT value FROM meta WHERE key = \?/i.test(this.sql)) {
      const value = this.db.rows.get(String(this.args[0]));
      return value == null ? null : { value };
    }
    throw new Error('Unsupported FakeD1 first(): ' + this.sql);
  }
  async run() {
    const sql = this.sql.toUpperCase();
    const a = this.args;
    if (sql.startsWith('CREATE TABLE')) return { meta: { changes: 0 } };
    if (sql.startsWith('INSERT OR IGNORE INTO META')) {
      const key = String(a[0]);
      if (this.db.rows.has(key)) return { meta: { changes: 0 } };
      this.db.rows.set(key, String(a[1]));
      return { meta: { changes: 1 } };
    }
    if (sql.startsWith('INSERT INTO META') && sql.includes("JSON_EXTRACT")) {
      const key = String(a[0]), value = String(a[1]), now = Number(a[2]);
      const current = this.db.rows.get(key);
      if (current != null && Number(JSON.parse(current).until) > now) return { meta: { changes: 0 } };
      this.db.rows.set(key, value);
      return { meta: { changes: 1 } };
    }
    if (sql.startsWith('INSERT INTO META')) {
      this.db.rows.set(String(a[0]), String(a[1]));
      return { meta: { changes: 1 } };
    }
    if (sql.startsWith('UPDATE META SET VALUE = CAST(VALUE AS REAL) + ?')) {
      const [cost, key, repeatedCost, ceiling] = a;
      const current = Number(this.db.rows.get(String(key)) || 0);
      if (current + Number(cost) > Number(ceiling) || Number(cost) !== Number(repeatedCost)) {
        return { meta: { changes: 0 } };
      }
      this.db.rows.set(String(key), String(current + Number(cost)));
      return { meta: { changes: 1 } };
    }
    if (sql.startsWith('UPDATE META SET VALUE = CAST(MAX(0, CAST(VALUE AS REAL) + ?) AS TEXT)')) {
      const [delta, key] = a;
      const current = Number(this.db.rows.get(String(key)) || 0);
      this.db.rows.set(String(key), String(Math.max(0, current + Number(delta))));
      return { meta: { changes: 1 } };
    }
    if (sql.startsWith('UPDATE META SET VALUE = CAST(MAX(CAST(VALUE AS REAL), ?) AS TEXT)')) {
      const [observed, key] = a;
      const current = Number(this.db.rows.get(String(key)) || 0);
      this.db.rows.set(String(key), String(Math.max(current, Number(observed))));
      return { meta: { changes: 1 } };
    }
    if (sql.startsWith('DELETE FROM META')) {
      const [key, token] = a;
      const current = this.db.rows.get(String(key));
      if (current && JSON.parse(current).token === token) {
        this.db.rows.delete(String(key));
        return { meta: { changes: 1 } };
      }
      return { meta: { changes: 0 } };
    }
    throw new Error('Unsupported FakeD1 run(): ' + this.sql);
  }
}

class FakeD1 {
  constructor() { this.rows = new Map(); }
  prepare(sql) { return new FakeStatement(this, sql); }
}

function makeRequest(query) {
  return new Request('https://stormtracker-proxy.test/weather', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-scanner-secret': 'test-scanner-secret' },
    body: JSON.stringify({ path: '/v1/forecast', query }),
  });
}

test('worker shares rounded regional forecasts and keeps source age metadata', async () => {
  const originalFetch = globalThis.fetch;
  let upstreamCalls = 0;
  globalThis.fetch = async url => {
    upstreamCalls++;
    const parsed = new URL(url);
    return new Response(JSON.stringify({
      latitude: Number(parsed.searchParams.get('latitude')),
      longitude: Number(parsed.searchParams.get('longitude')),
      current: { temperature_2m: 22 },
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'X-RateLimit-Cost': '1' },
    });
  };
  try {
    const env = { DB: new FakeD1(), SCANNER_SECRET: 'test-scanner-secret' };
    const first = await worker.fetch(makeRequest('latitude=30.1234&longitude=-90.1234&current=temperature_2m&forecast_days=1'), env, {});
    const second = await worker.fetch(makeRequest('latitude=30.1243&longitude=-90.1244&current=temperature_2m&forecast_days=1'), env, {});
    assert.equal(first.status, 200);
    assert.equal(second.status, 200);
    assert.equal(second.headers.get('X-StormTracker-Cache'), 'HIT');
    assert.equal(Number(second.headers.get('X-StormTracker-Data-Age-Ms')) >= 0, true);
    assert.equal(upstreamCalls, 1);
    assert.match(await first.text(), /"latitude":30\.12/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('worker persists a daily provider quota pause and does not retry upstream', async () => {
  const originalFetch = globalThis.fetch;
  let upstreamCalls = 0;
  globalThis.fetch = async () => {
    upstreamCalls++;
    return new Response(JSON.stringify({ error: true, reason: 'Daily API request limit exceeded' }), {
      status: 429,
      headers: { 'Content-Type': 'application/json', 'X-RateLimit-Window': '86400', 'Retry-After': '120' },
    });
  };
  try {
    const env = { DB: new FakeD1(), SCANNER_SECRET: 'test-scanner-secret' };
    const query = 'latitude=30&longitude=-90&current=temperature_2m&forecast_days=1';
    const first = await worker.fetch(makeRequest(query), env, {});
    const second = await worker.fetch(makeRequest(query), env, {});
    assert.equal(first.status, 429);
    assert.equal(second.status, 429);
    assert.equal(second.headers.get('X-StormTracker-Budget-Deferred'), '1');
    assert.equal(upstreamCalls, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('worker rejects API credentials and arbitrary upstream paths', async () => {
  const env = { DB: new FakeD1(), SCANNER_SECRET: 'test-scanner-secret' };
  const keyResponse = await worker.fetch(makeRequest('latitude=30&longitude=-90&apikey=not-a-real-key'), env, {});
  const pathResponse = await worker.fetch(new Request('https://stormtracker-proxy.test/weather', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path: 'https://example.invalid/', query: '' }),
  }), env, {});
  assert.equal(keyResponse.status, 400);
  assert.equal(pathResponse.status, 400);
});

test('pressure-grid requests reserve 361 weighted calls and defer before the safe limit', async () => {
  const originalFetch = globalThis.fetch;
  let upstreamCalls = 0;
  globalThis.fetch = async () => {
    upstreamCalls++;
    return new Response('[]', { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  try {
    const env = { DB: new FakeD1(), SCANNER_SECRET: 'test-scanner-secret' };
    const lats = [], lons = [];
    for (let j = 0; j < 19; j++) for (let i = 0; i < 19; i++) {
      lats.push((20 + (9 - j) * 1.1).toFixed(3));
      lons.push((-90 + (i - 9) * 1.2).toFixed(3));
    }
    const query = `latitude=${lats.join(',')}&longitude=${lons.join(',')}&hourly=pressure_msl,temperature_2m,dew_point_2m,wind_speed_10m,wind_direction_10m&past_hours=12&forecast_hours=24`;
    const request = await worker.fetch(makeRequest(query), env, {});
    assert.equal(request.status, 200);
    assert.equal(request.headers.get('X-StormTracker-Estimated-Cost'), '361');
    assert.equal(upstreamCalls, 1);

    const cachedKey = [...env.DB.rows.keys()].find(key => key.startsWith('wx:cache:'));
    env.DB.rows.delete(cachedKey);
    const todayKey = 'wx:usage:' + new Date().toISOString().slice(0, 10);
    env.DB.rows.set(todayKey, '6400');
    const deferred = await worker.fetch(makeRequest(query), env, {});
    assert.equal(deferred.status, 503);
    assert.equal(deferred.headers.get('X-StormTracker-Budget-Deferred'), '1');
    assert.equal(upstreamCalls, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('pressure-grid cache refresh stretches as shared quota use increases', async () => {
  const originalFetch = globalThis.fetch;
  let upstreamCalls = 0;
  globalThis.fetch = async () => {
    upstreamCalls++;
    return new Response('[]', { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  try {
    const env = { DB: new FakeD1(), SCANNER_SECRET: 'test-scanner-secret' };
    const lats = [], lons = [];
    for (let j = 0; j < 19; j++) for (let i = 0; i < 19; i++) {
      lats.push((20 + (9 - j) * 1.1).toFixed(3));
      lons.push((-90 + (i - 9) * 1.2).toFixed(3));
    }
    const query = `latitude=${lats.join(',')}&longitude=${lons.join(',')}&hourly=pressure_msl,temperature_2m,dew_point_2m,wind_speed_10m,wind_direction_10m&past_hours=12&forecast_hours=24`;
    await worker.fetch(makeRequest(query), env, {});
    const cacheKey = [...env.DB.rows.keys()].find(key => key.startsWith('wx:cache:'));
    const entry = JSON.parse(env.DB.rows.get(cacheKey));
    entry.fetchedAt = Date.now() - 3 * 3600000;
    env.DB.rows.set(cacheKey, JSON.stringify(entry));
    env.DB.rows.set('wx:usage:' + new Date().toISOString().slice(0, 10), '4000');
    const result = await worker.fetch(makeRequest(query), env, {});
    assert.equal(result.headers.get('X-StormTracker-Cache'), 'HIT');
    assert.equal(upstreamCalls, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
