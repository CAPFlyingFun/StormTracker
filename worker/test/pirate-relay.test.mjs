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


const KEY = 'test-pirate-key-xyz';
function withFetch(fn) {
  const calls = [];
  const orig = globalThis.fetch;
  globalThis.fetch = async (u) => { calls.push(String(u)); return fn(String(u)); };
  return { calls, restore: () => { globalThis.fetch = orig; } };
}
const req = q => new Request('https://stormtracker-proxy.test/pirate?' + q);

test('relay adds the key, rounds the spot, and caches it', async () => {
  const env = { DB: new FakeD1(), PIRATE_WEATHER_API: KEY };
  const f = withFetch(() => new Response(JSON.stringify({ minutely: { summary: 'Rain for the hour.', data: [] } }), { status: 200 }));
  try {
    const r1 = await worker.fetch(req('lat=30.4213&lon=-87.2169'), env, { waitUntil() {} });
    assert.equal(r1.status, 200);
    assert.equal(r1.headers.get('X-StormTracker-Cache'), 'miss');
    const body = await r1.text();
    assert.ok(!body.includes(KEY), 'key must not come back to the browser');
    assert.equal(f.calls.length, 1);
    assert.match(f.calls[0], /api\.pirateweather\.net\/forecast\/test-pirate-key-xyz\/30\.42,-87\.22\?/);
    // a nearby point in the same square is served from the cache
    const r2 = await worker.fetch(req('lat=30.4251&lon=-87.2201'), env, { waitUntil() {} });
    assert.equal(r2.headers.get('X-StormTracker-Cache'), 'hit');
    assert.equal(f.calls.length, 1);
  } finally { f.restore(); }
});

test('upstream errors never pass the upstream text (which could echo the key) back', async () => {
  const env = { DB: new FakeD1(), PIRATE_WEATHER_API: KEY };
  const f = withFetch(u => new Response('bad request for ' + u, { status: 401 }));
  try {
    const r = await worker.fetch(req('lat=10&lon=10'), env, { waitUntil() {} });
    assert.equal(r.status, 502);
    assert.ok(!(await r.text()).includes(KEY));
  } finally { f.restore(); }
});

test('monthly cap: no upstream call once the month is used up', async () => {
  const env = { DB: new FakeD1(), PIRATE_WEATHER_API: KEY };
  env.DB.rows.set('pw:usage:' + new Date().toISOString().slice(0, 7), '9000');
  const f = withFetch(() => new Response('{}', { status: 200 }));
  try {
    const r = await worker.fetch(req('lat=20&lon=20'), env, { waitUntil() {} });
    assert.equal(r.status, 429);
    assert.equal(f.calls.length, 0);
  } finally { f.restore(); }
});

test('no key set: a clear 503, no upstream call', async () => {
  const f = withFetch(() => new Response('{}'));
  try {
    const r = await worker.fetch(req('lat=20&lon=20'), { DB: new FakeD1() }, { waitUntil() {} });
    assert.equal(r.status, 503);
    assert.equal(f.calls.length, 0);
  } finally { f.restore(); }
});
