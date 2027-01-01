// StormTracker Cloudflare Worker
//   1. AWC METAR/TAF proxy (CORS-friendly aviation weather)
//   2. Push-subscription API (D1-backed) for multi-user background storm alerts
//
// D1 binding:   env.DB           (see schema.sql / wrangler.toml)
// Secrets:      env.SCANNER_SECRET      (shared with the GitHub Actions scanner)
//               env.WARPULSE_SHARED_KEY (signs keyless /lightning requests —
//                                        dashboard-added Aug 2026; any wrangler
//                                        deploy binds it to the live version)
//               env.VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY / VAPID_SUBJECT (fast alert
//                                        path; copied from Actions on each deploy)
//
// Public endpoints (called by the static PWA):
//   POST /subscribe     { subscription, lat, lon, name, thresholds, code? } -> { ok, code }
//   POST /unsubscribe   { endpoint }  OR  { code }                          -> { ok }
// Scanner endpoints (require header  x-scanner-secret: <SCANNER_SECRET>):
//   GET  /subscriptions                                                     -> { subscribers:[...] }
//   POST /mark-alert    { endpoint, lastAlert }                             -> { ok }
//   POST /claim-alert   { endpoint, op: claim|done|release, items }         -> { ok, results }

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, x-scanner-secret, X-API-Key',
  'Access-Control-Expose-Headers': 'X-RateLimit-Cost, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Window, X-RateLimit-Reset, Retry-After, X-StormTracker-Cache, X-StormTracker-Fetched-At, X-StormTracker-Data-Age-Ms, X-StormTracker-Estimated-Cost, X-StormTracker-Budget-Deferred',
  'Access-Control-Max-Age': '86400',
};
const WX_DAILY_LIMIT = 10000;
const WX_SAFE_BUDGET = Math.min(6500, WX_DAILY_LIMIT - 500);
const WX_INFLIGHT = new Map();
const WX_CLIENT_RATE = new Map();
import { sendPush, vapidOf } from './webpush.js';
import { nwsWindow, nwsIcon, nwsDetail, activeLocs, MAX_LOCS } from '../scanner/nws-format.js';


function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS },
  });
}

function genCode() {
  // Short, human-shareable, unambiguous alphabet.
  const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += a[Math.floor(Math.random() * a.length)];
  return s;
}

// `code` is UNIQUE in the schema, so a colliding code would make the INSERT
// throw. Return a code that is guaranteed free (ignoring this endpoint's own
// row), regenerating on the rare collision.
async function uniqueCode(env, candidate, selfEndpoint) {
  const taken = async (c) => {
    const row = await env.DB.prepare('SELECT endpoint FROM subscriptions WHERE code = ?').bind(c).first();
    return row && row.endpoint !== selfEndpoint;
  };
  if (candidate && !(await taken(candidate))) return candidate;
  for (let i = 0; i < 8; i++) {
    const c = genCode();
    if (!(await taken(c))) return c;
  }
  return genCode() + Date.now().toString(36).slice(-3).toUpperCase();
}

// --- Per-user OpenAI key encryption at rest -------------------------------
// AI-written push alerts use EACH user's own OpenAI key (never the developer's).
// The key MUST be stored server-side so background alerts can be written while
// the user's browser is closed. To avoid keeping it in plaintext, we AES-GCM
// encrypt it with a key derived from SCANNER_SECRET. The scanner never receives
// it (stripped from /subscriptions) and a D1 dump alone can't decrypt it.
async function _aiCryptoKey(env) {
  const seed = 'stormtracker-aikey:' + (env.SCANNER_SECRET || '');
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(seed));
  return crypto.subtle.importKey('raw', h, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}
async function encAiKey(env, plain) {
  try {
    if (!plain) return null;
    const key = await _aiCryptoKey(env);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(plain)));
    const out = new Uint8Array(iv.length + ct.length);
    out.set(iv); out.set(ct, iv.length);
    let bin = '';
    for (let i = 0; i < out.length; i++) bin += String.fromCharCode(out[i]);
    return 'enc:' + btoa(bin);
  } catch (e) { return null; }
}
async function decAiKey(env, blob) {
  try {
    if (typeof blob !== 'string' || !blob) return null;
    if (!blob.startsWith('enc:')) return blob; // tolerate a legacy/plaintext value
    const raw = Uint8Array.from(atob(blob.slice(4)), c => c.charCodeAt(0));
    const iv = raw.slice(0, 12), ct = raw.slice(12);
    const key = await _aiCryptoKey(env);
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
    return new TextDecoder().decode(pt);
  } catch (e) { return null; }
}

