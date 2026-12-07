// Evidence-first storm lifecycle and storm-relative environmental flow.
// This module is deliberately source-agnostic and has no network activity.
(function(root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.StormLifecycle = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function() {
  'use strict';

  const MAX_TRACKS = 81; // 80 cells plus one dominant coherent echo band
  const MAX_SCANS = 5;
  const MAX_HISTORY_MS = 90 * 60 * 1000;
  const MAX_RADAR_AGE_MS = 15 * 60 * 1000;
  const MAX_LIGHTNING_AGE_MS = 10 * 60 * 1000;
  const OBSERVED_LIGHTNING = new Set(['warpulse', 'glm']);
  const FLOW_SAMPLE_RADII_MI = [25, 50];

  function finite(value) {
    return typeof value === 'number' && Number.isFinite(value);
  }

  function _vectorToward(speedMph, fromDeg) {
    if (!finite(speedMph) || !finite(fromDeg) || speedMph < 0) return null;
    const r = ((fromDeg % 360) + 360) % 360 * Math.PI / 180;
    // Meteorological direction is where the wind comes FROM.
    return { east: -speedMph * Math.sin(r), north: -speedMph * Math.cos(r) };
  }

  function _motionVector(motion) {
    if (!motion || !finite(motion.direction) || !finite(motion.speed) || motion.speed < 2) return null;
    const r = ((motion.direction % 360) + 360) % 360 * Math.PI / 180;
    return { east: motion.speed * Math.sin(r), north: motion.speed * Math.cos(r) };
  }

  function classifyFlowSectors(sectors) {
    const usable = (sectors || []).filter(s => s && finite(s.radialMph) && finite(s.tangentialMph));
    if (usable.length < 3) return { type: 'mixed', reason: 'fewer than three usable sectors' };
    const inward = usable.filter(s => s.radialMph <= -2).length;
    const outward = usable.filter(s => s.radialMph >= 2).length;
    const cross = usable.filter(s => Math.abs(s.radialMph) < 2 && Math.abs(s.tangentialMph) >= 2).length;
    const avgRadial = usable.reduce((sum, s) => sum + s.radialMph, 0) / usable.length;
    if (inward >= 3 && avgRadial <= -2) return { type: 'convergence', reason: 'relative flow is inward in at least three sectors' };
    if (outward >= 3 && avgRadial >= 2) return { type: 'divergence', reason: 'relative flow is outward in at least three sectors' };
    if (cross >= 3) return { type: 'crossflow', reason: 'tangential flow dominates in at least three sectors' };
    if (inward >= 2) return { type: 'inflow', reason: 'inward relative flow is present but not uniform around the cell' };
    if (outward >= 2) return { type: 'outflow', reason: 'outward relative flow is present but not uniform around the cell' };
    return { type: 'mixed', reason: 'sector directions do not support one flow pattern' };
  }

  function _metricValues(history, key) {
    return history.map(row => row[key]).filter(finite);
  }

  function _areaTrend(values) {
    if (values.length < 3) return 'unknown';
    const first = values[0], middle = values[Math.floor(values.length / 2)], last = values[values.length - 1];
    const scale = Math.max(1, Math.abs(first));
    const change = (last - first) / scale;
    const rises = middle >= first * 0.85 && last >= middle * 0.85;
    const falls = middle <= first * 1.15 && last <= middle * 1.15;
    if (change >= 0.25 && rises) return 'increasing';
    if (change <= -0.25 && falls) return 'decreasing';
    if (Math.abs(change) <= 0.20) return 'steady';
    return 'mixed';
  }

  function _radarTrend(history) {
    if (history.length < 3) return { type: 'unknown', reason: 'need three comparable radar scans' };
    const dbz = _metricValues(history, 'peakDbz');
    const area = _metricValues(history, 'area30');
    if (dbz.length !== history.length || area.length !== history.length) {
      return { type: 'unknown', reason: 'radar intensity or echo-footprint samples are missing' };
    }
    const first = history[0], middle = history[Math.floor(history.length / 2)], last = history[history.length - 1];
    const deltaDbz = last.peakDbz - first.peakDbz;
    const areaChange = _areaTrend(area);
    const rising = middle.peakDbz >= first.peakDbz - 2 && last.peakDbz >= middle.peakDbz - 2;
    const falling = middle.peakDbz <= first.peakDbz + 2 && last.peakDbz <= middle.peakDbz + 2;
    if (deltaDbz >= 6 && rising && areaChange === 'increasing') return { type: 'increasing', reason: 'peak reflectivity and sampled 30+ dBZ footprint both increased' };
    if (deltaDbz <= -6 && falling && areaChange === 'decreasing') return { type: 'decreasing', reason: 'peak reflectivity and sampled 30+ dBZ footprint both decreased' };
    if (Math.abs(deltaDbz) <= 3 && areaChange === 'steady') return { type: 'steady', reason: 'peak reflectivity and sampled footprint changed little' };
    return { type: 'mixed', reason: 'reflectivity and footprint trends do not agree clearly' };
  }

  function _regenerationRadarTrend(history) {
    if (history.length < 5) return null;
    const earlier = history.slice(0, -2);
    const troughIndex = earlier.reduce((best, row, i) => row.peakDbz < earlier[best].peakDbz ? i : best, 0);
    const first = earlier[0], trough = earlier[troughIndex];
    const beforeRebound = history[history.length - 2], last = history[history.length - 1];
    const declined = troughIndex > 0 &&
      first.peakDbz - trough.peakDbz >= 6 &&
      first.area30 - trough.area30 >= Math.max(2, first.area30 * 0.2);
    const rebounded = last.peakDbz - beforeRebound.peakDbz >= 4 &&
      last.area30 - beforeRebound.area30 >= Math.max(2, beforeRebound.area30 * 0.2);
    return declined && rebounded
      ? { type: 'increasing', reason: 'reflectivity and sampled footprint rebounded after a measured decline' }
      : null;
  }

  function _lightningTrend(lightning, now) {
    if (!lightning || !OBSERVED_LIGHTNING.has(lightning.source)) return { type: 'unknown', reason: 'no observed lightning feed is available' };
    if (!finite(lightning.receivedAt) || now - lightning.receivedAt > MAX_LIGHTNING_AGE_MS) {
      return { type: 'unknown', reason: 'observed lightning data is stale' };
    }
    if (!finite(lightning.recent) || !finite(lightning.previous)) return { type: 'unknown', reason: 'lightning timestamps are unavailable' };
    const recent = Math.max(0, lightning.recent), previous = Math.max(0, lightning.previous);
    if (recent >= 5 && previous <= 1) return { type: 'increasing', reason: 'at least five observed flashes followed no more than one in the earlier window' };
    if (previous >= 2 && recent >= Math.max(3, previous * 1.5)) return { type: 'increasing', reason: 'observed flash count increased in the recent window' };
    if (previous >= 4 && recent <= previous * 0.5) return { type: 'decreasing', reason: 'observed flash count fell in the recent window' };
    if (recent >= 2 && previous >= 2 && recent / previous >= 0.67 && recent / previous <= 1.5) {
      return { type: 'steady', reason: 'observed flash counts were similar in both windows' };
    }
    return { type: 'unknown', reason: 'too few observed flashes to establish a trend' };
  }

  function _wasDecliningThenRising(history) {
    if (history.length < 4) return false;
    const peak = Math.max(...history.slice(0, -2).map(row => row.peakDbz));
    const trough = Math.min(...history.slice(0, -2).map(row => row.peakDbz));
    const lastTwo = history.slice(-2);
    return peak - trough >= 6 &&
      lastTwo[1].peakDbz - lastTwo[0].peakDbz >= 4 &&
      lastTwo[1].area30 >= lastTwo[0].area30;
  }

  function _insufficient(history, reason, lightning) {
    return {
      status: 'insufficient_data',
      label: 'Insufficient data',
      confidence: 'not rated',
      reason,
      scanCount: history ? history.length : 0,
      spanMs: history && history.length > 1 ? history[history.length - 1].validAt - history[0].validAt : 0,
      radarSource: history && history.length ? history[history.length - 1].source : null,
      lightningSource: lightning && OBSERVED_LIGHTNING.has(lightning.source) ? lightning.source : null,
      evidence: []
    };
  }

  function lifecycleProgressMessage(summary) {
    if (!summary || summary.status !== 'insufficient_data') return '';
    const scanCount = Math.max(0, Math.floor(finite(summary.scanCount) ? summary.scanCount : 0));
    const spanMs = Math.max(0, finite(summary.spanMs) ? summary.spanMs : 0);
    const spanMinutes = Math.round(spanMs / 60000);
    if (scanCount < 3) {
      return `Collecting radar history: ${scanCount}/3 comparable scans; ${spanMinutes}/15 min observed.`;
    }
    if (spanMs < 15 * 60 * 1000) {
      return `Radar history: ${scanCount} scans; ${spanMinutes}/15 min observed. Waiting for a longer span.`;
    }
    const reason = String(summary.reason || 'more comparable observations are needed').replace(/[.!?]+$/, '');
    return `Insufficient data: ${reason} (${scanCount} scans over ${spanMinutes} min).`;
  }

  function analyzeHistory(history, lightning, now) {
    now = finite(now) ? now : Date.now();
    history = (history || []).filter(row => row && finite(row.validAt) && finite(row.peakDbz) && finite(row.area30));
    if (history.length < 3) return _insufficient(history, 'Need three comparable radar scans.', lightning);
    const spanMs = history[history.length - 1].validAt - history[0].validAt;
    if (spanMs < 15 * 60 * 1000) return _insufficient(history, 'Radar observations are too close together.', lightning);
    if (now - history[history.length - 1].validAt > MAX_RADAR_AGE_MS + 10 * 60 * 1000) {
      return _insufficient(history, 'The latest radar observation is stale.', lightning);
    }
    const radar = _regenerationRadarTrend(history) || _radarTrend(history);
    if (radar.type === 'mixed' || radar.type === 'unknown') return _insufficient(history, radar.reason, lightning);
    const light = _lightningTrend(lightning, now);
    if (light.type === 'unknown') return _insufficient(history, light.reason, lightning);
    if (radar.type !== light.type) return _insufficient(history, 'Radar and observed lightning trends do not agree.', lightning);

    const last = history[history.length - 1];
    let status;
    if (radar.type === 'increasing') {
      status = _wasDecliningThenRising(history) ? 'regenerating' : (last.peakDbz < 40 ? 'developing' : 'intensifying');
    } else if (radar.type === 'decreasing') {
      status = last.peakDbz < 35 || last.area40 === 0 ? 'dissipating' : 'weakening';
    } else {
      status = 'steady';
    }
    const labels = {
      developing: 'Developing',
      intensifying: 'Intensifying',
      steady: 'Steady',
      weakening: 'Weakening',
      dissipating: 'Dissipating',
      regenerating: 'Regenerating'
    };
    const evidence = [radar.reason, light.reason];
    return {
      status,
      label: labels[status],
      confidence: history.length >= 4 && spanMs >= 30 * 60 * 1000 ? 'stronger evidence' : 'moderate evidence',
      reason: null,
      scanCount: history.length,
      spanMs,
      radarSource: last.source,
      radarAgeMs: Math.max(0, now - last.validAt),
      lightningSource: lightning.source,
      evidence
    };
  }

  function createAnalyzer() {
    const tracks = new Map();

    function recordScan(scan) {
      if (!scan || !scan.meta || !Array.isArray(scan.cells)) return false;
      const m = scan.meta;
      if (!m.qualityOk || !finite(m.validAt) || !m.source || !m.configKey) return false;
      if (m.radarAgeMs > MAX_RADAR_AGE_MS) return false;
      const now = finite(m.recordedAt) ? m.recordedAt : Date.now();
      const records = scan.cells.slice(0, 80).concat(scan.band ? [{ ...scan.band, id: '__dominant_band__' }] : []);
      for (const cell of records) {
        if (!cell || !cell.id || !finite(cell.peakDbz) || !finite(cell.area30) || !finite(cell.area40)) continue;
        let history = tracks.get(String(cell.id)) || [];
        const prev = history[history.length - 1];
        if (prev && (prev.configKey !== m.configKey || m.validAt - prev.validAt > 35 * 60 * 1000 || m.validAt <= prev.validAt)) {
          history = [];
        }
        // The same radar frame can be committed by a refresh; it is not a new observation.
        if (history.length && m.validAt - history[history.length - 1].validAt < 5 * 60 * 1000) continue;
        history.push({
          validAt: m.validAt,
          recordedAt: now,
          source: m.source,
          configKey: m.configKey,
          peakDbz: cell.peakDbz,
          area30: cell.area30,
          area40: cell.area40
        });
        history = history.filter(row => now - row.recordedAt <= MAX_HISTORY_MS).slice(-MAX_SCANS);
        tracks.set(String(cell.id), history);
      }
      for (const [id, history] of tracks) {
        if (!history.length || now - history[history.length - 1].recordedAt > MAX_HISTORY_MS) tracks.delete(id);
      }
      if (tracks.size > MAX_TRACKS) {
        const oldest = [...tracks.entries()].sort((a, b) => a[1][a[1].length - 1].recordedAt - b[1][b[1].length - 1].recordedAt);
        for (const [id] of oldest.slice(0, tracks.size - MAX_TRACKS)) tracks.delete(id);
      }
      return true;
    }

    function summary(id, lightning, now) {
      return analyzeHistory(tracks.get(String(id)) || [], lightning, now);
    }

    function history(id) {
      return (tracks.get(String(id)) || []).map(row => ({ ...row }));
    }

    function reset() { tracks.clear(); }

    return { recordScan, summary, history, reset };
  }

  function _xyMi(lat, lon, originLat, originLon) {
    return {
      x: (lon - originLon) * 69.17 * Math.cos(originLat * Math.PI / 180),
      y: (lat - originLat) * 69
    };
  }

  function measureCellFootprint(storm, points, radiusMi) {
    if (!storm || !finite(storm.lat) || !finite(storm.lon) || !Array.isArray(points)) return { area30: null, area40: null };
    radiusMi = finite(radiusMi) ? radiusMi : 5;
    const bins30 = new Set(), bins40 = new Set();
    for (const p of points) {
      const lng = p && finite(p.lng) ? p.lng : (p && finite(p.lon) ? p.lon : null);
      if (!p || !finite(p.lat) || lng == null || !finite(p.dbz) || p.dbz < 30) continue;
      const xy = _xyMi(p.lat, lng, storm.lat, storm.lon);
      if (Math.hypot(xy.x, xy.y) > radiusMi) continue;
      const key = Math.floor(xy.x / 2) + ',' + Math.floor(xy.y / 2);
      bins30.add(key);
      if (p.dbz >= 40) bins40.add(key);
    }
    return { area30: bins30.size, area40: bins40.size };
  }

  function extractDominantBand(points, centerLat, centerLon, binMi) {
    if (!Array.isArray(points) || !finite(centerLat) || !finite(centerLon)) return null;
    binMi = finite(binMi) && binMi >= 1 ? binMi : 4;
    const bins = new Map();
    for (const p of points) {
      const lng = p && finite(p.lng) ? p.lng : (p && finite(p.lon) ? p.lon : null);
      if (!p || !finite(p.lat) || lng == null || !finite(p.dbz) || p.dbz < 20) continue;
      const xy = _xyMi(p.lat, lng, centerLat, centerLon);
      const ix = Math.floor(xy.x / binMi), iy = Math.floor(xy.y / binMi), key = ix + ',' + iy;
      const b = bins.get(key) || { ix, iy, dbz: 0 };
      b.dbz = Math.max(b.dbz, p.dbz);
      bins.set(key, b);
    }
    const seen = new Set(), components = [];
    for (const [key, cell] of bins) {
      if (seen.has(key)) continue;
      const component = [], stack = [cell];
      seen.add(key);
      while (stack.length) {
        const c = stack.pop();
        component.push(c);
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const nextKey = (c.ix + dx) + ',' + (c.iy + dy);
          if (bins.has(nextKey) && !seen.has(nextKey)) { seen.add(nextKey); stack.push(bins.get(nextKey)); }
        }
      }
      if (component.length >= 6) components.push(component);
    }
    if (!components.length) return null;
    components.sort((a, b) => b.length - a.length);
    const component = components[0];
    let mx = 0, my = 0, maxDbz = 0, area30 = 0, area40 = 0;
    for (const c of component) {
      const x = (c.ix + 0.5) * binMi, y = (c.iy + 0.5) * binMi;
      mx += x; my += y; maxDbz = Math.max(maxDbz, c.dbz);
      if (c.dbz >= 30) area30++;
      if (c.dbz >= 40) area40++;
    }
    mx /= component.length; my /= component.length;
    let xx = 0, yy = 0, xy = 0;
    for (const c of component) {
      const x = (c.ix + 0.5) * binMi - mx, y = (c.iy + 0.5) * binMi - my;
      xx += x * x; yy += y * y; xy += x * y;
    }
    const trace = xx + yy, disc = Math.sqrt(Math.max(0, (xx - yy) ** 2 + 4 * xy * xy));
    const l1 = Math.max(1e-6, (trace + disc) / 2), l2 = Math.max(1e-6, (trace - disc) / 2);
    const elongation = Math.sqrt(l1 / l2);
    if (elongation < 2) return null;
    return {
      id: '__dominant_band__',
      lat: centerLat + my / 69,
      lon: centerLon + mx / (69.17 * Math.max(0.2, Math.cos(centerLat * Math.PI / 180))),
      peakDbz: maxDbz,
      area30,
      area40,
      cells: component.length,
      elongation
    };
  }

  function _gridSpacingMi(grid, lat) {
    const northSouth = finite(grid.stepLat) ? Math.abs(grid.stepLat) * 69 : Infinity;
    const eastWest = finite(grid.stepLon) ? Math.abs(grid.stepLon) * 69.17 * Math.cos(lat * Math.PI / 180) : Infinity;
    return Math.max(northSouth, eastWest);
  }

  function _gridTimeIndex(grid, now) {
    if (!Array.isArray(grid.times) || !grid.times.length) return -1;
    let out = -1;
    for (let i = 0; i < grid.times.length; i++) if (grid.times[i] <= now) out = i;
    return out;
  }

  function _sectorName(dx, dy, direction) {
    const r = direction * Math.PI / 180;
    const along = dx * Math.sin(r) + dy * Math.cos(r);
    const right = dx * Math.cos(r) - dy * Math.sin(r);
    if (Math.abs(along) >= Math.abs(right)) return along >= 0 ? 'ahead' : 'behind';
    return right >= 0 ? 'right' : 'left';
  }

  function _sampleRadius(storm, grid, k, motion, radiusMi, spacingMi) {
    if (spacingMi > radiusMi) return { radiusMi, status: 'insufficient_resolution', resolutionMi: spacingMi, sectors: {} };
    const windSpeeds = grid.wind_speed_10m && grid.wind_speed_10m[k];
    const windDirs = grid.wind_direction_10m && grid.wind_direction_10m[k];
    if (!windSpeeds || !windDirs) return { radiusMi, status: 'missing_wind_fields', resolutionMi: spacingMi, sectors: {} };
    const stormV = _motionVector(motion);
    if (!stormV) return { radiusMi, status: 'motion_unavailable', resolutionMi: spacingMi, sectors: {} };
    const candidates = { ahead: null, behind: null, left: null, right: null };
    const N = grid.N;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const idx = j * N + i, speed = windSpeeds[idx], from = windDirs[idx];
      if (!finite(speed) || !finite(from)) continue;
      const lat = grid.lat + ((N - 1) / 2 - j) * grid.stepLat;
      const lon = grid.lon + (i - (N - 1) / 2) * grid.stepLon;
      const xy = _xyMi(lat, lon, storm.lat, storm.lon), distance = Math.hypot(xy.x, xy.y);
      if (distance < radiusMi - spacingMi * 0.7 || distance > radiusMi + spacingMi * 0.75) continue;
      const sector = _sectorName(xy.x, xy.y, motion.direction);
      const score = Math.abs(distance - radiusMi);
      if (candidates[sector] && candidates[sector].score <= score) continue;
      const wind = _vectorToward(speed, from);
      if (!wind) continue;
      const relEast = wind.east - stormV.east, relNorth = wind.north - stormV.north;
      const radialMph = (relEast * xy.x + relNorth * xy.y) / Math.max(0.01, distance);
      const tangentialMph = (relEast * -xy.y + relNorth * xy.x) / Math.max(0.01, distance);
      candidates[sector] = { score, distanceMi: distance, radialMph, tangentialMph };
    }
    const sectors = {};
    for (const name of ['ahead', 'behind', 'left', 'right']) {
      const c = candidates[name];
      if (c) sectors[name] = { distanceMi: +c.distanceMi.toFixed(1), radialMph: +c.radialMph.toFixed(1), tangentialMph: +c.tangentialMph.toFixed(1) };
    }
    if (Object.keys(sectors).length < 3) return { radiusMi, status: 'insufficient_sector_coverage', resolutionMi: spacingMi, sectors };
    const classification = classifyFlowSectors(Object.values(sectors));
    return { radiusMi, status: 'available', resolutionMi: spacingMi, sectors, ...classification };
  }

  function sampleStormRelativeAirflow(storm, grid, motion, now) {
    now = finite(now) ? now : Date.now();
    if (!storm || !finite(storm.lat) || !finite(storm.lon)) return { status: 'unavailable', reason: 'storm location unavailable' };
    if (!grid || !finite(grid.lat) || !finite(grid.lon) || !finite(grid.N) || !finite(grid.stepLat) || !finite(grid.stepLon)) {
      return { status: 'unavailable', reason: 'regional wind grid is not cached' };
    }
    const downloadedAt = finite(grid.downloadedAt) ? grid.downloadedAt : grid.fetchedAt;
    if (!finite(downloadedAt)) return { status: 'unavailable', reason: 'regional wind-grid download time is unavailable' };
    const downloadAgeMs = Math.max(0, now - downloadedAt);
    const ageMs = downloadAgeMs + (finite(grid.ageMs) ? Math.max(0, grid.ageMs) : 0);
    if (ageMs > 6 * 60 * 60 * 1000) return { status: 'unavailable', reason: 'regional wind grid is stale' };
    const k = _gridTimeIndex(grid, now);
    if (k < 0) return { status: 'unavailable', reason: 'no valid wind-grid time is available' };
    const spacingMi = _gridSpacingMi(grid, storm.lat);
    if (!finite(spacingMi) || spacingMi <= 0) return { status: 'unavailable', reason: 'wind-grid resolution is unavailable' };
    const coverageMi = Math.max(
      Math.abs(grid.stepLat) * ((grid.N - 1) / 2) * 69,
      Math.abs(grid.stepLon) * ((grid.N - 1) / 2) * 69.17 * Math.cos(storm.lat * Math.PI / 180)
    );
    const offset = _xyMi(storm.lat, storm.lon, grid.lat, grid.lon);
    if (Math.hypot(offset.x, offset.y) > coverageMi) return { status: 'unavailable', reason: 'storm is outside the cached wind-grid coverage' };
    const requested = FLOW_SAMPLE_RADII_MI.map(radiusMi => _sampleRadius(storm, grid, k, motion, radiusMi, spacingMi));
    const regionalRadius = Math.max(75, spacingMi);
    const regional = spacingMi > 120 ? { status: 'insufficient_resolution', radiusMi: regionalRadius, resolutionMi: spacingMi, sectors: {} }
      : _sampleRadius(storm, grid, k, motion, regionalRadius, spacingMi);
    return {
      status: 'regional_model_context',
      source: grid.provider || grid.sourceLabel || 'regional model',
      downloadedAt,
      downloadAgeMs,
      ageMs,
      validAt: grid.times[k],
      resolutionMi: +spacingMi.toFixed(1),
      level: '10 m surface wind only',
      observedStormScale: false,
      requested,
      regional
    };
  }

  return {
    createAnalyzer,
    analyzeHistory,
    lifecycleProgressMessage,
    classifyFlowSectors,
    measureCellFootprint,
    extractDominantBand,
    sampleStormRelativeAirflow,
    constants: {
      MAX_TRACKS, MAX_SCANS, MAX_HISTORY_MS,
      MAX_RADAR_AGE_MS, MAX_LIGHTNING_AGE_MS,
      FLOW_SAMPLE_RADII_MI: FLOW_SAMPLE_RADII_MI.slice()
    }
  };
});
