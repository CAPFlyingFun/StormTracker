// Shared Open-Meteo request policy for the browser PWA and Node scanner.
// Keep this file CommonJS-compatible: scanner/detect.js imports it with
// createRequire, while the PWA loads it as a classic script.
(function exposeOpenMeteoClient(root, build) {
  const api = build();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root && root.document && root.fetch) api.install(root);
})(typeof globalThis !== 'undefined' ? globalThis : this, function buildOpenMeteoClient() {
  'use strict';

  const DAILY_LIMIT = 10000;
  const SAFE_DAILY_BUDGET = 6500;
  const BUDGET_KEY = 'st_omBudget_v1';
  const PROXY_UNSUPPORTED_KEY = 'st_omProxyUnsupportedUntil';
  const CACHE_DB = 'stormtracker-weather-cache';
  const CACHE_STORE = 'responses';

  function utcDay(ms) {
    return new Date(ms).toISOString().slice(0, 10);
  }

  function parseUrl(input) {
    if (input instanceof URL) return new URL(input.href);
    const raw = typeof input === 'string' ? input : input && input.url;
    return new URL(raw, 'https://stormtracker.invalid');
  }

  function locationCount(params) {
    const lat = (params.get('latitude') || '').split(',').filter(Boolean).length;
    const lon = (params.get('longitude') || '').split(',').filter(Boolean).length;
    return Math.max(lat, lon, 1);
  }

  function variableCount(params) {
    const fields = ['current', 'minutely_15', 'hourly', 'daily', 'weekly', 'monthly'];
    return fields.reduce((count, field) => {
      const value = params.get(field);
      return count + (value ? value.split(',').filter(Boolean).length : 0);
    }, 0);
  }

  function dateRangeDays(params) {
    const pastDays = Number(params.get('past_days') || 0);
    const forecastDays = Number(params.get('forecast_days') || 0);
    const hours = Number(params.get('past_hours') || 0) + Number(params.get('forecast_hours') || 0);
    if (pastDays || forecastDays) return Math.max(1, pastDays + forecastDays);
    if (hours) return Math.max(1, hours / 24);
    const start = Date.parse(params.get('start_date') || '');
    const end = Date.parse(params.get('end_date') || '');
    if (Number.isFinite(start) && Number.isFinite(end) && end >= start) {
      return Math.max(1, (end - start) / 86400000 + 1);
    }
    return 1;
  }

  function estimateWeightedCost(input) {
    const url = parseUrl(input);
    const params = url.searchParams;
    const path = url.pathname;
    const locations = locationCount(params);
    if (/\/v1\/elevation$/.test(path)) return locations;
    if (/\/v1\/forecast$|\/v1\/marine$|\/v1\/air-quality$/.test(path)) {
      const models = (params.get('models') || '').split(',').filter(Boolean).length || 1;
      const effectiveVariables = variableCount(params) * models;
      const days = dateRangeDays(params);
      const perLocation = Math.max(1, (effectiveVariables / 10) * Math.max(1, days / 14));
      return locations * perLocation;
    }
    return 1;
  }

  function classifyRequest(input) {
    const url = parseUrl(input);
    const params = url.searchParams;
    const path = url.pathname;
    const locations = locationCount(params);
    if (url.hostname === 'geocoding-api.open-meteo.com') {
      return { scope: 'geocoding', kind: 'geocoding', ttlMs: 6 * 3600000, maxStaleMs: 24 * 3600000 };
    }
    if (/\/v1\/elevation$/.test(path)) {
      return { scope: 'weather', kind: 'elevation', ttlMs: 7 * 86400000, maxStaleMs: 30 * 86400000 };
    }
    if (/\/v1\/marine$/.test(path)) {
      return { scope: 'weather', kind: 'marine', ttlMs: 30 * 60000, maxStaleMs: 6 * 3600000 };
    }
    // own scope: an air quality failure must never pause the weather requests
    if (/\/v1\/air-quality$/.test(path)) {
      return { scope: 'air', kind: 'air-quality', ttlMs: 3600000, maxStaleMs: 3 * 3600000 };
    }
    if (/\/v1\/forecast$/.test(path)) {
      if (locations > 1) return { scope: 'grid', kind: 'pressure-grid', ttlMs: 2 * 3600000, maxStaleMs: 6 * 3600000 };
      if (Number(params.get('past_days') || 0) >= 20) {
        return { scope: 'weather', kind: 'history', ttlMs: 6 * 3600000, maxStaleMs: 48 * 3600000 };
      }
      if (/wind_speed_(925|850|700|500|300)hPa/.test(params.get('current') || '')) {
        return { scope: 'aloft', kind: 'winds-aloft', ttlMs: 30 * 60000, maxStaleMs: 3 * 3600000 };
      }
      if (/ncep_hrrr_conus|hrrr/i.test(params.get('models') || '')) {
        return { scope: 'weather', kind: 'optional-model', ttlMs: 15 * 60000, maxStaleMs: 3 * 3600000 };
      }
      return { scope: 'weather', kind: 'point-forecast', ttlMs: 15 * 60000, maxStaleMs: 24 * 3600000 };
    }
    return { scope: 'weather', kind: 'other', ttlMs: 0, maxStaleMs: 0 };
  }

  function createIndexedDbCache(target) {
    const memory = new Map();
    let dbPromise = null;
    function openDb() {
      if (!target.indexedDB) return Promise.resolve(null);
      if (!dbPromise) {
        dbPromise = new Promise((resolve) => {
          try {
            const req = target.indexedDB.open(CACHE_DB, 1);
            req.onupgradeneeded = () => {
              const db = req.result;
              if (!db.objectStoreNames.contains(CACHE_STORE)) db.createObjectStore(CACHE_STORE);
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve(null);
            req.onblocked = () => resolve(null);
          } catch (_) { resolve(null); }
        });
      }
      return dbPromise;
    }
    return {
      async get(key) {
        if (memory.has(key)) return memory.get(key);
        const db = await openDb();
        if (!db) return null;
        return new Promise((resolve) => {
          try {
            const req = db.transaction(CACHE_STORE, 'readonly').objectStore(CACHE_STORE).get(key);
            req.onsuccess = () => {
              const value = req.result || null;
              if (value) memory.set(key, value);
              resolve(value);
            };
            req.onerror = () => resolve(null);
          } catch (_) { resolve(null); }
        });
      },
      async set(key, value) {
        memory.set(key, value);
        const db = await openDb();
        if (!db) return;
        await new Promise((resolve) => {
          try {
            const tx = db.transaction(CACHE_STORE, 'readwrite');
            tx.objectStore(CACHE_STORE).put(value, key);
            tx.oncomplete = tx.onerror = tx.onabort = () => resolve();
          } catch (_) { resolve(); }
        });
      },
      async remove(key) {
        memory.delete(key);
        const db = await openDb();
        if (!db) return;
        await new Promise((resolve) => {
          try {
            const tx = db.transaction(CACHE_STORE, 'readwrite');
            tx.objectStore(CACHE_STORE).delete(key);
            tx.oncomplete = tx.onerror = tx.onabort = () => resolve();
          } catch (_) { resolve(); }
        });
      },
    };
  }

  function safeStorage(target, override) {
    if (override) return override;
    try {
      const storage = target.localStorage;
      const probe = '__st_om_probe';
      storage.setItem(probe, '1');
      storage.removeItem(probe);
      return storage;
    } catch (_) {
      const memory = new Map();
      return { getItem: key => memory.get(key) || null, setItem: (key, value) => memory.set(key, String(value)) };
    }
  }

  function parseHeaders(headers) {
    const get = (name) => {
      try { return headers && headers.get(name); } catch (_) { return null; }
    };
    const number = name => {
      const value = Number(get(name));
      return Number.isFinite(value) ? value : null;
    };
    return {
      cost: number('X-RateLimit-Cost'),
      limit: number('X-RateLimit-Limit'),
      remaining: number('X-RateLimit-Remaining'),
      windowSeconds: number('X-RateLimit-Window'),
      resetSeconds: number('X-RateLimit-Reset'),
      retryAfter: get('Retry-After'),
    };
  }

  function parseRetryAfter(value, now) {
    if (!value) return 0;
    const seconds = Number(value);
    if (Number.isFinite(seconds) && seconds >= 0) return seconds * 1000;
    const date = Date.parse(value);
    return Number.isFinite(date) ? Math.max(0, date - now) : 0;
  }

  function responseFromEntry(entry, now, stale) {
    const headers = new Headers(entry.headers || [['Content-Type', 'application/json']]);
    ['X-RateLimit-Cost', 'X-RateLimit-Limit', 'X-RateLimit-Remaining',
      'X-RateLimit-Window', 'X-RateLimit-Reset', 'Retry-After'].forEach(k => headers.delete(k));
    headers.set('X-StormTracker-Cache', stale ? 'STALE' : 'HIT');
    headers.set('X-StormTracker-Fetched-At', String(entry.fetchedAt));
    headers.set('X-StormTracker-Data-Age-Ms', String(Math.max(0, now - entry.fetchedAt)));
    headers.set('X-StormTracker-Estimated-Cost', String(entry.cost || 0));
    return new Response(entry.body, { status: 200, headers });
  }

  function errorResponse(status, message, extra) {
    const headers = new Headers({ 'Content-Type': 'application/json' });
    Object.entries(extra || {}).forEach(([key, value]) => headers.set(key, String(value)));
    return new Response(JSON.stringify({ error: true, reason: message }), { status, headers });
  }

  function createOpenMeteoClient(options) {
    options = options || {};
    const target = options.target || (typeof globalThis !== 'undefined' ? globalThis : {});
    const storage = safeStorage(target, options.storage);
    const cache = options.cache || createIndexedDbCache(target);
    const fetchImpl = options.fetchImpl || target.fetch && target.fetch.bind(target);
    const now = options.now || Date.now;
    const random = options.random || Math.random;
    const inflight = new Map();
    const dailyTarget = options.safeDailyBudget || SAFE_DAILY_BUDGET;
    const dailyLimit = options.dailyLimit || DAILY_LIMIT;

    function readBudget(scope) {
      let state = null;
      try { state = JSON.parse(storage.getItem(BUDGET_KEY) || 'null'); } catch (_) {}
      const today = utcDay(now());
      if (!state || state.day !== today) {
        state = { day: today, estimatedUsed: 0, knownUsed: 0, blockedUntil: 0, retryCount: 0, reason: '' };
      }
      state.scopes = state.scopes || {};
      state.globalBlockedUntil = Number(state.globalBlockedUntil) || 0;
      state.globalReason = state.globalReason || '';
      state.scopes[scope] = state.scopes[scope] || { blockedUntil: 0, retryCount: 0, reason: '' };
      return state;
    }

    function writeBudget(state) {
      try { storage.setItem(BUDGET_KEY, JSON.stringify(state)); } catch (_) {}
    }

    function totalUsed(state) {
      return Math.max(Number(state.estimatedUsed) || 0, Number(state.knownUsed) || 0);
    }

    function reserveLocalCost(scope, cost) {
      const state = readBudget(scope);
      if (totalUsed(state) + cost > dailyTarget) return false;
      state.estimatedUsed = (Number(state.estimatedUsed) || 0) + cost;
      writeBudget(state);
      return true;
    }

    function effectivePolicy(policy, state) {
      const used = totalUsed(state);
      const ratio = used / dailyTarget;
      const base = policy || {};
      const kind = base.kind || 'point-forecast';
      let ttlMs = Number(base.ttlMs) || 0;
      if (!ttlMs) ttlMs = (kind === 'pressure-grid' ? 2 * 3600000
        : kind === 'winds-aloft' ? 30 * 60000
        : kind === 'optional-model' || kind === 'point-forecast' ? 15 * 60000 : 0);
      if (kind === 'pressure-grid') {
        if (ratio >= 0.7) ttlMs = Math.max(ttlMs, 6 * 3600000);
        else if (ratio >= 0.45) ttlMs = Math.max(ttlMs, 4 * 3600000);
      }
      return { ...base, kind, ttlMs, used, ratio };
    }

    function cacheKey(url, init) {
      const method = (init && init.method || 'GET').toUpperCase();
      const normalized = new URL(url.href);
      normalized.hash = '';
      normalized.searchParams.sort();
      return method + ':' + normalized.href;
    }

    function proxyBase() {
      if (options.workerUrl) return String(options.workerUrl).replace(/\/+$/, '');
      try {
        if (target.STORMTRACKER_PROXY_BASE) return String(target.STORMTRACKER_PROXY_BASE).replace(/\/+$/, '');
        const override = storage.getItem('st_pushApiUrl');
        return override ? String(override).replace(/\/+$/, '') : '';
      } catch (_) { return ''; }
    }

    function isProxyable(url) {
      return url.hostname !== 'geocoding-api.open-meteo.com'
        && /^(api|marine-api|customer-api)\.open-meteo\.com$/.test(url.hostname)
        && /^\/v1\/(forecast|marine|elevation)$/.test(url.pathname);
    }

    async function proxyFetch(url, init, key, policy) {
      if (!options.workerAllRequests && policy.kind !== 'pressure-grid' && policy.kind !== 'winds-aloft') return null;
      const base = proxyBase();
      if (!base || !isProxyable(url) || !fetchImpl) return null;
      const unsupportedUntil = Number(storage.getItem(PROXY_UNSUPPORTED_KEY) || 0);
      if (unsupportedUntil > now()) return null;
      const requestHeaders = new Headers({ 'Content-Type': 'application/json', ...(options.workerHeaders || {}) });
      let response;
      try {
        response = await fetchImpl(base + '/weather', {
          method: 'POST',
          headers: requestHeaders,
          body: JSON.stringify({ path: url.pathname, query: url.searchParams.toString(), kind: policy.kind }),
          signal: init && init.signal,
        });
      } catch (error) {
        // v8.76: our own time limit ran out (slow link). Not a server error, so no 503.
        if (init && init.signal && init.signal.aborted) throw error;
        return errorResponse(503, 'Shared weather cache unavailable; request deferred.', {
          'X-StormTracker-Budget-Deferred': '1',
          'Retry-After': '60',
        });
      }
      if (response.status === 404 || response.status === 405) {
        try { storage.setItem(PROXY_UNSUPPORTED_KEY, String(now() + 10 * 60000)); } catch (_) {}
        return null;
      }
      if (response.status >= 500 && !response.headers.get('X-StormTracker-Budget-Deferred')) {
        return errorResponse(503, 'Shared weather cache returned an error; request deferred.', {
          'X-StormTracker-Budget-Deferred': '1',
          'Retry-After': '60',
        });
      }
      return response;
    }

    function dailyBlockUntil(headers, reason, nowMs) {
      const info = parseHeaders(headers);
      const retryMs = parseRetryAfter(info.retryAfter, nowMs);
      const daily = info.windowSeconds != null && info.windowSeconds >= 43200
        || /daily.{0,30}(limit|quota)|(?:limit|quota).{0,30}daily/i.test(reason || '');
      const reset = info.resetSeconds != null ? info.resetSeconds * 1000 : 0;
      if (daily) {
        const fallback = Date.UTC(new Date(nowMs).getUTCFullYear(), new Date(nowMs).getUTCMonth(),
          new Date(nowMs).getUTCDate() + 1) + 10 * 60000;
        return Math.max(nowMs + retryMs, reset || fallback) + Math.floor(random() * 30000);
      }
      return nowMs + Math.max(retryMs, 30000);
    }

    function recordResponse(scope, response, estimatedCost, reason, accounting) {
      accounting = accounting || {};
      const state = readBudget(scope);
      const scoped = state.scopes[scope];
      const info = parseHeaders(response.headers);
      const cost = info.cost != null ? info.cost : estimatedCost;
      if (response.headers.get('X-StormTracker-Budget-Deferred') === '1' && response.status >= 500) {
        const retryMs = parseRetryAfter(info.retryAfter, now());
        scoped.blockedUntil = Math.max(Number(scoped.blockedUntil) || 0, now() + Math.max(30000, retryMs));
        scoped.reason = 'shared-budget';
        writeBudget(state);
        return Promise.resolve(0);
      }
      if (response.status === 429) {
        const bodyTextPromise = response.clone().text().catch(() => '');
        return bodyTextPromise.then(text => {
          let bodyReason = reason || '';
          try { bodyReason = JSON.parse(text).reason || bodyReason; } catch (_) {}
          const until = dailyBlockUntil(response.headers, bodyReason, now());
          scoped.blockedUntil = Math.max(Number(scoped.blockedUntil) || 0, until);
          scoped.reason = /daily/i.test(bodyReason) || (info.windowSeconds || 0) >= 43200 ? 'daily-quota' : 'rate-limit';
          if (scoped.reason === 'daily-quota') {
            state.globalBlockedUntil = Math.max(Number(state.globalBlockedUntil) || 0, until);
            state.globalReason = 'daily-quota';
          }
          scoped.retryCount = Math.min(12, (scoped.retryCount || 0) + 1);
          writeBudget(state);
          return cost;
        });
      }
      if (response.ok) {
        if (accounting.reserved) {
          state.estimatedUsed = Math.max(0, (Number(state.estimatedUsed) || 0) + cost - estimatedCost);
        } else if (!accounting.proxied) {
          state.estimatedUsed = Math.max(0, (Number(state.estimatedUsed) || 0) + cost);
        }
        if (!accounting.proxied && info.windowSeconds != null && info.windowSeconds >= 43200
          && info.limit != null && info.remaining != null) {
          state.knownUsed = Math.max(Number(state.knownUsed) || 0, info.limit - info.remaining);
        }
        scoped.blockedUntil = 0;
        scoped.retryCount = 0;
        scoped.reason = '';
      } else if (response.status >= 500 || response.status === 408) {
        scoped.retryCount = Math.min(12, (scoped.retryCount || 0) + 1);
        const delay = Math.min(30 * 60000, 5000 * Math.pow(2, scoped.retryCount - 1));
        scoped.blockedUntil = Math.max(Number(scoped.blockedUntil) || 0, now() + delay);
        scoped.reason = 'transient-provider-error';
        if (accounting.reserved) {
          state.estimatedUsed = Math.max(0, (Number(state.estimatedUsed) || 0) + cost - estimatedCost);
        } else if (!accounting.proxied) {
          state.estimatedUsed = Math.max(0, (Number(state.estimatedUsed) || 0) + cost);
        }
      } else if (!response.ok) {
        if (accounting.reserved) {
          state.estimatedUsed = Math.max(0, (Number(state.estimatedUsed) || 0) + cost - estimatedCost);
        } else if (!accounting.proxied) {
          state.estimatedUsed = Math.max(0, (Number(state.estimatedUsed) || 0) + cost);
        }
      }
      writeBudget(state);
      return Promise.resolve(cost);
    }

    async function fetchNetwork(url, init, key, policy, estimatedCost, staleEntry) {
      const state = readBudget(policy.scope);
      const scoped = state.scopes[policy.scope];
      const currentTime = now();
      const blockedUntil = Math.max(Number(state.globalBlockedUntil) || 0, Number(scoped.blockedUntil) || 0);
      if (blockedUntil > currentTime) {
        if (staleEntry && currentTime - staleEntry.fetchedAt <= policy.maxStaleMs) {
          return responseFromEntry(staleEntry, currentTime, true);
        }
        return errorResponse(429, 'Open-Meteo requests paused until provider reset/backoff expires.', {
          'Retry-After': Math.ceil((blockedUntil - currentTime) / 1000),
          'X-StormTracker-Budget-Deferred': '1',
        });
      }
      if ((policy.kind === 'pressure-grid' && policy.ratio >= 0.85)
        || (policy.used + estimatedCost > dailyTarget)
        || (policy.kind === 'optional-model' && policy.used >= dailyTarget * 0.65)) {
        if (staleEntry && currentTime - staleEntry.fetchedAt <= policy.maxStaleMs) {
          return responseFromEntry(staleEntry, currentTime, true);
        }
        return errorResponse(503, 'Open-Meteo request deferred to preserve the remaining daily budget.', {
          'X-StormTracker-Budget-Deferred': '1',
        });
      }
      if (!fetchImpl) return errorResponse(503, 'Weather provider fetch is unavailable.');

      const customerHost = url.hostname === 'customer-api.open-meteo.com';
      const hasKey = url.searchParams.has('apikey') || new Headers(init.headers || {}).has('x-api-key');
      if (customerHost && !hasKey) return errorResponse(401, 'Customer endpoint requires a subscription API key.');

      let response;
      try { response = await proxyFetch(url, init, key, policy); }
      catch (error) {
        if (staleEntry && now() - staleEntry.fetchedAt <= policy.maxStaleMs) {
          return responseFromEntry(staleEntry, now(), true);
        }
        throw error;
      }
      const proxied = !!response;
      let reserved = false;
      if (!response) {
        if (!reserveLocalCost(policy.scope, estimatedCost)) {
          if (staleEntry && currentTime - staleEntry.fetchedAt <= policy.maxStaleMs) {
            return responseFromEntry(staleEntry, currentTime, true);
          }
          return errorResponse(503, 'Open-Meteo request deferred to preserve the remaining daily budget.', {
            'X-StormTracker-Budget-Deferred': '1',
          });
        }
        reserved = true;
        try { response = await fetchImpl(url.href, init); }
        catch (error) {
          const updated = readBudget(policy.scope);
          const s = updated.scopes[policy.scope];
          s.retryCount = Math.min(12, (s.retryCount || 0) + 1);
          s.blockedUntil = now() + Math.min(30000, 1000 * Math.pow(2, s.retryCount));
          s.reason = 'network-error';
          writeBudget(updated);
          if (staleEntry && now() - staleEntry.fetchedAt <= policy.maxStaleMs) {
            return responseFromEntry(staleEntry, now(), true);
          }
          throw error;
        }
      }
      await recordResponse(policy.scope, response, estimatedCost, '', { reserved, proxied });

      if (response.ok && policy.ttlMs > 0) {
        try {
          const body = await response.clone().text();
          const headers = Array.from(response.headers.entries())
            .filter(([name]) => !/^(content-length|content-encoding|transfer-encoding)$/i.test(name));
          const providerFetchedAt = Number(response.headers.get('X-StormTracker-Fetched-At')) || now();
          await cache.set(key, {
            body, headers, fetchedAt: providerFetchedAt, cost: parseHeaders(response.headers).cost || estimatedCost,
          });
        } catch (_) {}
      }
      if (!response.ok && staleEntry && now() - staleEntry.fetchedAt <= policy.maxStaleMs) {
        return responseFromEntry(staleEntry, now(), true);
      }
      return response;
    }

    async function request(input, init, overridePolicy) {
      init = init || {};
      const url = parseUrl(input);
      const customerHost = url.hostname === 'customer-api.open-meteo.com';
      const hasKey = url.searchParams.has('apikey') || new Headers(init.headers || {}).has('x-api-key');
      if (customerHost && !hasKey) {
        return errorResponse(401, 'Customer endpoint requires a subscription API key.');
      }
      if (isDisabled()) {
        return errorResponse(503, 'Open-Meteo disabled for this test.', {
          'X-StormTracker-Budget-Deferred': '1',
        });
      }
      const basePolicy = classifyRequest(url);
      const policy = effectivePolicy({ ...basePolicy, ...(overridePolicy || {}) }, readBudget(basePolicy.scope));
      const key = cacheKey(url, init);
      const currentTime = now();
      const entry = policy.ttlMs > 0 ? await cache.get(key) : null;
      if (entry && currentTime - entry.fetchedAt <= policy.ttlMs) {
        return responseFromEntry(entry, currentTime, false);
      }
      const staleEntry = entry && currentTime - entry.fetchedAt <= policy.maxStaleMs ? entry : null;
      if (policy.kind === 'optional-model' && policy.used >= dailyTarget * 0.65) {
        if (staleEntry) return responseFromEntry(staleEntry, currentTime, true);
        return errorResponse(503, 'Optional model comparison skipped to preserve the daily budget.', {
          'X-StormTracker-Budget-Deferred': '1',
        });
      }
      const existing = inflight.get(key);
      if (existing) return (await existing).clone();
      const estimatedCost = estimateWeightedCost(url);
      const pending = fetchNetwork(url, init, key, policy, estimatedCost, staleEntry)
        .finally(() => inflight.delete(key));
      inflight.set(key, pending);
      return (await pending).clone();
    }

    function metadata(response) {
      const fetchedAt = Number(response && response.headers && response.headers.get('X-StormTracker-Fetched-At')) || now();
      const ageMs = Number(response && response.headers && response.headers.get('X-StormTracker-Data-Age-Ms'));
      return {
        fetchedAt,
        downloadedAt: now(),
        ageMs: Number.isFinite(ageMs) ? Math.max(0, ageMs) : Math.max(0, now() - fetchedAt),
        cache: response && response.headers && response.headers.get('X-StormTracker-Cache') || 'MISS',
        cost: parseHeaders(response && response.headers).cost
          ?? (Number(response && response.headers && response.headers.get('X-StormTracker-Estimated-Cost')) || null),
        remaining: parseHeaders(response && response.headers).remaining,
        resetSeconds: parseHeaders(response && response.headers).resetSeconds,
      };
    }

    function status(scope) {
      const state = readBudget(scope || 'weather');
      const scoped = state.scopes[scope || 'weather'];
      return {
        day: state.day,
        estimatedUsed: totalUsed(state),
        safeBudget: dailyTarget,
        hardLimit: dailyLimit,
        reason: scoped.reason || '',
        disabled: isDisabled(),
        globalReason: state.globalReason || '',
        globalBlockedUntil: Number(state.globalBlockedUntil) || 0,
        blockedUntil: Math.max(Number(scoped.blockedUntil) || 0, Number(state.globalBlockedUntil) || 0),
      };
    }

    function isDisabled() {
      if (options.disabled || target.__ST_DISABLE_OPEN_METEO) return true;
      try { return new URLSearchParams(target.location && target.location.search || '').get('disableOpenMeteo') === '1'; }
      catch (_) { return false; }
    }

    function install(targetRoot) {
      const host = targetRoot || target;
      if (!host || typeof host.fetch !== 'function' || host.__stOpenMeteoInstalled) return host && host.OpenMeteoClient;
      const originalFetch = host.fetch.bind(host);
      const client = createOpenMeteoClient({
        ...options,
        target: host,
        fetchImpl: originalFetch,
      });
      host.OpenMeteoClient = client;
      host.__stOpenMeteoInstalled = true;
      host.fetch = function stormTrackerFetch(input, init) {
        let url;
        try { url = parseUrl(input); } catch (_) { return originalFetch(input, init); }
        if (!/open-meteo\.com$/i.test(url.hostname)) return originalFetch(input, init);
        if (url.hostname === 'customer-api.open-meteo.com') return client.request(input, init);
        return client.request(input, init);
      };
      return client;
    }

    return { request, status, metadata, estimateWeightedCost, classifyRequest, install };
  }

  return {
    DAILY_LIMIT,
    SAFE_DAILY_BUDGET,
    estimateWeightedCost,
    classifyRequest,
    parseHeaders,
    createOpenMeteoClient,
    install(target, options) {
      return createOpenMeteoClient({ ...(options || {}), target: target || globalThis }).install(target || globalThis);
    },
  };
});