// Reliable scan scheduler. GitHub Actions' own cron is best-effort and skips
// runs constantly, so the dependable cadence comes from THIS Worker's Cloudflare
// Cron Trigger (every minute since v8.42; scans still go out every 5-15 min). On a due tick we just poke the existing
// GitHub Actions scanner via workflow_dispatch — the scan itself still runs there
// (it has the VAPID + scanner secrets). Needs the `GH_DISPATCH_TOKEN` secret
// (a GitHub token with repo/actions:write). The GitHub-side cron stays as a
// flaky backup; the per-alert cooldown + workflow concurrency make overlap safe.
async function triggerScan(env) {
  if (!env.GH_DISPATCH_TOKEN) { console.warn('GH_DISPATCH_TOKEN not set — skipping scan dispatch'); return false; }
  const url = 'https://api.github.com/repos/CAPFlyingFun/StormTracker/actions/workflows/storm-scan.yml/dispatches';
  const opts = {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${env.GH_DISPATCH_TOKEN}`,
      'Accept': 'application/vnd.github+json',
      'User-Agent': 'stormtracker-cron',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ ref: 'main' }),
  };
  // Retry transient failures (network blip / 5xx / rate limit) so a single
  // hiccup doesn't silently drop a 5-min tick. A 4xx (bad token/ref) is fatal
  // and won't self-heal — log and bail rather than hammer the API.
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fetch(url, opts);
      if (r.status === 204) { console.log(`scan dispatched (attempt ${attempt})`); return true; }
      const body = (await r.text()).slice(0, 200);
      if (r.status >= 400 && r.status < 500 && r.status !== 429) {
        console.warn(`scan dispatch fatal: HTTP ${r.status} ${body}`); return false;
      }
      console.warn(`scan dispatch attempt ${attempt} failed: HTTP ${r.status} ${body}`);
    } catch (e) {
      console.warn(`scan dispatch attempt ${attempt} error: ${e.message}`);
    }
    if (attempt < 3) await new Promise(res => setTimeout(res, 1500 * attempt));
  }
  console.warn('scan dispatch gave up after 3 attempts');
  return false;
}

// ── Adaptive scan cadence ────────────────────────────────────────────────────
// The Cloudflare cron fires every minute (v8.42), but we only DISPATCH
// a GitHub scan when it's actually due. After each scan the scanner reports the
// strongest weather tier it saw; we translate that into how soon to run again:
//   red (storm inbound) = 5 min · yellow (rain in radius) = 10 · green (calm) = 15
// so calm weather scans a third as often (and stops the every-5-min churn),
// while an active storm still gets the fast 5-min cadence.
const TIER_MIN = { red: 5, yellow: 10, green: 15 };
const CADENCE_STEPS = [5, 10, 15]; // fast → slow
// A scan finishes ~1 min AFTER its tick, so we anchor "next due" to the dispatch
// tick (not the report time) and shave a little grace off, so a tick that lands a
// few seconds early still counts. With the one-minute cron the grace must stay
// under a minute, or a 5-min cadence would run every 4.
const CADENCE_GRACE_MS = 20000;

async function metaGet(env, key) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)').run();
  const row = await env.DB.prepare('SELECT value FROM meta WHERE key = ?').bind(key).first();
  return row ? row.value : null;
}
async function metaSet(env, key, value) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)').run();
  await env.DB
    .prepare('INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
    .bind(key, String(value)).run();
}

// Open-Meteo's free quota counts weighted locations, not just HTTP requests.
// Keep this estimator in sync with docs/js/open-meteo-client.js; it is the
// fallback whenever the provider omits its cost headers.
function _wxEstimateCost(path, params) {
  const lats = (params.get('latitude') || '').split(',').filter(Boolean);
  const lons = (params.get('longitude') || '').split(',').filter(Boolean);
  const locations = Math.max(1, lats.length, lons.length);
  if (path === '/v1/elevation') return locations;
  const fields = ['current', 'minutely_15', 'hourly', 'daily', 'weekly', 'monthly'];
  const variables = fields.reduce((sum, field) => sum + (params.get(field) || '').split(',').filter(Boolean).length, 0);
  const modelCount = (params.get('models') || '').split(',').filter(Boolean).length || 1;
  const days = Math.max(1,
    Number(params.get('past_days') || 0) + Number(params.get('forecast_days') || 0),
    (Number(params.get('past_hours') || 0) + Number(params.get('forecast_hours') || 0)) / 24);
  return locations * Math.max(1, (variables * modelCount / 10) * Math.max(1, days / 14));
}

function _wxHash(value) {
  // Two independent 32-bit hashes keep D1 keys short without retaining raw
  // coordinates or long multi-location query strings.
  let a = 2166136261, b = 2246822519;
  for (let i = 0; i < value.length; i++) {
    const c = value.charCodeAt(i);
    a = Math.imul(a ^ c, 16777619);
    b = Math.imul(b ^ (c + i), 3266489917);
  }
  return (a >>> 0).toString(36) + (b >>> 0).toString(36);
}

function _wxNormalizeParams(params) {
  const lats = (params.get('latitude') || '').split(',').filter(Boolean).map(Number);
  const lons = (params.get('longitude') || '').split(',').filter(Boolean).map(Number);
  if (!lats.length || !lons.length || lats.some(v => !Number.isFinite(v)) || lons.some(v => !Number.isFinite(v))) {
    throw new Error('valid latitude and longitude are required');
  }
  const count = Math.max(lats.length, lons.length);
  if (count === 1) {
    params.set('latitude', (Math.round(lats[0] * 100) / 100).toFixed(2));
    params.set('longitude', (Math.round(lons[0] * 100) / 100).toFixed(2));
    return;
  }
  // Multi-point weather grids are shared by shifting the whole grid to a
  // quarter-degree center. This retains spacing/order and never stores the
  // device's exact location in D1.
  const n = Math.round(Math.sqrt(count));
  if (n * n === count && lats.length === count && lons.length === count) {
    const center = Math.floor(n / 2) * n + Math.floor(n / 2);
    const targetLat = Math.round(lats[center] * 4) / 4;
    const targetLon = Math.round(lons[center] * 4) / 4;
    const dLat = targetLat - lats[center], dLon = targetLon - lons[center];
    params.set('latitude', lats.map(v => (v + dLat).toFixed(3)).join(','));
    params.set('longitude', lons.map(v => (v + dLon).toFixed(3)).join(','));
    return;
  }
  params.set('latitude', lats.map(v => (Math.round(v * 100) / 100).toFixed(2)).join(','));
  params.set('longitude', lons.map(v => (Math.round(v * 100) / 100).toFixed(2)).join(','));
}

function _wxKind(path, params) {
  const count = Math.max((params.get('latitude') || '').split(',').filter(Boolean).length,
    (params.get('longitude') || '').split(',').filter(Boolean).length);
  if (path === '/v1/elevation') return 'elevation';
  if (path === '/v1/marine') return 'marine';
  if (count > 1) return 'pressure-grid';
  if (Number(params.get('past_days') || 0) >= 20) return 'history';
  if (/wind_speed_(925|850|700|500|300)hPa/.test(params.get('current') || '')) return 'winds-aloft';
  if (/hrrr/i.test(params.get('models') || '')) return 'optional-model';
  return 'point-forecast';
}

function _wxBaseTtl(kind) {
  if (kind === 'pressure-grid') return 2 * 3600000;
  if (kind === 'winds-aloft') return 30 * 60000;
  if (kind === 'point-forecast' || kind === 'optional-model') return 15 * 60000;
  if (kind === 'history') return 6 * 3600000;
  if (kind === 'marine') return 30 * 60000;
  return 7 * 86400000;
}

async function _wxUsage(env) {
  const key = 'wx:usage:' + new Date().toISOString().slice(0, 10);
  const raw = await metaGet(env, key);
  return { key, used: Math.max(0, Number(raw) || 0) };
}

async function _wxReserve(env, key, cost, ceiling) {
  await env.DB.prepare('INSERT OR IGNORE INTO meta (key, value) VALUES (?, ?)').bind(key, '0').run();
  const result = await env.DB.prepare(
    'UPDATE meta SET value = CAST(value AS REAL) + ? WHERE key = ? AND CAST(value AS REAL) + ? <= ?'
  ).bind(cost, key, cost, ceiling).run();
  return Number(result && result.meta && result.meta.changes) > 0;
}

async function _wxAdjustUsage(env, key, delta) {
  await env.DB.prepare('UPDATE meta SET value = CAST(MAX(0, CAST(value AS REAL) + ?) AS TEXT) WHERE key = ?')
    .bind(delta, key).run();
}

async function _wxMaxUsage(env, key, observed) {
  await env.DB.prepare('UPDATE meta SET value = CAST(MAX(CAST(value AS REAL), ?) AS TEXT) WHERE key = ?')
    .bind(observed, key).run();
}

function _wxRateLimited(ip, now) {
  const key = _wxHash(ip || 'unknown');
  let bucket = WX_CLIENT_RATE.get(key);
  if (!bucket || now - bucket.startedAt >= 60000) {
    bucket = { startedAt: now, count: 0 };
    WX_CLIENT_RATE.set(key, bucket);
  }
  bucket.count++;
  if (WX_CLIENT_RATE.size > 2048) {
    for (const [entryKey, entry] of WX_CLIENT_RATE) {
      if (now - entry.startedAt > 120000) WX_CLIENT_RATE.delete(entryKey);
    }
  }
  return bucket.count > 60;
}

function _wxResponse(body, status, headers) {
  return new Response(body, {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...CORS, ...(headers || {}) },
  });
}

function _wxStaleResponse(entry, now, stale) {
  return _wxResponse(entry.body, 200, {
    'X-StormTracker-Cache': stale ? 'STALE' : 'HIT',
    'X-StormTracker-Fetched-At': String(entry.fetchedAt),
    'X-StormTracker-Data-Age-Ms': String(Math.max(0, now - entry.fetchedAt)),
    'X-StormTracker-Estimated-Cost': String(entry.cost || 0),
  });
}

async function _weatherApi(request, env) {
  if (!env.DB) {
    return _wxResponse(JSON.stringify({ error: true, reason: 'weather cache database unavailable' }), 503,
      { 'X-StormTracker-Budget-Deferred': '1', 'Retry-After': '60' });
  }
  let body;
  try { body = await request.json(); } catch (_) { return json({ error: 'bad json' }, 400); }
  const path = body && body.path;
  if (!['/v1/forecast', '/v1/marine', '/v1/elevation'].includes(path)) return json({ error: 'unsupported weather path' }, 400);
  if (typeof body.query !== 'string' || body.query.length > 20000) return json({ error: 'invalid weather query' }, 400);
  const params = new URLSearchParams(body.query);
  if (params.has('apikey')) return json({ error: 'API keys must not be sent through the public weather cache' }, 400);
  try { _wxNormalizeParams(params); } catch (error) { return json({ error: error.message }, 400); }
  const kind = _wxKind(path, params);
  const locations = Math.max((params.get('latitude') || '').split(',').filter(Boolean).length,
    (params.get('longitude') || '').split(',').filter(Boolean).length);
  if (locations > 361 || (params.get('forecast_days') && Number(params.get('forecast_days')) > 10)
    || (params.get('past_days') && Number(params.get('past_days')) > 31)) {
    return json({ error: 'weather request exceeds the public cache limits' }, 400);
  }
  params.sort();
  const canonical = path + '?' + params.toString();
  const cacheKey = 'wx:cache:' + _wxHash(canonical);
  const now = Date.now();
  const usage = await _wxUsage(env);
  const ratio = usage.used / WX_SAFE_BUDGET;
  let ttl = _wxBaseTtl(kind);
  if (kind === 'pressure-grid') {
    if (ratio >= 0.7) ttl = 6 * 3600000;
    else if (ratio >= 0.45) ttl = 4 * 3600000;
  }
  let cached = null;
  try {
    const raw = await metaGet(env, cacheKey);
    if (raw) cached = JSON.parse(raw);
  } catch (_) {}
  if (cached && now - cached.fetchedAt <= ttl) return _wxStaleResponse(cached, now, false);

  let blocked = null;
  try { blocked = JSON.parse((await metaGet(env, 'wx:blocked')) || 'null'); } catch (_) {}
  if (blocked && Number(blocked.until) > now) {
    if (cached && now - cached.fetchedAt <= 6 * 3600000) return _wxStaleResponse(cached, now, true);
    return _wxResponse(JSON.stringify({ error: true, reason: 'Open-Meteo paused until quota reset or retry time.' }), 429,
      { 'X-StormTracker-Budget-Deferred': '1', 'Retry-After': String(Math.ceil((blocked.until - now) / 1000)) });
  }
  if (cached && now - cached.fetchedAt <= 6 * 3600000
    && (kind === 'pressure-grid' && ratio >= 0.85 || kind === 'optional-model' && ratio >= 0.65)) {
    return _wxStaleResponse(cached, now, true);
  }

  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const isScanner = !!(env.SCANNER_SECRET && request.headers.get('x-scanner-secret') === env.SCANNER_SECRET);
  if (!isScanner && _wxRateLimited(ip, now)) {
    return _wxResponse(JSON.stringify({ error: true, reason: 'weather cache request rate limited' }), 429,
      { 'Retry-After': '60', 'X-StormTracker-Budget-Deferred': '1' });
  }

  const inflight = WX_INFLIGHT.get(cacheKey);
  if (inflight) return (await inflight).clone();
  const promise = (async () => {
    const leaseKey = 'wx:lease:' + cacheKey.slice('wx:cache:'.length);
    const token = `${now}-${Math.random().toString(36).slice(2)}`;
    let hasLease = false;
    try {
      const lease = await env.DB.prepare(
        "INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value WHERE CAST(json_extract(meta.value, '$.until') AS INTEGER) <= ?"
      ).bind(leaseKey, JSON.stringify({ token, until: now + 20000 }), now).run();
      hasLease = Number(lease && lease.meta && lease.meta.changes) > 0;
      if (!hasLease) {
        for (let i = 0; i < 8; i++) {
          await new Promise(resolve => setTimeout(resolve, 250));
          const raw = await metaGet(env, cacheKey);
          if (raw) {
            const fresh = JSON.parse(raw);
            if (Date.now() - fresh.fetchedAt <= ttl) return _wxStaleResponse(fresh, Date.now(), false);
          }
        }
        if (cached && Date.now() - cached.fetchedAt <= 6 * 3600000) return _wxStaleResponse(cached, Date.now(), true);
        return _wxResponse(JSON.stringify({ error: true, reason: 'regional weather refresh already in progress' }), 503,
          { 'Retry-After': '5', 'X-StormTracker-Budget-Deferred': '1' });
      }

      const estimatedCost = _wxEstimateCost(path, params);
      const ceiling = WX_SAFE_BUDGET;
      const reserved = await _wxReserve(env, usage.key, estimatedCost, ceiling);
      if (!reserved) {
        if (cached && Date.now() - cached.fetchedAt <= 6 * 3600000) return _wxStaleResponse(cached, Date.now(), true);
        return _wxResponse(JSON.stringify({ error: true, reason: 'daily weather budget reached; using independent fallbacks' }), 503,
          { 'X-StormTracker-Budget-Deferred': '1', 'Retry-After': '600' });
      }

      const host = path === '/v1/marine' ? 'https://marine-api.open-meteo.com' : 'https://api.open-meteo.com';
      let upstream;
      try {
        upstream = await fetch(host + path + '?' + params.toString(), {
          headers: { Accept: 'application/json', 'User-Agent': 'StormTracker weather cache' },
        });
      } catch (error) {
        await _wxAdjustUsage(env, usage.key, -estimatedCost);
        if (cached && Date.now() - cached.fetchedAt <= 6 * 3600000) return _wxStaleResponse(cached, Date.now(), true);
        return _wxResponse(JSON.stringify({ error: true, reason: 'Open-Meteo network request failed' }), 502,
          { 'X-StormTracker-Budget-Deferred': '1' });
      }
      const rawQuotaCost = upstream.headers.get('X-RateLimit-Cost');
      const quotaCost = rawQuotaCost == null ? NaN : Number(rawQuotaCost);
      const actualCost = Number.isFinite(quotaCost) && quotaCost >= 0 ? quotaCost : estimatedCost;
      if (upstream.status === 429) {
        await _wxAdjustUsage(env, usage.key, -estimatedCost);
        const windowSeconds = Number(upstream.headers.get('X-RateLimit-Window')) || 0;
        const resetSeconds = Number(upstream.headers.get('X-RateLimit-Reset')) || 0;
        const retryRaw = upstream.headers.get('Retry-After');
        const retrySeconds = Number(retryRaw);
        const retryDate = Date.parse(retryRaw || '');
        const retryMs = Number.isFinite(retrySeconds) && retrySeconds > 0 ? retrySeconds * 1000
          : Number.isFinite(retryDate) ? Math.max(0, retryDate - now) : 0;
        let reason = '';
        try { reason = (await upstream.clone().json()).reason || ''; } catch (_) {}
        const daily = windowSeconds >= 43200 || /daily.{0,30}(limit|quota)|(?:limit|quota).{0,30}daily/i.test(reason);
        const until = daily
          ? Math.max(resetSeconds * 1000, Date.UTC(new Date(now).getUTCFullYear(), new Date(now).getUTCMonth(), new Date(now).getUTCDate() + 1) + 10 * 60000)
          : now + Math.max(30000, retryMs);
        await metaSet(env, 'wx:blocked', JSON.stringify({ until, reason: daily ? 'daily-quota' : 'transient-rate-limit' }));
        const headers = new Headers(upstream.headers);
        headers.set('X-StormTracker-Budget-Deferred', '1');
        headers.set('Retry-After', String(Math.max(1, Math.ceil((until - now) / 1000))));
        headers.set('Cache-Control', 'no-store');
        Object.entries(CORS).forEach(([key, value]) => headers.set(key, value));
        return new Response(await upstream.text(), { status: 429, headers });
      }
      await _wxAdjustUsage(env, usage.key, actualCost - estimatedCost);
      const rateWindow = Number(upstream.headers.get('X-RateLimit-Window')) || 0;
      const rateLimit = Number(upstream.headers.get('X-RateLimit-Limit'));
      const remaining = Number(upstream.headers.get('X-RateLimit-Remaining'));
      if (rateWindow >= 43200 && Number.isFinite(rateLimit) && Number.isFinite(remaining)) {
        await _wxMaxUsage(env, usage.key, rateLimit - remaining);
      }
      const text = await upstream.text();
      const fetchedAt = Date.now();
      if (upstream.ok && text.length < 1800000) {
        try {
          await metaSet(env, cacheKey, JSON.stringify({ body: text, fetchedAt, cost: actualCost }));
        } catch (error) {
          console.warn('weather cache write failed:', error.message);
        }
      }
      const headers = new Headers(upstream.headers);
      headers.set('X-StormTracker-Cache', 'MISS');
      headers.set('X-StormTracker-Fetched-At', String(fetchedAt));
      headers.set('X-StormTracker-Data-Age-Ms', '0');
      headers.set('X-StormTracker-Estimated-Cost', String(actualCost));
      headers.set('Cache-Control', 'no-store');
      Object.entries(CORS).forEach(([key, value]) => headers.set(key, value));
      return new Response(text, { status: upstream.status, headers });
    } finally {
      if (hasLease) {
        try {
          await env.DB.prepare("DELETE FROM meta WHERE key = ? AND json_extract(value, '$.token') = ?")
            .bind(leaseKey, token).run();
        } catch (_) {}
      }
    }
  })().finally(() => WX_INFLIGHT.delete(cacheKey));
  WX_INFLIGHT.set(cacheKey, promise);
  return (await promise).clone();
}

// Cron heartbeat: dispatch a scan only when the current cadence says it's due.
async function maybeTriggerScan(env) {
  if (!env.DB) { await triggerScan(env); return; } // no state store — behave as before
  const now = Date.now();
  const nextDue = parseInt((await metaGet(env, 'scan_next_due')) || '0', 10) || 0;
  if (now < nextDue) {
    console.log(`scan not due for ${Math.round((nextDue - now) / 1000)}s — skipping this tick`);
    return;
  }
  // Provisional next-due from the current cadence so a scan that never reports
  // back can't leave us hammering every 5 min; the /scan-cadence report corrects
  // it to the real tier once the scan finishes.
  const cadence = parseInt((await metaGet(env, 'scan_cadence_min')) || '15', 10) || 15;
  await metaSet(env, 'scan_last_dispatch', String(now));
  await metaSet(env, 'scan_next_due', String(now + cadence * 60000 - CADENCE_GRACE_MS));
  await triggerScan(env);
}

// ── One-minute official alert check (v8.42) ─────────────────────────────────
// Every minute, ask the NWS for the active alerts at each watched location. A NEW
// tornado / severe thunderstorm / flash flood watch or warning dispatches a scan
// right away instead of waiting for the 5-15 min schedule; the scan decides and
// sends the push, so all the user's settings still apply. Only a hash of each
// location is stored, and nothing about locations is logged.
const PRIORITY_EVENTS = [
  'Tornado Warning', 'Severe Thunderstorm Warning', 'Flash Flood Warning',
  'Tornado Watch', 'Severe Thunderstorm Watch', 'Flash Flood Watch',
];
const NWS_UA = { 'User-Agent': 'StormTracker/1.0 (github.com/CAPFlyingFun/StormTracker)', Accept: 'application/geo+json' };
// A dispatch cancels a scan still in progress, so leave the previous one time to finish.
const MIN_DISPATCH_GAP_MS = 75000;
const MAX_WATCH_LOCS = 40; // free-plan limit is 50 outgoing requests per run

function alertKeyOf(p) {
  const v = p.parameters && p.parameters.VTEC;
  const m = String((Array.isArray(v) ? v[0] : v) || '').match(/^\/[A-Z]\.[A-Z]{3}\.([A-Z]{4})\.([A-Z]{2})\.([A-Z])\.(\d{4})\./);
  return m ? m.slice(1).join('.') : String(p.id || '');
}
function watchedPoints(rows, now = Date.now()) {
  const out = new Map();
  for (const r of rows || []) {
    const th = safeParse(r.thresholds, {}) || {};
    if (th.nws === false || (th.nws && typeof th.nws === 'object' && th.nws.on === false)) continue;
    const locs = Array.isArray(th.locs) && th.locs.length ? activeLocs(th.locs, now) : [r];
    for (const l of locs) {
      if (!l || typeof l.lat !== 'number' || typeof l.lon !== 'number') continue;
      const key = l.lat.toFixed(2) + ',' + l.lon.toFixed(2); // same grouping as the scanner
      if (!out.has(key)) out.set(key, { h: _wxHash(key), lat: l.lat, lon: l.lon });
    }
  }
  return [...out.values()].slice(0, MAX_WATCH_LOCS);
}

// ── Fast path (v8.47): the Worker sends a NEW priority alert itself ──────────
// Waiting for GitHub to start a machine cost ~27 s. The regular scan still runs
// right after, as the backup. Whoever sends must first claim the alert for that
// device and place in alert_sent, so only one of the two can send it. A claim is
// released when the push fails, and lapses after CLAIM_MS if its owner died.
const CLAIM_MS = 20000;
const MAX_FAST = 10; // per check; any others go out with the scan
const SENT_KEEP_MS = 48 * 3600000;

async function epHash(endpoint) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(endpoint)));
  return [...d.slice(0, 12)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function claimTable(env) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS alert_sent (k TEXT PRIMARY KEY, ep TEXT, m TEXT, idk TEXT, at INTEGER, ok INTEGER)').run();
}
// 'won' = yours to send · 'sent' = already delivered · 'busy' = being sent right now
async function claimAlert(env, ep, m, idk, now) {
  const row = await env.DB.prepare('INSERT INTO alert_sent (k, ep, m, idk, at, ok) VALUES (?, ?, ?, ?, ?, 0) ON CONFLICT(k) DO UPDATE SET at = excluded.at, idk = excluded.idk WHERE alert_sent.ok = 0 AND alert_sent.at <= excluded.at - ' + CLAIM_MS + ' RETURNING k')
    .bind(ep + '|' + m, ep, m, idk, now).first();
  if (row) return 'won';
  const cur = await env.DB.prepare('SELECT ok FROM alert_sent WHERE k = ?').bind(ep + '|' + m).first();
  return cur && cur.ok ? 'sent' : 'busy';
}
async function settleAlert(env, ep, m, ok, now) {
  if (ok) await env.DB.prepare('UPDATE alert_sent SET ok = 1, at = ? WHERE k = ?').bind(now, ep + '|' + m).run();
  else await env.DB.prepare('DELETE FROM alert_sent WHERE k = ? AND ok = 0').bind(ep + '|' + m).run();
}
// The scanner's dedupe map plus what the fast path sent, so the scan stays quiet about it
function mergeSent(last, rows) {
  const la = { ...last };
  for (const r of rows || []) {
    const ns = r.m.slice(0, r.m.indexOf('#') + 1);
    for (const k of [r.m, r.idk, ns + '__fast']) if (!(la[k] >= r.at)) la[k] = r.at;
  }
  return la;
}
function fastMessage(list, name, tz, h24, tag) {
  const tail = name ? ' · ' + name : '', p = list[0], ic = nwsIcon(p.event), win = nwsWindow(p, true, tz, h24), full = nwsWindow(p, false, tz, h24);
  return {
    title: `${ic} ${p.event}${win ? ' ' + win : ''}${list.length > 1 ? ` · ${list.length} alerts` : ''}${tail}`,
    body: list.length > 1
      ? list.slice(1).map(a => { const w = nwsWindow(a, true, tz, h24); return `${nwsIcon(a.event)} ${a.event}${w ? ' · ' + w : ''}`; }).join('\n')
      : [(p.detail && p.detail.text) || p.headline || p.area || p.event, full ? `🕐 ${full}` : ''].filter(Boolean).join('\n'),
    tag, url: 'https://capflyingfun.github.io/StormTracker/',
  };
}
// fresh: Map of place hash -> new alerts there. Same settings rules as the scanner.
async function fastPush(env, rows, fresh, now) {
  if (!vapidOf(env) || !fresh.size) return 0;
  await claimTable(env);
  const jobs = [];
  for (const r of rows || []) {
    const th = safeParse(r.thresholds, {}) || {};
    if (th.nws === false || (th.nws && typeof th.nws === 'object' && th.nws.on === false)) continue;
    const last = safeParse(r.last_alert, {}) || {}, seenLoc = new Set();
    const locs = Array.isArray(th.locs) && th.locs.length ? activeLocs(th.locs, now) : [{ id: 'home', lat: r.lat, lon: r.lon, name: r.name }];
    for (const l of locs) {
      if (!l || typeof l.lat !== 'number' || typeof l.lon !== 'number') continue;
      const id = String(l.id || `${l.lat.toFixed(3)},${l.lon.toFixed(3)}`).replace(/#/g, ''); // as in scan.js
      if (seenLoc.has(id)) continue;
      seenLoc.add(id);
      if (seenLoc.size > MAX_LOCS) break;
      const ns = id + '#';
      const list = (fresh.get(_wxHash(l.lat.toFixed(2) + ',' + l.lon.toFixed(2))) || [])
        .map(a => ({ ...a, m: ns + 'nws_v:' + (a.vkey || 'nws_' + a.id), idk: ns + 'nws_' + a.id }))
        .filter(a => !last[a.m] && !last[a.idk]);
      if (list.length) jobs.push({ r, id, name: l.name || r.name, list, th });
    }
  }
  const sent = await Promise.all(jobs.slice(0, MAX_FAST).map(async j => {
    const mine = [];
    let ep = '', ok = false;
    try {
      ep = await epHash(j.r.endpoint);
      for (const a of j.list) if (await claimAlert(env, ep, a.m, a.idk, now) === 'won') mine.push(a);
      if (!mine.length) return 0;
      mine.sort((a, b) => PRIORITY_EVENTS.indexOf(a.event) - PRIORITY_EVENTS.indexOf(b.event));
      ok = await sendPush(env, j.r, fastMessage(mine, j.name, j.th.tz, j.th.h24, `stormtracker-${j.id}-${now}`)) === 'ok';
    } catch (e) { console.warn('fast alert failed: ' + (e && e.name)); }
    // keep going past one bad write: an unsettled claim just lapses
    for (const a of mine) try { await settleAlert(env, ep, a.m, ok, now); } catch (e) { console.warn('claim not settled: ' + (e && e.name)); }
    return ok ? 1 : 0;
  }));
  try { await env.DB.prepare('DELETE FROM alert_sent WHERE at < ?').bind(now - SENT_KEEP_MS).run(); } catch (e) {}
  const n = sent.reduce((a, b) => a + b, 0);
  console.log(`fast alerts sent: ${n} of ${jobs.length}`);
  return n;
}

// Finished trips are deleted from the stored settings, so the place is not kept. Only
// if the row is unchanged since it was read, and never down to an empty list.
async function dropEndedTrips(env, rows, now) {
  for (const r of rows || []) {
    const th = safeParse(r.thresholds, null), locs = th && Array.isArray(th.locs) ? th.locs : [];
    const keep = locs.filter(l => !(l && typeof l.to === 'number' && now >= l.to));
    if (keep.length === locs.length || !keep.length) continue;
    try {
      await env.DB.prepare('UPDATE subscriptions SET thresholds = ? WHERE endpoint = ? AND thresholds = ?')
        .bind(JSON.stringify({ ...th, locs: keep }), r.endpoint, r.thresholds).run();
    } catch (e) { console.warn('ended trip not removed: ' + (e && e.name)); }
  }
}
async function checkNewAlerts(env, now = Date.now()) {
  const { results } = await env.DB.prepare('SELECT * FROM subscriptions').all();
  await dropEndedTrips(env, results, now);
  const points = watchedPoints(results, now);
  const raw = await metaGet(env, 'nws_seen');
  const seen = safeParse(raw, null);
  const next = { ...(seen || {}) };
  let failed = 0, changed = seen == null, fresh = false;
  const news = new Map();
  await Promise.all(points.map(async pt => {
    try {
      const r = await fetch(`https://api.weather.gov/alerts/active?point=${pt.lat.toFixed(4)},${pt.lon.toFixed(4)}`,
        { headers: NWS_UA, signal: AbortSignal.timeout(10000) });
      if (!r.ok) { failed++; return; }
      for (const f of (await r.json()).features || []) {
        const p = f.properties || {};
        if (!PRIORITY_EVENTS.includes(p.event) || p.messageType === 'Cancel') continue;
        const k = pt.h + '|' + alertKeyOf(p);
        const until = (Date.parse(p.ends || p.expires || '') || now) + 3600000;
        if (!(k in next)) {
          fresh = true; changed = true; next[k] = until;
          const v = alertKeyOf(p);
          const a = { id: p.id || f.id, event: p.event, headline: p.headline || '', area: p.areaDesc || '', detail: nwsDetail(p), onset: p.onset || p.effective || null, ends: p.ends || p.expires || null, vkey: v === String(p.id || '') ? null : v };
          news.set(pt.h, (news.get(pt.h) || []).concat(a));
        }
        else if (until > next[k]) { next[k] = until; changed = true; }
      }
    } catch (e) { failed++; }
  }));
  for (const k of Object.keys(next)) if (next[k] < now) { delete next[k]; changed = true; }

  let sent = 0;
  if (seen != null && news.size) try { sent = await fastPush(env, results, news, now); } catch (e) { console.warn('fast path failed: ' + (e && e.name)); }

  let dispatched = false, waiting = false;
  if (fresh && seen != null) { // the very first run only records what is already active
    const last = parseInt((await metaGet(env, 'scan_last_dispatch')) || '0', 10) || 0;
    if (now - last < MIN_DISPATCH_GAP_MS) waiting = true;
    else dispatched = await triggerScan(env);
    if (dispatched) {
      // Fast cadence from here, so a scan that dies is followed by another in 5 min
      await metaSet(env, 'scan_last_dispatch', String(now));
      await metaSet(env, 'scan_cadence_min', '5');
      await metaSet(env, 'scan_next_due', String(now + 5 * 60000 - CADENCE_GRACE_MS));
      console.log('new official alert — scan dispatched');
    }
  }
  // Not sent yet (a scan was just running, or the dispatch failed): leave the alert
  // unrecorded so the next minute tries again.
  if (changed && !(fresh && seen != null && !dispatched)) await metaSet(env, 'nws_seen', JSON.stringify(next));
  const prev = safeParse(await metaGet(env, 'nws_watch'), {}) || {};
  await metaSet(env, 'nws_watch', JSON.stringify({ at: now, ok: failed === 0, waiting, lastNew: dispatched ? now : (prev.lastNew || null), lastFast: sent ? now : (prev.lastFast || null) }));
  return { dispatched, waiting, failed, points: points.length };
}

async function minuteTick(env) {
  const t0 = Date.now();
  let r = null;
  if (env.DB) { try { r = await checkNewAlerts(env); } catch (e) { console.warn('alert check failed: ' + (e && e.name)); } }
  if (!(r && r.dispatched)) await maybeTriggerScan(env);
  // v8.47: a second alert check half a minute later (cron can't go below a minute).
  // Few enough places only, to stay inside the 50-request limit per run.
  const gap = env.ALERT_GAP_MS == null ? 30000 : Number(env.ALERT_GAP_MS), left = gap - (Date.now() - t0);
  if (!r || !gap || left < 0 || r.points > 12) return;
  await new Promise(res => setTimeout(res, left));
  try { await checkNewAlerts(env); } catch (e) { console.warn('alert check failed: ' + (e && e.name)); }
}

// Health of the one-minute check, with nothing about who or where
async function serveAlertWatch(env) {
  if (!env.DB) return json({ error: 'D1 not configured' }, 500);
  const w = safeParse(await metaGet(env, 'nws_watch'), null);
  const now = Date.now();
  return json({
    running: !!w && now - w.at < 180000, ok: !!(w && w.ok),
    lastCheckSec: w ? Math.round((now - w.at) / 1000) : null,
    lastNewAlert: w && w.lastNew ? new Date(w.lastNew).toISOString() : null,
    fastPush: !!vapidOf(env), lastFastPush: w && w.lastFast ? new Date(w.lastFast).toISOString() : null,
    scanEveryMin: parseInt((await metaGet(env, 'scan_cadence_min')) || '15', 10) || 15,
  });
}

// Apply a reported tier with hysteresis: escalate INSTANTLY to a faster cadence,
// but relax only ONE step per report so a storm that briefly dips below the bar
// doesn't drop us straight back to the slow tier and miss its next pulse.
async function applyCadence(env, tier) {
  const rawMin = TIER_MIN[tier] || TIER_MIN.green;
  const curMin = parseInt((await metaGet(env, 'scan_cadence_min')) || '15', 10) || 15;
  let nextMin;
  if (rawMin < curMin) {
    nextMin = rawMin; // ramp up instantly
  } else if (rawMin > curMin) {
    const i = CADENCE_STEPS.indexOf(curMin);
    nextMin = CADENCE_STEPS[Math.min((i < 0 ? CADENCE_STEPS.length - 1 : i) + 1, CADENCE_STEPS.length - 1)];
  } else {
    nextMin = curMin;
  }
  // Anchor to the dispatch tick (not "now", which is ~1 min later after the scan
  // reports) so intervals stay aligned to the 5-min cron.
  const dispatchAt = parseInt((await metaGet(env, 'scan_last_dispatch')) || String(Date.now()), 10) || Date.now();
  await metaSet(env, 'scan_cadence_min', String(nextMin));
  await metaSet(env, 'scan_next_due', String(dispatchAt + nextMin * 60000 - CADENCE_GRACE_MS));
  return nextMin;
}

async function proxyAWC(kind, url) {
  const params = new URLSearchParams(url.search);
  const awcUrl = `https://aviationweather.gov/api/data/${kind}?${params.toString()}`;
  try {
    const resp = await fetch(awcUrl, { headers: { 'User-Agent': 'StormTracker/1.0' } });
    const body = await resp.text();
    return new Response(body, {
      status: resp.status,
      headers: {
        'Content-Type': resp.headers.get('Content-Type') || 'text/plain',
        'Cache-Control': 'public, max-age=60',
        ...CORS,
      },
    });
  } catch (e) {
    return new Response('Upstream error: ' + e.message, { status: 502, headers: CORS });
  }
}

// ⚡ WarPulse lightning proxy — TWO modes, one route (v6.73):
//
// 1. PERSONAL KEY (X-API-Key header present): pure pass-through, exactly as
//    always — the user's own key, forwarded verbatim, nothing stored or cached
//    server-side. The original EULA constraint still applies verbatim to this
//    mode: do NOT add caching or auth to personal-key requests.
//
// 2. SHARED KEY (no X-API-Key header): signs the upstream call with the
//    account's WarPulse-provisioned shared key (env.WARPULSE_SHARED_KEY),
//    making lightning a built-in feature — no per-user signup. This mode and
//    BOTH of its guardrails were EXPLICITLY APPROVED by WarPulse support
//    (Niall, email Aug 2026: "go ahead with both... No need to keep the
//    Worker a pure relay for this key"):
//      - per-IP rate limiting (4 req/min; scanner-secret calls exempt) so a
//        bad actor can't burn the shared quota, and
//      - a ~60 s per-area response cache so several users near the same spot
//        share one upstream call — cuts WarPulse's load and our quota burn.
//    Until the shared key secret is set, shared-mode requests answer 503 and
//    clients quietly fall through to the GLM satellite feed.
//    (The /glm routes below remain unrelated — our own snapshot of
//    public-domain NOAA data, cacheable freely.)
const LTG_UPSTREAM = 'https://api.lightningapi.dev/v1/flashes'; // new hostname per their docs (api.warpulse.com retires early 2027)
const LTG_CACHE_TTL_MS = 60000;
const LTG_RL_PER_MIN = 4;
async function _ltgRateLimited(env, request) {
  try {
    if (!env.DB) return false;
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const minute = Math.floor(Date.now() / 60000);
    // Same salted-hash treatment as the usage counters — no raw IPs stored,
    // and the rows self-expire (pruned two minutes later).
    const data = new TextEncoder().encode(`${env.SCANNER_SECRET || 'st'}:rl:${minute}:${ip}`);
    const dig = await crypto.subtle.digest('SHA-256', data);
    const h = [...new Uint8Array(dig)].slice(0, 10).map(b => b.toString(16).padStart(2, '0')).join('');
    const key = 'rl:' + minute + ':' + h;
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)').run();
    const row = await env.DB.prepare('SELECT value FROM meta WHERE key = ?').bind(key).first();
    const n = row ? (parseInt(row.value, 10) || 0) : 0;
    if (n >= LTG_RL_PER_MIN) return true;
    await env.DB.prepare('INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
      .bind(key, String(n + 1)).run();
    if (n === 0) { // once per ip/minute: prune stale limiter rows
      try { await env.DB.prepare("DELETE FROM meta WHERE key LIKE 'rl:%' AND key < ?").bind('rl:' + (minute - 2) + ':').run(); } catch (e) {}
    }
    return false;
  } catch (e) { return false; } // limiter failure must never block real data
}
// Per-area cache key: bbox coords rounded to 0.05° (~3.5 mi) + window/limit —
// coalesces GPS jitter so neighbors share an entry without mixing far areas.
function _ltgCacheKeyOf(p) {
  const r = (k) => { const v = parseFloat(p.get(k)); return isFinite(v) ? (Math.round(v * 20) / 20).toFixed(2) : 'x'; };
  return `ltgc:${p.get('since_minutes') || '15'}:${p.get('limit') || '500'}:${r('min_lat')}:${r('max_lat')}:${r('min_lon')}:${r('max_lon')}`;
}
async function proxyLightning(url, request, env, ctx) {
  let key = request.headers.get('X-API-Key') || '';
  const personal = !!key;
  const isScanner = !!(env && env.SCANNER_SECRET && request.headers.get('x-scanner-secret') === env.SCANNER_SECRET);
  const p = new URLSearchParams();
  for (const k of ['since_minutes', 'min_lat', 'max_lat', 'min_lon', 'max_lon', 'limit']) {
    const v = url.searchParams.get(k);
    if (v != null && v !== '') p.set(k, v);
  }
  let cacheKey = null;
  if (!personal) {
    if (!env || !env.WARPULSE_SHARED_KEY) return json({ error: 'shared lightning key not configured' }, 503);
    if (!isScanner && await _ltgRateLimited(env, request)) return json({ error: 'rate limited' }, 429);
    key = env.WARPULSE_SHARED_KEY;
    cacheKey = _ltgCacheKeyOf(p);
    try {
      const raw = env.DB ? await metaGet(env, cacheKey) : null;
      if (raw) {
        const c = JSON.parse(raw);
        if (c && Date.now() - c.ts < LTG_CACHE_TTL_MS && typeof c.body === 'string') {
          return new Response(c.body, {
            headers: { 'Content-Type': 'application/json', 'X-Quota-Cost': '0', 'X-Cache': 'HIT',
              'Access-Control-Expose-Headers': 'X-Quota-Cost, X-Cache', 'Cache-Control': 'no-store', ...CORS },
          });
        }
      }
    } catch (e) {}
  }
  try {
    const resp = await fetch(LTG_UPSTREAM + '?' + p.toString(), {
      headers: { 'X-API-Key': key, 'Accept': 'application/json' },
    });
    const body = await resp.text();
    if (!personal && resp.ok && env && env.DB && ctx && body.length < 400000) {
      const store = JSON.stringify({ ts: Date.now(), body });
      ctx.waitUntil((async () => {
        try {
          await metaSet(env, cacheKey, store);
          // Light prune: cached areas older than 5 min are dead weight.
          await env.DB.prepare("DELETE FROM meta WHERE key LIKE 'ltgc:%' AND key != ? AND json_extract(value,'$.ts') < ?").bind(cacheKey, Date.now() - 5 * 60000).run();
        } catch (e) {}
      })());
    }
    return new Response(body, {
      status: resp.status,
      headers: {
        'Content-Type': resp.headers.get('Content-Type') || 'application/json',
        'X-Quota-Cost': resp.headers.get('x-quota-cost') || '',
        'X-Cache': personal ? 'BYPASS' : 'MISS',
        'Access-Control-Expose-Headers': 'X-Quota-Cost, X-Cache',
        'Cache-Control': 'no-store',
        ...CORS,
      },
    });
  } catch (e) {
    return json({ error: 'upstream: ' + e.message }, 502);
  }
}

// 🛰️ GOES GLM lightning snapshot — free, keyless observed strikes.
// The glm-lightning GitHub Actions job (scanner/glm_fetch.py) POSTs a compact
// flash snapshot here every ~5 min (auth: the same x-scanner-secret as the push
// scanner); the app reads it back via GET /glm with the SAME query/response
// shape as the WarPulse /lightning proxy, so the client parses both with one
// code path. Stored as one JSON blob in the existing D1 `meta` table.
async function glmIngest(request, env) {
  if (!env.DB) return json({ error: 'D1 not configured' }, 500);
  if (!env.SCANNER_SECRET || request.headers.get('x-scanner-secret') !== env.SCANNER_SECRET) {
    return json({ error: 'unauthorized' }, 401);
  }
  const raw = await request.text();
  if (raw.length > 900000) return json({ error: 'snapshot too large' }, 413);
  let snap;
  try { snap = JSON.parse(raw); } catch { return json({ error: 'bad json' }, 400); }
  if (!snap || typeof snap.updated !== 'number' || !Array.isArray(snap.flashes)) {
    return json({ error: 'updated + flashes[] required' }, 400);
  }
  await metaSet(env, 'glm:latest', raw);
  return json({ ok: true, flashes: snap.flashes.length });
}

async function glmServe(url, env) {
  if (!env.DB) return json({ error: 'D1 not configured' }, 500);
  const raw = await metaGet(env, 'glm:latest');
  if (!raw) return json({ error: 'no GLM snapshot yet' }, 404);
  let snap;
  try { snap = JSON.parse(raw); } catch { return json({ error: 'corrupt snapshot' }, 500); }
  const q = (k, d) => { const v = parseFloat(url.searchParams.get(k)); return isFinite(v) ? v : d; };
  const minLat = q('min_lat', -90), maxLat = q('max_lat', 90);
  const minLon = q('min_lon', -180), maxLon = q('max_lon', 180);
  const sinceMin = Math.min(60, Math.max(1, q('since_minutes', 15)));
  const limit = Math.min(2000, Math.max(1, Math.round(q('limit', 500))));
  const cutoff = Math.floor(Date.now() / 1000) - sinceMin * 60;
  const out = [];
  // Snapshot is chronological; walk newest-first so the limit keeps the newest.
  for (let i = snap.flashes.length - 1; i >= 0 && out.length < limit; i--) {
    const f = snap.flashes[i];
    if (!f || f.t < cutoff) continue;
    if (f.lat < minLat || f.lat > maxLat || f.lon < minLon || f.lon > maxLon) continue;
    // flash_timestamp_utc mirrors WarPulse's "YYYY-MM-DD HH:MM:SS" shape so the
    // client's existing timestamp parsing works unchanged.
    const d = new Date(f.t * 1000).toISOString().replace('T', ' ').slice(0, 19);
    out.push({ lat: f.lat, lon: f.lon, flash_timestamp_utc: d, energy_fj: f.e });
  }
  return new Response(JSON.stringify({
    source: 'glm', sat: snap.sat || null, updated: snap.updated,
    granules: snap.granules || null, flashes: out,
  }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=30', ...CORS },
  });
}

// 😷 v8.82: measured air quality. scanner/airnow.js posts a compact copy of the EPA AirNow
// "reporting area" file here; the app reads back the areas within about 70 mi of a place.
async function airnowIngest(request, env) {
  if (!env.DB) return json({ error: 'D1 not configured' }, 500);
  if (!env.SCANNER_SECRET || request.headers.get('x-scanner-secret') !== env.SCANNER_SECRET) return json({ error: 'unauthorized' }, 401);
  const raw = await request.text();
  if (raw.length > 400000) return json({ error: 'too large' }, 413);
  let j; try { j = JSON.parse(raw); } catch { return json({ error: 'bad json' }, 400); }
  if (!j || typeof j.fetched !== 'number' || !Array.isArray(j.areas) || !j.areas.length) return json({ error: 'fetched + areas[] required' }, 400);
  await metaSet(env, 'airnow:latest', raw);
  return json({ ok: true, areas: j.areas.length });
}
async function airnowServe(url, env) {
  if (!env.DB) return json({ error: 'D1 not configured' }, 500);
  const raw = await metaGet(env, 'airnow:latest');
  if (!raw) return json({ error: 'no air quality copy yet' }, 404);
  let j; try { j = JSON.parse(raw); } catch { return json({ error: 'corrupt copy' }, 500); }
  if (url.searchParams.get('status')) return json({ fetched: j.fetched, areas: j.areas.length });
  const lat = parseFloat(url.searchParams.get('lat')), lon = parseFloat(url.searchParams.get('lon'));
  if (!(Math.abs(lat) <= 90) || !(Math.abs(lon) <= 180)) return json({ error: 'lat + lon required' }, 400);
  const dLon = 1 / Math.max(0.2, Math.cos(lat * Math.PI / 180));
  const areas = j.areas.filter(a => Math.abs(a.la - lat) <= 1 && Math.abs(a.lo - lon) <= dLon);
  return new Response(JSON.stringify({ source: 'EPA AirNow', fetched: j.fetched, areas }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300', ...CORS } });
}

// ⚡ WarPulse Storm Proximity Alert webhook — real-time lightning tripwire.
// A WarPulse "zone" (created from the account dashboard/API: center + radius,
// webhook_url = this route) POSTs here the INSTANT a strike lands inside the
// zone — seconds-level latency, quota-free, with WarPulse's own per-zone
// cooldown. COMPLIANCE: the payload is WarPulse data under the account owner's
// key, so it is used ONLY as a trigger — verify the signature, record a debug
// breadcrumb, and dispatch the scanner immediately; the push alert itself is
// built by the scanner from our own sources (GLM/radar) with its normal
// dedupe/cooldowns. No WarPulse data is relayed to other users (see the EULA
// note on proxyLightning above).
// Setup: create the zone (see GLM_LIGHTNING_SETUP.md), then store its
// webhook_secret as the WARPULSE_WEBHOOK_SECRET worker secret. Deliveries are
// HMAC-signed (X-Lightning-Signature: sha256=<hex HMAC-SHA256 of the raw
// body>) and rejected unless the signature verifies. WarPulse requires a <5 s
// response, so the scan dispatch runs via ctx.waitUntil after answering.
function _timingSafeEq(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
async function _hmacHex(secret, body) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body));
  return 'sha256=' + [...new Uint8Array(mac)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// --- In-app zone management (v6.68) ---
// The app can create/list/delete each user's OWN WarPulse proximity zone
// (their key, their account's zone allowance) — the zones API blocks browser
// CORS like the flashes API, so these are the same DUMB-RELAY pattern as
// /lightning: the user's key arrives per-request in X-API-Key, is forwarded
// verbatim to WarPulse, and is never stored (see the EULA note above — that
// constraint applies to these routes too). Using the api.lightningapi.dev
// hostname per their docs (api.warpulse.com retires early 2027).
const ZONES_API = 'https://api.lightningapi.dev/developer/zones';
async function proxyZones(request, env, zoneId) {
  const key = request.headers.get('X-API-Key') || '';
  if (!key) return json({ error: 'missing X-API-Key header' }, 400);
  const target = zoneId ? `${ZONES_API}/${encodeURIComponent(zoneId)}` : ZONES_API;
  const init = { method: request.method, headers: { 'X-API-Key': key, 'Accept': 'application/json' } };
  if (request.method === 'POST') {
    init.headers['Content-Type'] = 'application/json';
    init.body = await request.text();
  }
  try {
    const resp = await fetch(target, init);
    const body = await resp.text();
    return new Response(body, {
      status: resp.status,
      headers: { 'Content-Type': resp.headers.get('Content-Type') || 'application/json', 'Cache-Control': 'no-store', ...CORS },
    });
  } catch (e) {
    return json({ error: 'upstream: ' + e.message }, 502);
  }
}
// Per-zone webhook-secret registry, so /lightning-webhook can verify
// deliveries from EVERY user's zone (each zone has its own secret, shown once
// at creation). The secret stored here is OUR delivery-verification credential
// — never the user's API key. Registration is insert-only (a conflicting
// re-register must present the existing secret) and unregistration must
// present the secret, so a stranger can neither hijack nor evict a zone
// they don't own — zone ids look guessable, secrets are not.
const ZONES_TABLE = 'CREATE TABLE IF NOT EXISTS webhook_zones (zone_id TEXT PRIMARY KEY, secret TEXT NOT NULL, created INTEGER)';
async function zoneRegister(request, env) {
  if (!env.DB) return json({ error: 'D1 not configured' }, 500);
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const id = b && b.zone_id != null ? String(b.zone_id).slice(0, 64) : '';
  const secret = b && typeof b.webhook_secret === 'string' ? b.webhook_secret.slice(0, 256) : '';
  if (!id || !secret) return json({ error: 'zone_id and webhook_secret required' }, 400);
  await env.DB.prepare(ZONES_TABLE).run();
  const row = await env.DB.prepare('SELECT secret FROM webhook_zones WHERE zone_id = ?').bind(id).first();
  if (row && !_timingSafeEq(row.secret, secret)) return json({ error: 'zone already registered' }, 409);
  await env.DB.prepare('INSERT INTO webhook_zones (zone_id, secret, created) VALUES (?, ?, ?) ON CONFLICT(zone_id) DO NOTHING')
    .bind(id, secret, Date.now()).run();
  return json({ ok: true });
}
async function zoneUnregister(request, env) {
  if (!env.DB) return json({ error: 'D1 not configured' }, 500);
  let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const id = b && b.zone_id != null ? String(b.zone_id).slice(0, 64) : '';
  const secret = b && typeof b.webhook_secret === 'string' ? b.webhook_secret : '';
  if (!id || !secret) return json({ error: 'zone_id and webhook_secret required' }, 400);
  await env.DB.prepare(ZONES_TABLE).run();
  const row = await env.DB.prepare('SELECT secret FROM webhook_zones WHERE zone_id = ?').bind(id).first();
  if (!row) return json({ ok: true, note: 'not registered' });
  if (!_timingSafeEq(row.secret, secret)) return json({ error: 'secret mismatch' }, 403);
  await env.DB.prepare('DELETE FROM webhook_zones WHERE zone_id = ?').bind(id).run();
  return json({ ok: true });
}
async function lightningWebhook(request, env, ctx) {
  const body = await request.text();
  const sig = request.headers.get('X-Lightning-Signature') || '';
  // Parse first ONLY to read zone_id for secret lookup — nothing from the
  // payload is trusted until a signature verifies against a known secret.
  let p; try { p = JSON.parse(body); } catch { return json({ error: 'bad json' }, 400); }
  let verified = false;
  // v6.68: per-zone secrets from the in-app registry take priority; the env
  // secret still covers a manually-created (dashboard) zone.
  if (env.DB && p && p.zone_id != null) {
    try {
      await env.DB.prepare(ZONES_TABLE).run();
      const row = await env.DB.prepare('SELECT secret FROM webhook_zones WHERE zone_id = ?').bind(String(p.zone_id)).first();
      if (row && _timingSafeEq(sig, await _hmacHex(row.secret, body))) verified = true;
    } catch (e) {}
  }
  if (!verified && env.WARPULSE_WEBHOOK_SECRET && _timingSafeEq(sig, await _hmacHex(env.WARPULSE_WEBHOOK_SECRET, body))) verified = true;
  if (!verified) return json({ error: 'bad signature' }, 401);
  ctx.waitUntil((async () => {
    try {
      if (env.DB) {
        await metaSet(env, 'ltg_webhook_last', JSON.stringify({
          at: Date.now(), delivery_id: p.delivery_id ?? null, zone: p.zone_name || null,
          flash: p.flash || null, distance_km: p.distance_km ?? null,
        }));
        // Debounce: WarPulse's per-zone cooldown already limits firings, but
        // several zones (or a retry) can land together — one scan covers all.
        const last = parseInt((await metaGet(env, 'ltg_webhook_dispatch')) || '0', 10) || 0;
        if (Date.now() - last < 60000) return;
        await metaSet(env, 'ltg_webhook_dispatch', String(Date.now()));
        // Pull the next scheduled tick forward too — the strike IS the schedule.
        await metaSet(env, 'scan_last_dispatch', String(Date.now()));
        await metaSet(env, 'scan_next_due', String(Date.now() + 5 * 60000 - CADENCE_GRACE_MS));
      }
      await triggerScan(env); // scanner alerts from its own sources (GLM/radar)
    } catch (e) { console.log('webhook dispatch failed: ' + e.message); }
  })());
  return json({ ok: true, delivery_id: p.delivery_id ?? null });
}

// 📊 Anonymous usage counters — daily + current active users, no PII.
// The app has no accounts/cookies and that stays true: each browser request to
// a strike route records SHA-256(secret : day : ip) truncated to 12 bytes — a
// salted hash that can't be reversed to an IP, and whose identifiers rotate
// every day by construction (the day is in the hash input). Raw IPs are never
// stored. GET /stats returns aggregates only: today's distinct devices/calls,
// devices active in the last 10 min, and a 7-day history. Rows older than 60
// days are pruned. Non-browser callers (the scanner, CI, curl) are excluded
// via the Mozilla UA check so the counts approximate real app users.
const USAGE_TABLE = 'CREATE TABLE IF NOT EXISTS usage_daily (day TEXT, iphash TEXT, calls INTEGER NOT NULL DEFAULT 0, last_seen INTEGER, PRIMARY KEY (day, iphash))';
async function recordUsage(env, request) {
  try {
    if (!env.DB) return;
    const ua = request.headers.get('User-Agent') || '';
    if (!ua.includes('Mozilla')) return; // scanner/CI traffic must not inflate user counts
    const ip = request.headers.get('CF-Connecting-IP') || '';
    if (!ip) return;
    const now = Date.now();
    const day = new Date(now).toISOString().slice(0, 10);
    const data = new TextEncoder().encode(`${env.SCANNER_SECRET || 'st'}:${day}:${ip}`);
    const dig = await crypto.subtle.digest('SHA-256', data);
    const h = [...new Uint8Array(dig)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
    await env.DB.prepare(USAGE_TABLE).run();
    await env.DB
      .prepare('INSERT INTO usage_daily (day, iphash, calls, last_seen) VALUES (?, ?, 1, ?) ON CONFLICT(day, iphash) DO UPDATE SET calls = calls + 1, last_seen = excluded.last_seen')
      .bind(day, h, now).run();
  } catch (e) { /* counting must never break the data path */ }
}
async function serveStats(env) {
  if (!env.DB) return json({ error: 'D1 not configured' }, 500);
  await env.DB.prepare(USAGE_TABLE).run();
  try { await env.DB.prepare("DELETE FROM usage_daily WHERE day < date('now', '-60 day')").run(); } catch (e) {}
  const today = new Date().toISOString().slice(0, 10);
  const t = await env.DB.prepare('SELECT COUNT(*) AS users, COALESCE(SUM(calls), 0) AS calls FROM usage_daily WHERE day = ?').bind(today).first();
  const act = await env.DB.prepare('SELECT COUNT(*) AS n FROM usage_daily WHERE day = ? AND last_seen > ?').bind(today, Date.now() - 10 * 60000).first();
  const week = (await env.DB.prepare('SELECT day, COUNT(*) AS users, SUM(calls) AS calls FROM usage_daily GROUP BY day ORDER BY day DESC LIMIT 7').all()).results || [];
  return new Response(JSON.stringify({
    today: { day: today, users: t ? t.users : 0, strikeCalls: t ? t.calls : 0 },
    activeNow: act ? act.n : 0,
    last7Days: week,
    note: 'Distinct devices per day via salted daily IP hash (no raw IPs stored, identifiers rotate daily). Counts browsers hitting the lightning routes; scanner/CI excluded.',
  }, null, 2), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=60', ...CORS } });
}

// ---- Pirate Weather relay ----
// The key lives only in this Worker (secret PIRATE_WEATHER_API, set at deploy
// time from the GitHub Actions secret of the same name). The browser never sees
// it. Free plan: 10,000 calls a month, shared by everyone, so answers are cached
// per ~1.4 mi grid square and the month is capped below the plan limit.
const PW_MONTH_CAP = 9000;
const PW_GRID = 0.02; // degrees; also keeps exact coordinates out of the cache key
function _pwRound(v) { return Math.round(v / PW_GRID) * PW_GRID; }
function _pwTtl(used) {
  if (used >= PW_MONTH_CAP * 0.8) return 45 * 60000;
  if (used >= PW_MONTH_CAP * 0.5) return 20 * 60000;
  return 10 * 60000;
}
async function pirateServe(url, env) {
  const lat = Number(url.searchParams.get('lat')), lon = Number(url.searchParams.get('lon'));
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return json({ error: 'lat and lon required' }, 400);
  if (!env.PIRATE_WEATHER_API) return json({ error: 'Pirate Weather is not set up on the relay' }, 503);
  if (!env.DB) return json({ error: 'cache database unavailable' }, 503);
  const rl = _pwRound(lat).toFixed(2), rn = _pwRound(lon).toFixed(2);
  const cacheKey = 'pw:cache:' + rl + ',' + rn;
  const usageKey = 'pw:usage:' + new Date().toISOString().slice(0, 7);
  const now = Date.now();
  const used = Math.max(0, Number(await metaGet(env, usageKey)) || 0);
  let cached = null;
  try { cached = JSON.parse((await metaGet(env, cacheKey)) || 'null'); } catch (_) {}
  const send = (c, state) => new Response(c.body, { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=120', ...CORS,
    'X-StormTracker-Cache': state, 'X-StormTracker-Fetched-At': String(c.fetchedAt), 'X-StormTracker-Data-Age-Ms': String(now - c.fetchedAt) } });
  if (cached && now - cached.fetchedAt <= _pwTtl(used)) return send(cached, 'hit');
  if (!(await _wxReserve(env, usageKey, 1, PW_MONTH_CAP))) {
    if (cached) return send(cached, 'stale-budget');
    return json({ error: 'monthly Pirate Weather budget used up' }, 429);
  }
  const api = 'https://api.pirateweather.net/forecast/' + encodeURIComponent(env.PIRATE_WEATHER_API) + '/' + rl + ',' + rn
    + '?units=us&version=2&exclude=alerts';
  let r;
  try { r = await fetch(api, { headers: { 'User-Agent': 'StormTracker relay' } }); } catch (_) { r = null; }
  if (!r || !r.ok) {
    // Never pass the upstream text along: it could echo the request URL.
    if (cached) return send(cached, 'stale-error');
    return json({ error: 'Pirate Weather unavailable', status: r ? r.status : 0 }, 502);
  }
  const body = await r.text();
  const entry = { fetchedAt: now, body };
  try { await metaSet(env, cacheKey, JSON.stringify(entry)); } catch (_) {}
  return send(entry, 'miss');
}

export default {
  // Cloudflare Cron Trigger (every minute, set in wrangler.toml): look for new
  // official alerts, then dispatch the regular storm scan if one is due.
  async scheduled(event, env, ctx) {
    ctx.waitUntil(minuteTick(env));
  },

  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });

    // ---- AWC proxy (unchanged) ----
    if (path === '/weather' && request.method === 'POST') return _weatherApi(request, env);
    if (path === '/metar') return proxyAWC('metar', url);
    if (path === '/pirate' && request.method === 'GET') return pirateServe(url, env);
    if (path === '/taf') return proxyAWC('taf', url);
    if (path === '/lightning' && request.method === 'GET') { ctx.waitUntil(recordUsage(env, request)); return proxyLightning(url, request, env, ctx); }
    if (path === '/glm-ingest' && request.method === 'POST') return glmIngest(request, env);
    if (path === '/airnow-ingest' && request.method === 'POST') return airnowIngest(request, env);
    if (path === '/airnow' && request.method === 'GET') return airnowServe(url, env);
    if (path === '/glm' && request.method === 'GET') { ctx.waitUntil(recordUsage(env, request)); return glmServe(url, env); }
    if (path === '/stats' && request.method === 'GET') return serveStats(env);
    if (path === '/alert-watch' && request.method === 'GET') return serveAlertWatch(env);
    if (path === '/lightning-webhook' && request.method === 'POST') return lightningWebhook(request, env, ctx);
    if (path === '/zones' && (request.method === 'POST' || request.method === 'GET')) return proxyZones(request, env, null);
    if (path.startsWith('/zones/') && request.method === 'DELETE') return proxyZones(request, env, path.slice('/zones/'.length));
    if (path === '/zone-register' && request.method === 'POST') return zoneRegister(request, env);
    if (path === '/zone-unregister' && request.method === 'POST') return zoneUnregister(request, env);

    // ---- Device Link relay: ephemeral, zero-knowledge settings hand-off ----
    // One device PUTs an already-encrypted blob under an opaque id, gets a short
    // human code (generated + hashed CLIENT-side); the other device GETs it by
    // that id (one-time read) within a short TTL. The Worker only ever sees the
    // HASH of the code and opaque AES-GCM ciphertext — never the code itself, the
    // PIN/password, or the plaintext — so it cannot decrypt the payload. Reuses
    // the existing `meta` table with a "link:" key prefix and an exp timestamp.
    if (path === '/link-put' && request.method === 'POST') {
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
      const id = typeof b.id === 'string' ? b.id.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64) : '';
      const blob = typeof b.blob === 'string' ? b.blob : '';
      if (!id || !blob) return json({ error: 'id and blob required' }, 400);
      if (blob.length > 200000) return json({ error: 'blob too large' }, 413);
      let ttl = parseInt(b.ttl, 10); if (!(ttl > 0)) ttl = 120; ttl = Math.min(Math.max(ttl, 30), 600);
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)').run();
      await env.DB.prepare(
        "INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
      ).bind('link:' + id, JSON.stringify({ blob, exp: Date.now() + ttl * 1000 })).run();
      return json({ ok: true, ttl });
    }
    if (path === '/link-get' && request.method === 'POST') {
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      let b; try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
      const id = typeof b.id === 'string' ? b.id.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64) : '';
      if (!id) return json({ error: 'id required' }, 400);
      const k = 'link:' + id;
      const row = await env.DB.prepare('SELECT value FROM meta WHERE key = ?').bind(k).first();
      if (!row) return json({ error: 'not found' }, 404);
      // One-time read: delete on any hit, whether or not it's still valid.
      await env.DB.prepare('DELETE FROM meta WHERE key = ?').bind(k).run();
      let st; try { st = JSON.parse(row.value); } catch { st = null; }
      if (!st || !st.blob || (st.exp && Date.now() > st.exp)) return json({ error: 'expired' }, 404);
      return json({ ok: true, blob: st.blob });
    }

    // ---- Push subscription API ----
    if (path === '/subscribe' && request.method === 'POST') {
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      let b;
      try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
      const sub = b.subscription;
      if (!sub || !sub.endpoint || !sub.keys || !sub.keys.p256dh || !sub.keys.auth) {
        return json({ error: 'invalid subscription' }, 400);
      }
      if (typeof b.lat !== 'number' || typeof b.lon !== 'number') {
        return json({ error: 'lat/lon required' }, 400);
      }
      // AI-written alerts: the client sends its OWN provider key (OpenAI or
      // Anthropic, plaintext over HTTPS) inside thresholds.ai.key. Encrypt it at
      // rest before storing, and never let it leave this Worker (it is stripped
      // from /subscriptions and only ever decrypted here in /ai-digest). If AI is
      // off or no key was supplied, no key is stored.
      const thObj = (b.thresholds && typeof b.thresholds === 'object') ? b.thresholds : {};
      if (thObj.ai && typeof thObj.ai === 'object') {
        const tone = String(thObj.ai.tone || 'professional');
        // Which AI provider writes this user's digests. Whitelisted; anything
        // unknown (or a legacy sub with no provider) falls back to OpenAI.
        const provider = thObj.ai.provider === 'anthropic' ? 'anthropic' : 'openai';
        const rawKey = (typeof thObj.ai.key === 'string') ? thObj.ai.key.trim().slice(0, 500) : '';
        if (thObj.ai.on && rawKey) {
          const enc = await encAiKey(env, rawKey);
          thObj.ai = enc ? { on: true, tone, provider, key: enc } : { on: true, tone, provider };
        } else {
          // AI on without a key, or AI off: keep the flag/tone/provider but store no key.
          thObj.ai = thObj.ai.on ? { on: true, tone, provider } : { on: false };
        }
      }
      const thresholds = JSON.stringify(thObj || {});
      const name = (b.name || '').slice(0, 120);
      // Same-device endpoint migration. Browsers/iOS mint a NEW push endpoint when
      // a subscription is recreated (VAPID-key change, re-enable, reinstall), so
      // without this each new endpoint INSERTs a fresh row and stale duplicates
      // pile up — the scanner then fans the same alert out to several endpoints
      // for one device, burning its push budget so Apple throttles delivery. The
      // client proves it owns the prior row by sending BOTH its old endpoint and
      // its code; we MOVE that row onto the new endpoint (keeping its code +
      // last_alert) instead of duplicating. Old endpoint AND code are required
      // together — code alone is a short, semi-public token and must never let a
      // caller overwrite someone else's subscription.
      const oldEndpoint = typeof b.oldEndpoint === 'string' ? b.oldEndpoint : '';
      const claimedCode = (b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
      let finalCode = null;
      if (oldEndpoint && claimedCode && oldEndpoint !== sub.endpoint) {
        const prior = await env.DB.prepare('SELECT code FROM subscriptions WHERE endpoint = ? AND code = ?')
          .bind(oldEndpoint, claimedCode).first();
        if (prior) {
          // Clear any row already sitting on the NEW endpoint so the move can't
          // collide with the endpoint PRIMARY KEY, then repoint the verified row.
          await env.DB.prepare('DELETE FROM subscriptions WHERE endpoint = ?').bind(sub.endpoint).run();
          await env.DB.prepare(
            `UPDATE subscriptions SET endpoint = ?, p256dh = ?, auth = ?, lat = ?, lon = ?, name = ?, thresholds = ?
             WHERE endpoint = ? AND code = ?`
          ).bind(sub.endpoint, sub.keys.p256dh, sub.keys.auth, b.lat, b.lon, name, thresholds, oldEndpoint, claimedCode).run();
          finalCode = claimedCode;
        }
      }
      if (finalCode === null) {
        // Preserve an existing code/last_alert for this endpoint if present.
        let code = (b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
        const existing = await env.DB.prepare('SELECT code FROM subscriptions WHERE endpoint = ?')
          .bind(sub.endpoint).first();
        if (existing && existing.code) code = existing.code;
        code = await uniqueCode(env, code, sub.endpoint);
        await env.DB.prepare(
          `INSERT INTO subscriptions (endpoint, p256dh, auth, lat, lon, name, thresholds, code, created)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(endpoint) DO UPDATE SET
             p256dh=excluded.p256dh, auth=excluded.auth, lat=excluded.lat, lon=excluded.lon,
             name=excluded.name, thresholds=excluded.thresholds`
        ).bind(sub.endpoint, sub.keys.p256dh, sub.keys.auth, b.lat, b.lon, name, thresholds, code, Date.now())
         .run();
        finalCode = code;
      }
      // Manual reset (client sends reset:true): clear the routine digest cooldown
      // so the very NEXT scan re-sends current conditions promptly — confirming the
      // freshly-minted push budget actually shows — instead of waiting out the
      // ~45-minute digest floor. Only the per-location "#__digest" keys are wiped;
      // per-storm and NWS alert dedupe is preserved so we never re-fire an
      // already-seen official warning.
      if (b.reset === true) {
        try {
          const row = await env.DB.prepare('SELECT last_alert FROM subscriptions WHERE endpoint = ?')
            .bind(sub.endpoint).first();
          let la = {};
          try { la = JSON.parse((row && row.last_alert) || '{}'); } catch (e) { la = {}; }
          let changed = false;
          for (const k of Object.keys(la)) {
            if (k.endsWith('#__digest')) { delete la[k]; changed = true; }
          }
          if (changed) {
            await env.DB.prepare('UPDATE subscriptions SET last_alert = ? WHERE endpoint = ?')
              .bind(JSON.stringify(la), sub.endpoint).run();
          }
        } catch (e) { /* non-fatal: cooldown clear is best-effort */ }
      }
      return json({ ok: true, code: finalCode });
    }

    if (path === '/unsubscribe' && request.method === 'POST') {
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      let b;
      try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
      if (b.endpoint) {
        await env.DB.prepare('DELETE FROM subscriptions WHERE endpoint = ?').bind(b.endpoint).run();
        return json({ ok: true });
      }
      if (b.code) {
        await env.DB.prepare('DELETE FROM subscriptions WHERE code = ?')
          .bind(String(b.code).toUpperCase()).run();
        return json({ ok: true });
      }
      return json({ error: 'endpoint or code required' }, 400);
    }

    // ---- AI digest wording (scanner-gated) ----
    // The GitHub Actions scanner can't read THIS Worker's D1, so it POSTs the
    // deterministic alert lines here (plus the device endpoint) and we do the
    // OpenAI call on its behalf using THAT user's own OpenAI key. The key is
    // looked up from D1 by endpoint and decrypted here — it never leaves
    // Cloudflare and the developer's key is NEVER used for another user. Returns
    // one short, natural push body. The scanner falls back to its own
    // deterministic text on ANY failure, so this is best-effort cosmetic polish
    // and never load-bearing.
    if (path === '/ai-digest' && request.method === 'POST') {
      if (request.headers.get('x-scanner-secret') !== env.SCANNER_SECRET) {
        return json({ error: 'unauthorized' }, 401);
      }
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      let b;
      try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
      const endpoint = typeof b.endpoint === 'string' ? b.endpoint : '';
      if (!endpoint) return json({ error: 'endpoint required' }, 400);
      // Resolve THIS user's OpenAI key. No env-key fallback — if a user hasn't
      // supplied their own key, AI wording simply isn't available for them.
      const row = await env.DB.prepare('SELECT thresholds FROM subscriptions WHERE endpoint = ?').bind(endpoint).first();
      if (!row) return json({ error: 'unknown endpoint' }, 404);
      const thAi = safeParse(row.thresholds, {}).ai;
      // Require BOTH a stored key AND that the user still has AI turned ON, so a
      // scanner bug or a stale key can never bill a user who disabled AI.
      const aiOn = !!(thAi && typeof thAi === 'object' && thAi.on === true);
      const userKey = (aiOn && typeof thAi.key === 'string') ? await decAiKey(env, thAi.key) : null;
      if (!userKey) return json({ error: 'no user key' }, 503);
      // Which provider this user picked. Legacy subs (no provider) => OpenAI.
      const provider = (thAi && thAi.provider === 'anthropic') ? 'anthropic' : 'openai';
      const lines = Array.isArray(b.lines) ? b.lines.filter(x => typeof x === 'string' && x.trim()).slice(0, 12) : [];
      if (!lines.length) return json({ error: 'no lines' }, 400);
      const place = String(b.place || '').slice(0, 80);
      const tone = ({ professional: 'professional', friendly: 'warm and friendly', humorous: 'lightly humorous but still clear' })[String(b.tone || '').toLowerCase()] || 'professional';
      const facts = lines.join('\n').slice(0, 2400);
      const sys = `You write ONE weather push-notification body for a storm-tracking app. Rewrite the FACTS below into a single ${tone} message a person reads at a glance on a phone lock screen.
Rules:
- Plain text only. No markdown, no surrounding quotes. You may keep emoji that appear in the facts if they help.
- Keep it SHORT: at most 240 characters, ideally 2-3 short lines.
- Lead with the most dangerous/urgent item (tornado or severe warning, lightning, inbound storm) first.
- NEVER invent facts, numbers, distances, directions, or times that are not in the facts. Never drop a life-safety warning.
- Call an official alert by its own name. Never turn a statement, advisory or watch into a "warning", never call something "severe" unless the facts do, and say what it is about (black ice, dense fog, hail) when the facts say so.
- Start with what is new. An alert marked "already sent earlier" gets a few words at the end, by its own name.
- Do not say a road or place is affected unless the facts name it; Location is only where the reader is.
- Give no safety advice, such as "seek shelter", unless the facts contain it.
- No greeting and no sign-off. Skip generic "stay safe" filler unless the tone clearly calls for a brief nudge.`;
      const userMsg = `Location: ${place || 'your area'}\nFacts:\n${facts}`;
      try {
        const ctrl = new AbortController();
        const to = setTimeout(() => ctrl.abort(), 9000);
        let text = '';
        if (provider === 'anthropic') {
          // Anthropic Messages API: system is a TOP-LEVEL param (not a message),
          // max_tokens is required, and the reply is content[].text blocks.
          const r = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
              'x-api-key': userKey,
              'anthropic-version': '2023-06-01',
              'content-type': 'application/json',
            },
            signal: ctrl.signal,
            body: JSON.stringify({
              model: 'claude-haiku-4-5',
              max_tokens: 160,
              temperature: 0.5,
              system: sys,
              messages: [{ role: 'user', content: userMsg }],
            }),
          });
          clearTimeout(to);
          if (!r.ok) { const t = (await r.text()).slice(0, 160); return json({ error: 'anthropic ' + r.status, detail: t }, 502); }
          const d = await r.json();
          const block = (d && Array.isArray(d.content)) ? d.content.find(x => x && x.type === 'text') : null;
          text = ((block && block.text) || '').trim();
        } else {
          const r = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${userKey}`, 'Content-Type': 'application/json' },
            signal: ctrl.signal,
            body: JSON.stringify({
              model: 'gpt-4o-mini',
              temperature: 0.5,
              max_tokens: 160,
              messages: [
                { role: 'system', content: sys },
                { role: 'user', content: userMsg },
              ],
            }),
          });
          clearTimeout(to);
          if (!r.ok) { const t = (await r.text()).slice(0, 160); return json({ error: 'openai ' + r.status, detail: t }, 502); }
          const d = await r.json();
          text = ((d && d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || '').trim();
        }
        text = text.replace(/^["']+|["']+$/g, '').slice(0, 300).trim();
        if (!text) return json({ error: 'empty' }, 502);
        return json({ text });
      } catch (e) {
        return json({ error: 'fetch ' + ((e && e.message) || 'err') }, 502);
      }
    }

    // ---- One-shot test push ----
    // A user tapped "Send test notification" in Settings. We just FLAG the test
    // in D1 `meta` (private — never exposed publicly) and nudge the scanner; the
    // scanner delivers it through the SAME web-push pipeline as real alerts (so a
    // success genuinely proves end-to-end delivery) and then clears the flag.
    if (path === '/test' && request.method === 'POST') {
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      let b;
      try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
      // Endpoint only — the client always has its own. (No `code` lookup here, to
      // avoid an enumeration / spam-someone-else's-device vector.)
      const endpoint = b.endpoint || '';
      if (!endpoint) return json({ error: 'endpoint required' }, 400);
      const sub = await env.DB.prepare('SELECT endpoint, p256dh, auth FROM subscriptions WHERE endpoint = ?')
        .bind(endpoint).first();
      if (!sub) return json({ error: 'not subscribed' }, 404);
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)').run();
      const now = Date.now();
      // Per-endpoint cooldown: if a test is already pending (flagged in the last
      // 60s) it's still in flight — don't re-flag or re-dispatch. Stops tap-spam
      // (or a known endpoint) from hammering the scanner; the pending test still
      // gets delivered on the next scan, so the user loses nothing.
      const pendingRow = await env.DB.prepare('SELECT value FROM meta WHERE key = ?')
        .bind('test:' + endpoint).first();
      const pendingTs = Math.max(pendingRow ? (Number(pendingRow.value) || 0) : 0, Number(await metaGet(env, 'tested:' + endpoint)) || 0);
      if (pendingTs && now - pendingTs < 60000) {
        return json({ ok: true, queued: true, throttled: true });
      }
      await env.DB.prepare(
        "INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
      ).bind('test:' + endpoint, String(now)).run();
      // v8.47: send it from here, the same way a new warning goes out. If that
      // fails, the flag stays and the scanner delivers it as before.
      if (await sendPush(env, sub, { title: '✅ StormTracker test', body: 'Notifications are working. New tornado, severe thunderstorm and flash flood alerts arrive this same way. 🌩️', tag: 'stormtracker-test-' + now, url: 'https://capflyingfun.github.io/StormTracker/' }, { ttl: 600 }) === 'ok') {
        // Kept only to throttle repeat taps; scans look for 'test:' keys
        await metaSet(env, 'tested:' + endpoint, String(now));
        await env.DB.prepare('DELETE FROM meta WHERE key = ?').bind('test:' + endpoint).run();
        return json({ ok: true, queued: true, sent: true });
      }
      // Global dispatch debounce: at most one scanner nudge per 45s no matter how
      // many distinct endpoints ask, so a botnet of subscriptions can't fan out
      // into a flood of GitHub workflow_dispatch calls. The flag is already set,
      // so the regular ~5-min scan still delivers anything we skip dispatching for.
      const dRow = await env.DB.prepare('SELECT value FROM meta WHERE key = ?')
        .bind('last_test_dispatch').first();
      const lastDispatch = dRow ? (Number(dRow.value) || 0) : 0;
      if (now - lastDispatch >= 45000) {
        await env.DB.prepare(
          "INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
        ).bind('last_test_dispatch', String(now)).run();
        ctx.waitUntil(triggerScan(env));
      }
      return json({ ok: true, queued: true });
    }

    if (path === '/subscriptions' && request.method === 'GET') {
      if (!env.SCANNER_SECRET || request.headers.get('x-scanner-secret') !== env.SCANNER_SECRET) {
        return json({ error: 'unauthorized' }, 401);
      }
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      const { results } = await env.DB.prepare('SELECT * FROM subscriptions').all();
      // Pending one-shot test pushes (set by POST /test). Only honor recent ones
      // so a stale flag can never cause a surprise notification later.
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)').run();
      const tRows = await env.DB.prepare("SELECT key, value FROM meta WHERE key LIKE 'test:%'").all();
      const TEST_TTL = 15 * 60 * 1000;
      const nowT = Date.now();
      const tests = new Map();
      for (const r of (tRows.results || [])) {
        const ep = r.key.slice(5), ts = Number(r.value) || 0;
        if (ts && nowT - ts < TEST_TTL) tests.set(ep, ts);
      }
      // What the fast path already sent, merged into each device's dedupe map
      const sentBy = new Map();
      try {
        await claimTable(env);
        const { results: rows } = await env.DB.prepare('SELECT ep, m, idk, at FROM alert_sent WHERE ok = 1').all();
        for (const x of rows || []) sentBy.set(x.ep, (sentBy.get(x.ep) || []).concat(x));
      } catch (e) { console.warn('sent list unavailable: ' + (e && e.name)); }
      const hashes = new Map(await Promise.all((results || []).map(async r => [r.endpoint, await epHash(r.endpoint)])));
      const subscribers = (results || []).map(r => {
        const th = safeParse(r.thresholds, {});
        // NEVER expose a user's stored OpenAI key to the scanner. Replace it with
        // a boolean so the scanner can still gate AI on whether a key exists; the
        // key itself only ever leaves D1 inside /ai-digest, here in this Worker.
        if (th && th.ai && typeof th.ai === 'object') {
          const hasKey = typeof th.ai.key === 'string' && th.ai.key.length > 0;
          const provider = th.ai.provider === 'anthropic' ? 'anthropic' : 'openai';
          th.ai = { on: th.ai.on === true, tone: th.ai.tone || 'professional', provider, hasKey };
        }
        return {
          endpoint: r.endpoint,
          keys: { p256dh: r.p256dh, auth: r.auth },
          lat: r.lat, lon: r.lon, name: r.name,
          thresholds: th,
          code: r.code,
          lastAlert: mergeSent(safeParse(r.last_alert, {}), sentBy.get(hashes.get(r.endpoint))),
          testRequested: tests.get(r.endpoint) || 0,
        };
      });
      return json({ subscribers });
    }

    // The scanner claims a new priority alert before sending it (see fastPush)
    if (path === '/claim-alert' && request.method === 'POST') {
      if (!env.SCANNER_SECRET || request.headers.get('x-scanner-secret') !== env.SCANNER_SECRET) return json({ error: 'unauthorized' }, 401);
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      let b;
      try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
      const items = Array.isArray(b.items) ? b.items.filter(x => x && typeof x.m === 'string' && typeof x.idk === 'string').slice(0, 20) : [];
      if (!b.endpoint || !items.length) return json({ error: 'endpoint and items required' }, 400);
      await claimTable(env);
      const ep = await epHash(b.endpoint), now = Date.now(), out = {};
      for (const x of items) {
        if (b.op === 'claim') out[x.m] = await claimAlert(env, ep, x.m, x.idk, now);
        else if (b.op === 'done' || b.op === 'release') await settleAlert(env, ep, x.m, b.op === 'done', now);
        else return json({ error: 'bad op' }, 400);
      }
      return json({ ok: true, results: out });
    }

    if (path === '/mark-alert' && request.method === 'POST') {
      if (!env.SCANNER_SECRET || request.headers.get('x-scanner-secret') !== env.SCANNER_SECRET) {
        return json({ error: 'unauthorized' }, 401);
      }
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      let b;
      try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
      if (!b.endpoint) return json({ error: 'endpoint required' }, 400);
      if (b.clearTest) {
        // Scanner delivered (or pruned) a one-shot test — drop the flag so it
        // doesn't fire again.
        await env.DB.prepare('DELETE FROM meta WHERE key = ?').bind('test:' + b.endpoint).run();
        return json({ ok: true, testCleared: true });
      }
      if (b.delete) {
        // The scanner reports a dead/expired subscription (410/404) — prune it.
        await env.DB.prepare('DELETE FROM subscriptions WHERE endpoint = ?').bind(b.endpoint).run();
        return json({ ok: true, deleted: true });
      }
      await env.DB.prepare('UPDATE subscriptions SET last_alert = ? WHERE endpoint = ?')
        .bind(JSON.stringify(b.lastAlert || {}), b.endpoint).run();
      return json({ ok: true });
    }

    // ---- RSS feed: scanner pushes a per-CODE snapshot here ----
    // The scanner aggregates EVERY active alert across a code's watched
    // locations into one comprehensive snapshot and POSTs it each scan. We keep
    // the live snapshot (`cur`) always fresh for reading, but only EMIT a new
    // RSS <item> (the thing a reader notifies on) when the coarse signature
    // changes OR a 30-min "briefing" heartbeat is due — a timer that is wholly
    // independent of the push cooldowns. A min-change gap + degraded-scan guard
    // stop band-flapping or a transient radar outage from spamming new items.
    if (path === '/feed-update' && request.method === 'POST') {
      if (!env.SCANNER_SECRET || request.headers.get('x-scanner-secret') !== env.SCANNER_SECRET) {
        return json({ error: 'unauthorized' }, 401);
      }
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      let b;
      try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
      const code = (b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
      if (!code) return json({ error: 'code required' }, 400);
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)').run();
      const k = 'feed:' + code;
      const row = await env.DB.prepare('SELECT value FROM meta WHERE key = ?').bind(k).first();
      const state = safeParse(row && row.value, null) || { items: [], cur: null, sig: '', lastEmit: 0 };
      const now = Date.now();
      const MIN_GAP = 10 * 60 * 1000;   // throttle routine change-pings
      const BRIEF = 30 * 60 * 1000;     // guaranteed briefing heartbeat
      const title = String(b.title || 'StormTracker update').slice(0, 200);
      const body = String(b.body || '').slice(0, 4000);
      const sig = String(b.sig || 'clear').slice(0, 2000);
      const name = String(b.name || '').slice(0, 120);
      const urgent = !!b.urgent;     // escalation (NWS warning / tropical / severe core) — ping now
      const degraded = !!b.degraded; // a radar fetch failed — never treat as a real change
      state.cur = { time: now, title, body, name };
      const sinceEmit = now - (state.lastEmit || 0);
      const changed = (sig !== state.sig) && !degraded;
      const emitChange = changed && (urgent || sinceEmit >= MIN_GAP);
      // Degraded scans (a radar fetch failed) never publish — not even the 30-min
      // heartbeat — so they can't post a misleading all-clear briefing, shift the
      // heartbeat timer, or suppress the next real change for the throttle window.
      const emitBeat = !degraded && sinceEmit >= BRIEF;
      if (emitChange || emitBeat) {
        state.items.unshift({ id: now, time: now, title, body, kind: emitChange ? 'change' : 'briefing' });
        state.items = state.items.slice(0, 25);
        state.lastEmit = now;
      }
      // Only adopt the new signature once we've actually PUBLISHED something that
      // reflects it — so a throttled (non-urgent, <10 min) change still fires on a
      // later scan instead of being silently swallowed. Degraded scans never adopt.
      if (!degraded && (emitChange || emitBeat)) state.sig = sig;
      await env.DB.prepare(
        "INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
      ).bind(k, JSON.stringify(state)).run();
      return json({ ok: true, emitted: emitChange || emitBeat, kind: emitChange ? 'change' : (emitBeat ? 'briefing' : 'none') });
    }

    // Mint (or fetch) the private feed token for the caller's code. Endpoint-only
    // proof of ownership (the client always has its own endpoint) — same safe
    // pattern as /test, with no `code` lookup to avoid an enumeration vector.
    if (path === '/feed-token' && request.method === 'POST') {
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      let b;
      try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
      const endpoint = b.endpoint || '';
      if (!endpoint) return json({ error: 'endpoint required' }, 400);
      const sub = await env.DB.prepare('SELECT code FROM subscriptions WHERE endpoint = ?').bind(endpoint).first();
      if (!sub || !sub.code) return json({ error: 'not subscribed' }, 404);
      const token = await feedTokenForCode(env, sub.code, true);
      return json({ ok: true, token });
    }

    // Public RSS feed. Authorized ONLY by the private 128-bit feed token (NOT the
    // short manage code), so a feed URL pasted into a reader can't be used to
    // unsubscribe or manage the subscription. Read-only; renders the emitted
    // briefing/change history as RSS 2.0.
    if ((path === '/feed' || path === '/feed.xml') && request.method === 'GET') {
      if (!env.DB) return new Response('feed unavailable', { status: 503, headers: { 'Content-Type': 'text/plain', ...CORS } });
      const token = (url.searchParams.get('token') || '').toLowerCase();
      const notFound = () => new Response('Feed not found', { status: 404, headers: { 'Content-Type': 'text/plain', ...CORS } });
      if (!/^[a-f0-9]{16,64}$/.test(token)) return notFound();
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)').run();
      const tokRow = await env.DB.prepare('SELECT value FROM meta WHERE key = ?').bind('feedtok:' + token).first();
      if (!tokRow || !tokRow.value) return notFound();
      const code = tokRow.value;
      const fRow = await env.DB.prepare('SELECT value FROM meta WHERE key = ?').bind('feed:' + code).first();
      const state = safeParse(fRow && fRow.value, null);
      const link = 'https://capflyingfun.github.io/StormTracker/';
      const name = (state && state.cur && state.cur.name) || 'your locations';
      const channelTitle = `StormTracker — ${name}`;
      const curBody = (state && state.cur && state.cur.body) || '';
      const desc = curBody ? curBody.replace(/\s*\n\s*/g, ' · ').slice(0, 500) : 'Waiting for the next storm scan…';
      const lastBuild = (state && state.cur && state.cur.time) || Date.now();
      // Opaque, stable GUID namespace derived from the feed TOKEN (which the reader
      // already holds) — NEVER the manage code. Putting the code in GUIDs would leak
      // it to any reader/service and let them /unsubscribe or manage the device.
      const _th = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
      const ns = [...new Uint8Array(_th)].slice(0, 6).map(x => x.toString(16).padStart(2, '0')).join('');
      let items = (state && Array.isArray(state.items) ? state.items : []).map(it => ({
        title: it.title || 'StormTracker update',
        body: it.body || '',
        time: it.time || it.id || Date.now(),
        guid: `st-${ns}-${it.id || it.time}`,
      }));
      if (!items.length) items = [{
        title: '📡 StormTracker feed is live',
        body: 'Your storm briefings will appear here. A fresh briefing is posted at least every 30 minutes, and immediately when conditions change.',
        time: lastBuild,
        guid: `st-${ns}-welcome`,
      }];
      const xml = rssDoc({ channelTitle, link, description: desc, lastBuild, items });
      return new Response(xml, {
        status: 200,
        headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=90', ...CORS },
      });
    }

    // Shared scheduler state for the randomized scan cadence. The scanner reads
    // the "next due" timestamp on each cron tick and writes the next one after
    // it scans. Guarded by the same scanner secret as /subscriptions.
    if (path === '/scan-due') {
      if (!env.SCANNER_SECRET || request.headers.get('x-scanner-secret') !== env.SCANNER_SECRET) {
        return json({ error: 'unauthorized' }, 401);
      }
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)').run();
      if (request.method === 'GET') {
        const row = await env.DB.prepare("SELECT value FROM meta WHERE key = 'scan_due'").first();
        return json({ due: row ? Number(row.value) || 0 : 0 });
      }
      if (request.method === 'POST') {
        let b;
        try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
        const due = Number(b.due) || 0;
        await env.DB.prepare(
          "INSERT INTO meta (key, value) VALUES ('scan_due', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
        ).bind(String(due)).run();
        return json({ ok: true, due });
      }
      return json({ error: 'method not allowed' }, 405);
    }

    // Adaptive scan cadence. The scanner POSTs the strongest weather tier it saw
    // this run ({ tier: 'red'|'yellow'|'green' }); we set how soon the next scan
    // runs (5 / 10 / 15 min) with ramp-down hysteresis. Same scanner secret.
    if (path === '/scan-cadence' && request.method === 'POST') {
      if (!env.SCANNER_SECRET || request.headers.get('x-scanner-secret') !== env.SCANNER_SECRET) {
        return json({ error: 'unauthorized' }, 401);
      }
      if (!env.DB) return json({ error: 'D1 not configured' }, 500);
      let b;
      try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
      const tier = TIER_MIN[b && b.tier] ? b.tier : 'green';
      const cadenceMin = await applyCadence(env, tier);
      return json({ ok: true, tier, cadenceMin });
    }

    return new Response(
      'StormTracker Worker\n\nProxy:\n  /metar?ids=KPNS&format=raw\n  /taf?ids=KPNS&format=raw\n\nLightning:\n  GET  /lightning?since_minutes=15&limit=500&min_lat=... (X-API-Key header; WarPulse relay)\n  GET  /glm?since_minutes=15&limit=500&min_lat=...       (keyless; GOES GLM snapshot)\n  POST /glm-ingest    (scanner)\n  POST /lightning-webhook  (WarPulse zone alerts; HMAC-verified)\n  POST/GET /zones + DELETE /zones/{id}  (X-API-Key relay; user zone mgmt)\n  POST /zone-register | /zone-unregister  (webhook-secret registry)\n  GET  /stats         (anonymous usage counts: daily/active users)\n\nDevice Link (ephemeral, zero-knowledge):\n  POST /link-put  { id, blob, ttl? } -> { ok, ttl }\n  POST /link-get  { id }             -> { ok, blob }  (one-time read)\n\nPush API:\n  POST /subscribe\n  POST /unsubscribe\n  POST /feed-token    { endpoint } -> { token }\n  GET  /feed?token=...  (public RSS 2.0)\n  GET  /subscriptions (scanner)\n  POST /mark-alert    (scanner)\n  POST /feed-update   (scanner)\n  POST /scan-cadence  (scanner)\n  GET/POST /scan-due  (scanner)\n',
      { headers: { 'Content-Type': 'text/plain', ...CORS } }
    );
  },
};

function safeParse(s, fallback) {
  try { return s ? JSON.parse(s) : fallback; } catch { return fallback; }
}

// ---- RSS feed helpers ----

// 128-bit hex feed token. Unguessable bearer that maps to a code, kept separate
// from the short manage code so a shared feed URL never exposes account control.
function mintToken() {
  const a = new Uint8Array(16);
  crypto.getRandomValues(a);
  return Array.from(a).map(x => x.toString(16).padStart(2, '0')).join('');
}

// Get the existing feed token for a code, or mint+persist a new one. Stored as a
// bidirectional pair in `meta`: feedcode:<code> -> token and feedtok:<token> -> code.
async function feedTokenForCode(env, code, create) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)').run();
  const k = 'feedcode:' + code;
  const row = await env.DB.prepare('SELECT value FROM meta WHERE key = ?').bind(k).first();
  if (row && row.value) return row.value;
  if (!create) return null;
  const tok = mintToken();
  await env.DB.prepare("INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(k, tok).run();
  await env.DB.prepare("INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind('feedtok:' + tok, code).run();
  return tok;
}

function xmlEsc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

// Wrap rich body text in CDATA so HTML line breaks render; neutralise any ]]>.
function cdata(s) {
  return '<![CDATA[' + String(s == null ? '' : s).replace(/]]>/g, ']]&gt;') + ']]>';
}

function rssDoc({ channelTitle, link, description, lastBuild, items }) {
  const head =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>' +
    `<title>${xmlEsc(channelTitle)}</title>` +
    `<link>${xmlEsc(link)}</link>` +
    `<description>${xmlEsc(description)}</description>` +
    `<lastBuildDate>${new Date(lastBuild).toUTCString()}</lastBuildDate>` +
    '<ttl>5</ttl>';
  const body = items.map(it =>
    '<item>' +
    `<title>${xmlEsc(it.title)}</title>` +
    `<description>${cdata(String(it.body || '').replace(/\n/g, '<br/>'))}</description>` +
    `<pubDate>${new Date(it.time).toUTCString()}</pubDate>` +
    `<guid isPermaLink="false">${xmlEsc(it.guid)}</guid>` +
    `<link>${xmlEsc(link)}</link>` +
    '</item>'
  ).join('');
  return head + body + '</channel></rss>';
}
