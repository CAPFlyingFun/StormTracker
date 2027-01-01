// =====================================================
// StormTracker — STORM MOTION FROM RADAR FRAME CORRELATION  (v7.35)
//
// A third steering source, independent of Open-Meteo AND of cell identity.
//
// WHY: the cell tracker (updateCellTracks) matches storm CENTROIDS between
// scans by nearest predicted position within 15 mi. Scans are 10-30 min apart
// and a 13 mph cell moves ~3 mi between them, so the true displacement is far
// SMALLER than the match radius. In banded precipitation many similar cells sit
// inside that radius, so a cell mis-pairs with its neighbour ALONG THE BAND —
// consistently, scan after scan — which the tracker reads as agreement and
// rewards with high confidence. The result is a stable, confident vector
// pointing along the band instead of along the motion. That is what put a wrong
// steering bearing on the dial with a hurricane SW of Kaua'i.
//
// HOW: never track identities. Cross-correlate the radar IMAGE. For each block
// of frame N, search frame N+1 for the offset that best matches it, and build a
// motion FIELD. The owner's own sketch is the argument for this: tracing the
// green edge, the yellow mid and the red core of the same storm by hand gave
// three different directions, so no single match is trustworthy — but the
// MEDIAN of many is. Rotation and differential motion fall out for free.
// =====================================================

var _FM_ZOOM_DEFAULT = 7;         // 2x2 tiles ≈ 580 km wide at mid-latitudes
var _FM_TILES = 2;                // 2x2 tile mosaic → 512 x 512 px
var _FM_MAX_FRAMES = 4;           // the owner's ask: last 3-4 frames, most current
var _FM_BLOCK = 32;               // px — big enough to hold a recognisable feature
var _FM_SEARCH = 16;              // px — ±16 px/frame ≈ 68 mph at z7
var _FM_STEP = 2;                 // SAD subsampling (every 2nd px in x and y)
var _FM_MIN_DBZ = 20;             // a block needs real echo to be matchable
var _FM_MIN_FILL = 0.10;          // ...over at least this fraction of the block
var _FM_MIN_CONTRAST = 8;         // dBZ range — a flat blob has no feature to lock onto
var _FM_MIN_SHARP = 0.06;         // best match must beat the runner-up peak by this
var _FM_TILE_TIMEOUT = 9000;
var _FM_MIN_BLOCKS = 5;           // fewer than this and the field is not speaking
var _FM_STALE_MS = 25 * 60000;

// metres per pixel of a Web-Mercator tile pyramid at latitude φ
function _fmMetresPerPx(lat, z) {
  return 156543.03392 * Math.cos(lat * Math.PI / 180) / Math.pow(2, z);
}
// v8.28: a path of 'iem:YYYYMMDDHHMM' is a past frame of the IEM NEXRAD
// composite (N0Q) instead of a RainViewer frame. RainViewer's past frames over
// the Gulf coast (Dec 20) drew the same light rain at <15 dBZ in most frames
// and 20-35 dBZ in one, while the NWS mosaic stayed steady.
function _fmIsIem(path) { return typeof path === 'string' && path.indexOf('iem:') === 0; }
// v8.29: past frames of the IEM NEXRAD composite as {time (epoch s), path:
// 'iem:YYYYMMDDHHMM', type:'past'}, oldest first, every stepMin minutes back
// from the newest scan (IEM makes one every 5 min). One 60-s cache per span/step
// so line motion, cell motion, the regional trend and the map loop share it.
var _fmIemListCache = {};
// v8.81: iem.weather.im is Iowa State's new home for radar; mesonet.agron.iastate.edu now only redirects there.
async function _fmNexradFrames(spanMin, stepMin) {
  var key = spanMin + '|' + stepMin, c = _fmIemListCache[key];
  if (c && Date.now() - c.at < 60000) return c.frames;
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var iso = function (d) { return d.toISOString().slice(0, 19) + 'Z'; };
  var end = new Date(), start = new Date(end.getTime() - spanMin * 60000);
  var r = await fetch('https://iem.weather.im/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=' + iso(start) + '&end=' + iso(end), { signal: netTimeout(9000) });
  if (!r.ok) return null;
  var j = await r.json();
  var all = (j && j.scans || []).map(function (sc) {
    var d = new Date(sc.ts); if (isNaN(d)) return null;
    return { time: Math.floor(d.getTime() / 1000), type: 'past', path: 'iem:' + d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) };
  }).filter(Boolean).sort(function (a, b) { return a.time - b.time; });
  if (all.length < 2) return null;
  var newest = all[all.length - 1].time;
  var frames = all.filter(function (f) { return Math.round((newest - f.time) / 60) % (stepMin || 5) === 0; });
  _fmIemListCache[key] = { at: Date.now(), frames: frames };
  return frames;
}
// US locations read NEXRAD frames; elsewhere, or if IEM's list fails, RainViewer.
async function _fmObservedFrames(lat, lon, spanMin, rvForce) {
  if (typeof isUSLocation === 'function' && isUSLocation(lat, lon)) {
    try { var nx = await _fmNexradFrames(spanMin, 10); if (nx && nx.length >= 2) return { frames: nx, src: 'NEXRAD mosaic' }; }
    catch (e) { console.log('[FrameMotion] NEXRAD list failed (' + (e && e.message) + '), using RainViewer'); }
  }
  var rv = (typeof _fetchRvScanFrames === 'function') ? await _fetchRvScanFrames(!!rvForce) : null;
  return { frames: rv && rv.frames ? rv.frames : null, src: 'RainViewer' };
}
function _fmTileUrl(path, z, x, y) {
  if (_fmIsIem(path)) return 'https://iem.weather.im/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-' + path.slice(4) + '/' + z + '/' + x + '/' + y + '.png';
  return 'https://tilecache.rainviewer.com' + path + '/256/' + z + '/' + x + '/' + y + '/2/1_1.png';
}
// Stitch an n x n tile mosaic into one dBZ raster. Returns null if nothing
// decoded; a partial mosaic is fine (missing tiles read as empty and their
// blocks simply fail the fill test).
// Share immutable observed-frame mosaics between line motion, cell motion and
// history analysis. Incomplete mosaics are never cached as complete data.
var _fmGridCache = new Map();
async function _fmFetchGrid(path,z,tx0,ty0,n){
  const key=[path,z,tx0,ty0,n].join('|');
  const cached=_fmGridCache.get(key);
  if(cached)return cached;
  const job=_fmFetchGridUncached(path,z,tx0,ty0,n);
  _fmGridCache.set(key,job);
  while(_fmGridCache.size>16)_fmGridCache.delete(_fmGridCache.keys().next().value);   // v7.98: line motion reads ~7 frames
  try{
    const grid=await job;
    if(!grid||grid.tiles!==n*n)_fmGridCache.delete(key);
    return grid;
  }catch(e){_fmGridCache.delete(key);throw e}
}
async function _fmFetchGridUncached(path, z, tx0, ty0, n) {
  var jobs = [];
  for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
    (function (i, j) {
      jobs.push(fetch(_fmTileUrl(path, z, tx0 + i, ty0 + j), { signal: netTimeout(_FM_TILE_TIMEOUT) })
        .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
        .then(function (b) { return b ? decodeRvRgba(b) : null; })
        .then(function (t) { return { i: i, j: j, t: t }; })
        .catch(function () { return { i: i, j: j, t: null }; }));
    })(i, j);
  }
  var res = await Promise.all(jobs);
  var W = 256 * n, H = 256 * n, g = new Uint8Array(W * H), filled = 0, toDbz = _fmIsIem(path) ? nexradToDbz : rvToDbz;
  for (var k = 0; k < res.length; k++) {
    var r = res[k]; if (!r.t) continue; filled++;
    var w = r.t.w, h = r.t.h, d = r.t.data;
    for (var y = 0; y < h && y < 256; y++) {
      var gy = r.j * 256 + y;
      for (var x = 0; x < w && x < 256; x++) {
        var p = (y * w + x) * 4;
        if (d[p + 3] < 20) continue;
        var dbz = toDbz(d[p], d[p + 1], d[p + 2], d[p + 3]);
        if (dbz > 0) g[gy * W + r.i * 256 + x] = Math.min(255, Math.round(dbz));
      }
    }
  }
  return filled ? { g: g, W: W, H: H, tiles: filled } : null;
}
// Block-match A→B. Returns [{bx,by,dx,dy,q}] — dx,dy in pixels, q = peak
// sharpness (how much better the winning offset is than the best RIVAL peak).
function _fmBlockMatch(A, B, W, H) {
  var BS = _FM_BLOCK, SR = _FM_SEARCH, ST = _FM_STEP, out = [];
  var perAxis = Math.ceil(BS / ST), samples = perAxis * perAxis;
  for (var by = SR; by + BS + SR <= H; by += BS) {
    for (var bx = SR; bx + BS + SR <= W; bx += BS) {
      var cnt = 0, mx = 0, mn = 255;
      for (var y = 0; y < BS; y += ST) for (var x = 0; x < BS; x += ST) {
        var v = A[(by + y) * W + bx + x];
        if (v >= _FM_MIN_DBZ) { cnt++; if (v > mx) mx = v; if (v < mn) mn = v; }
      }
      if (cnt < samples * _FM_MIN_FILL) continue;      // not enough echo to match
      if (mx - mn < _FM_MIN_CONTRAST) continue;        // featureless: any offset "matches"
      var scores = [], best = Infinity, bdx = 0, bdy = 0;
      for (var oy = -SR; oy <= SR; oy += 2) for (var ox = -SR; ox <= SR; ox += 2) {
        var sad = 0;
        for (var yy = 0; yy < BS; yy += ST) {
          var ra = (by + yy) * W + bx, rb = (by + yy + oy) * W + bx + ox;
          for (var xx = 0; xx < BS; xx += ST) sad += Math.abs(A[ra + xx] - B[rb + xx]);
        }
        scores.push({ ox: ox, oy: oy, s: sad });
        if (sad < best) { best = sad; bdx = ox; bdy = oy; }
      }
      // refine ±1 px around the coarse winner
      for (var ry = bdy - 1; ry <= bdy + 1; ry++) for (var rx = bdx - 1; rx <= bdx + 1; rx++) {
        if (rx === bdx && ry === bdy) continue;
        if (by + ry < 0 || bx + rx < 0 || by + ry + BS > H || bx + rx + BS > W) continue;
        var s2 = 0;
        for (var y2 = 0; y2 < BS; y2 += ST) {
          var ra2 = (by + y2) * W + bx, rb2 = (by + y2 + ry) * W + bx + rx;
          for (var x2 = 0; x2 < BS; x2 += ST) s2 += Math.abs(A[ra2 + x2] - B[rb2 + x2]);
        }
        if (s2 < best) { best = s2; bdx = rx; bdy = ry; }
      }
      // The runner-up must be a DISTINCT peak (≥3 px away), otherwise every
      // match looks sharp simply because its own neighbours score similarly.
      var rival = Infinity;
      for (var si = 0; si < scores.length; si++) {
        var sc = scores[si];
        if (Math.abs(sc.ox - bdx) <= 3 && Math.abs(sc.oy - bdy) <= 3) continue;
        if (sc.s < rival) rival = sc.s;
      }
      var q = (isFinite(rival) && rival > 0) ? (rival - best) / rival : 0;
      if (!(q >= _FM_MIN_SHARP)) continue;
      out.push({ bx: bx, by: by, dx: bdx, dy: bdy, q: q });
    }
  }
  return out;
}
function _fmMedian(a) {
  if (!a.length) return 0;
  var s = a.slice().sort(function (p, q) { return p - q; }), n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
}
// The owner's point, in code: hand-tracing the green edge, the yellow mid and
// the red core of one storm gave three different directions. So take the
// component-wise MEDIAN of every block vector — outliers (mis-matches, rotating
// band edges, growth/decay) cannot drag it the way a mean would.
function _fmAggregate(vectors) {
  if (vectors.length < _FM_MIN_BLOCKS) return null;
  var mvx = _fmMedian(vectors.map(function (v) { return v.vx; }));
  var mvy = _fmMedian(vectors.map(function (v) { return v.vy; }));
  var mag = Math.sqrt(mvx * mvx + mvy * mvy);
  if (mag < 1) return null;                                   // stationary field
  var dir = (Math.atan2(mvx, mvy) * 180 / Math.PI + 360) % 360;  // TOWARD, like every other steering vector
  var agree = 0, qSum = 0;
  for (var i = 0; i < vectors.length; i++) {
    var v = vectors[i], m = Math.sqrt(v.vx * v.vx + v.vy * v.vy);
    if (m > 0.5) {
      var cos = (v.vx * mvx + v.vy * mvy) / (m * mag);
      if (cos > 0.707) agree++;                               // within 45° of the median
    }
    qSum += v.q;
  }
  var agreement = agree / vectors.length;
  var countF = Math.min(1, vectors.length / 12);
  var meanQ = qSum / vectors.length;
  var conf = Math.max(0, Math.min(0.9, countF * agreement * (0.5 + 0.5 * Math.min(1, meanQ * 4))));
  return {
    direction: Math.round(dir),
    speed: Math.round(mag * 0.621371),          // km/h → mph
    confidence: Math.round(conf * 100) / 100,
    agreement: Math.round(agreement * 100) / 100,
    blocks: vectors.length
  };
}
// Inverse slippy: mosaic pixel → lat/lon, so every block vector knows WHERE it
// was measured. That is what makes this a motion FIELD instead of one number.
function _fmPxToLatLon(px, py, z) {
  var world = 256 * Math.pow(2, z);
  var lon = px / world * 360 - 180;
  var yN = 1 - 2 * py / world;
  var lat = Math.atan(Math.sinh(Math.PI * yN)) * 180 / Math.PI;
  return [lat, lon];
}
// Turn one frame pair's pixel offsets into km/h vectors.
function _fmVectorsFor(matches, lat, z, dtH) {
  var kmPerPx = _fmMetresPerPx(lat, z) / 1000, out = [];
  if (!(dtH > 0)) return out;
  for (var i = 0; i < matches.length; i++) {
    var m = matches[i];
    out.push({
      vx: (m.dx * kmPerPx) / dtH,        // +x = east
      vy: (-m.dy * kmPerPx) / dtH,       // +y = north (screen y grows southward)
      q: m.q, bx: m.bx, by: m.by
    });
  }
  return out;
}
// ---------------------------------------------------------------------------
// Main entry. Fetches the newest _FM_MAX_FRAMES RainViewer frames over the
// user's area, correlates each consecutive pair, pools EVERY block vector from
// EVERY pair, and takes the robust median. More frames = more vectors = a
// steadier answer, which is exactly the owner's "the more frames the more
// accurate". Returns the estimate, or null.
// ---------------------------------------------------------------------------
async function estimateMotionFromFrames(lat, lon, opts) {
  opts = opts || {};
  var z = opts.zoom || _FM_ZOOM_DEFAULT;
  var frames = opts.frames;
  var frameSrc = 'given';
  if (!frames) {
    var of = await _fmObservedFrames(lat, lon, 60, true);
    frames = of.frames; frameSrc = of.src;
  }
  if (!frames || frames.length < 2) { console.log('[FrameMotion] no radar frames available'); return null; }
  // PAST frames only — a nowcast frame is a model's guess, and correlating
  // against a guess would measure the model, not the sky.
  var past = frames.filter(function (f) { return f && f.path && !/nowcast/.test(f.path); });
  // Never substitute forecast frames for observed history.
  var use = past.slice(-_FM_MAX_FRAMES);
  if (use.length < 2) { console.log('[FrameMotion] need at least 2 past frames'); return null; }
  // 2x2 mosaic centred on the user
  var n = Math.pow(2, z);
  var fx = (lon + 180) / 360 * n;
  var fy = (1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * n;
  var tx0 = Math.max(0, Math.min(n - _FM_TILES, Math.round(fx - _FM_TILES / 2)));
  var ty0 = Math.max(0, Math.min(n - _FM_TILES, Math.round(fy - _FM_TILES / 2)));
  var t0 = Date.now();
  var grids = [];
  for (var i = 0; i < use.length; i++) {
    var g = await _fmFetchGrid(use[i].path, z, tx0, ty0, _FM_TILES);
    grids.push(g);
    if (opts.onProgress) try { opts.onProgress(i + 1, use.length); } catch (e) {}
  }
  var all = [], pairs = 0, byBlock = {};
  for (var p = 0; p + 1 < grids.length; p++) {
    var A = grids[p], B = grids[p + 1];
    if (!A || !B) continue;
    var dtH = (use[p + 1].time - use[p].time) / 3600;         // frame times are epoch SECONDS
    if (!(dtH > 0) || dtH > 1) continue;                       // a gap that big is not one step
    var matches = _fmBlockMatch(A.g, B.g, A.W, A.H);
    var vecs = _fmVectorsFor(matches, lat, z, dtH);
    for (var v = 0; v < vecs.length; v++) {
      all.push(vecs[v]);
      var key = vecs[v].bx + ',' + vecs[v].by;
      (byBlock[key] = byBlock[key] || []).push(vecs[v]);
    }
    pairs++;
  }
  var est = _fmAggregate(all);
  var ms = Date.now() - t0;
  if (!est) { console.log('[FrameMotion] no usable motion from ' + pairs + ' pair(s), ' + all.length + ' block vectors (' + ms + ' ms)'); return null; }
  // Per-block median across the frame pairs, tagged with the block's real
  // position. A cell 60 mi east can then use the motion measured THERE rather
  // than the field average — which is the whole point of a field, and the only
  // way a rotating system is ever described correctly.
  var field = [];
  for (var key in byBlock) {
    var vs = byBlock[key];
    var ll = _fmPxToLatLon(tx0 * 256 + vs[0].bx + _FM_BLOCK / 2, ty0 * 256 + vs[0].by + _FM_BLOCK / 2, z);
    field.push({ lat: ll[0], lon: ll[1],
      vx: _fmMedian(vs.map(function (v) { return v.vx; })),
      vy: _fmMedian(vs.map(function (v) { return v.vy; })), n: vs.length });
  }
  est.field = field;
  est.pairs = pairs; est.frames = use.length; est.ms = ms; est.zoom = z; est.ts = Date.now();
  est.lat = lat; est.lon = lon; est.frameSrc = frameSrc;
  console.log('[FrameMotion] (' + frameSrc + ') ' + est.direction + '° @ ' + est.speed + ' mph from ' + est.blocks +
              ' block vectors across ' + pairs + ' frame pair(s) — agreement ' + est.agreement +
              ', confidence ' + est.confidence + ', ' + est.field.length + ' field points (' + ms + ' ms)');
  return est;
}
// ---------------------------------------------------------------------------
// Orchestration: kicks off on the FIRST winds-aloft failure (the owner's ask),
// runs in the background, and refreshes the storm surfaces when it lands.
// ---------------------------------------------------------------------------
function frameMotionMv() {
  var m = (typeof S !== 'undefined') ? S._frameMotion : null;
  if (!m || !m.direction == null) return null;
  if (Date.now() - m.ts > _FM_STALE_MS) return null;
  if (typeof S !== 'undefined' && S.lat != null && m.lat != null && typeof haversine === 'function'
      && haversine(S.lat, S.lon, m.lat, m.lon) > 100) return null;    // estimated somewhere else
  if (!(m.speed >= 2) || !(m.confidence >= 0.2)) return null;
  return { direction: m.direction, speed: m.speed, confidence: m.confidence };
}
// Motion measured NEAR a given point. Takes the median of the nearest few
// field vectors so one bad block cannot steer a cell, and falls back to the
// field-wide answer when nothing was measured close enough.
var _FM_LOCAL_MI = 60, _FM_LOCAL_K = 5;
function frameMotionAt(lat, lon) {
  var g = frameMotionMv();
  if (!g) return null;
  var m = S._frameMotion;
  if (!m || !m.field || !m.field.length || lat == null || lon == null || typeof haversine !== 'function') return g;
  var near = [];
  for (var i = 0; i < m.field.length; i++) {
    var f = m.field[i], d = haversine(lat, lon, f.lat, f.lon);
    if (d <= _FM_LOCAL_MI) near.push({ d: d, vx: f.vx, vy: f.vy });
  }
  if (near.length < 2) return g;
  near.sort(function (a, b) { return a.d - b.d; });
  var k = near.slice(0, _FM_LOCAL_K);
  var vx = _fmMedian(k.map(function (v) { return v.vx; }));
  var vy = _fmMedian(k.map(function (v) { return v.vy; }));
  var mag = Math.sqrt(vx * vx + vy * vy);
  if (mag < 1) return g;
  return {
    direction: Math.round((Math.atan2(vx, vy) * 180 / Math.PI + 360) % 360),
    speed: Math.round(mag * 0.621371),
    confidence: g.confidence, local: true, from: k.length
  };
}
var _FM_MIN_GAP_MS = 5 * 60000;
function maybeStartFrameMotion(why) {
  if (typeof S === 'undefined' || S.lat == null) return false;
  if (S._fmRunning) return false;
  if (S._fmLastAt && Date.now() - S._fmLastAt < _FM_MIN_GAP_MS) return false;
  S._fmRunning = true; S._fmLastAt = Date.now();
  console.log('[FrameMotion] starting radar frame correlation (' + (why || 'winds aloft unavailable') + ')');
  var lat = S.lat, lon = S.lon, reqId = S._locReqId;
  estimateMotionFromFrames(lat, lon).then(function (est) {
    S._fmRunning = false;
    if (reqId !== S._locReqId) return;
    if (!est) return;
    S._frameMotion = est;
    if (typeof toast === 'function' && !S._fmToldAt) {
      S._fmToldAt = Date.now();
      var dir = (typeof degToDir === 'function') ? degToDir(est.direction) : est.direction + '°';
      toast('📡 Storm motion measured from radar frames — tracking ' + dir + ' at ' + est.speed + ' mph');
    }
    // repaint everything that consumes steering
    if (typeof _queueWindStormRefresh === 'function') _queueWindStormRefresh();
    else {
      if (typeof renderStorms === 'function') try { renderStorms(); } catch (e) {}
      if (typeof drawMiniSonar === 'function') try { drawMiniSonar(); } catch (e) {}
      if (typeof refreshRainClock === 'function') try { refreshRainClock(true); } catch (e) {}
    }
  }).catch(function (e) {
    S._fmRunning = false;
    console.log('[FrameMotion] failed: ' + (e && e.message));
  });
  return true;
}
if (typeof window !== 'undefined') {
  window.estimateMotionFromFrames = estimateMotionFromFrames;
  window.maybeStartFrameMotion = maybeStartFrameMotion;
  window.frameMotionMv = frameMotionMv;
  window.frameMotionAt = frameMotionAt;
}

// Independent, fixed-region radar trend. This is NOT a matched-cell lifecycle
// classification: echoes entering/leaving the region can change these metrics.
function _fmObservedHistory(frames,now){
  const unique=new Map();
  for(const f of frames||[]){
    if(!f||!f.path||!Number.isFinite(f.time)||f.type==='nowcast'||/nowcast/i.test(f.path))continue;
    if(f.time*1000>now||now-f.time*1000>80*60000)continue;
    unique.set(f.time,f);
  }
  const sorted=[...unique.values()].sort((a,b)=>a.time-b.time);
  if(!sorted.length)return [];
  const last=sorted[sorted.length-1].time;
  return sorted.filter(f=>last-f.time<=3600).slice(-7);
}
function _fmRegionalMetrics(grid){
  if(!grid||grid.tiles!==_FM_TILES*_FM_TILES)return null;
  let peak=0,area30=0,area40=0;
  for(const v of grid.g){if(v>peak)peak=v;if(v>=30)area30++;if(v>=40)area40++}
  return {peak,area30,area40};
}
function _fmRegionalTrend(rows,now,src){
  if(rows.length<3)return null;
  const a=rows[0],b=rows[rows.length-1];
  if(now-b.time*1000>25*60000||b.time-a.time<900)return null;
  for(let i=1;i<rows.length;i++)if(rows[i].time-rows[i-1].time>1800)return null;
  const change=b.area30-a.area30;
  const fraction=change/Math.max(1,a.area30);
  const delta=b.peak-a.peak;
  const label=delta>=6&&fraction>=0.25?'Increasing radar intensity and coverage':
    delta<=-6&&fraction<=-0.25?'Decreasing radar intensity and coverage':
    Math.abs(delta)<=3&&Math.abs(fraction)<=0.2?'Little change in radar intensity and coverage':'Mixed radar changes';
  return {label,rows,source:src||'RainViewer',validAt:b.time*1000,spanMin:Math.round((b.time-a.time)/60)};
}
// All history frames use identical geometry, even when the steering changes.
// Choose the highest supported detail that covers the configured radius
// with the existing four-tile request budget. At large radii use lower zoom.
function _fmHistoryGeometry(lat,lon,radius){
  for(let z=_FM_ZOOM_DEFAULT;z>=1;z--){
    const n=2**z,T=_FM_TILES;
    const fx=(lon+180)/360*n,fy=(1-Math.log(Math.tan(lat*Math.PI/180)+1/Math.cos(lat*Math.PI/180))/Math.PI)/2*n;
    const tx0=Math.max(0,Math.min(n-T,Math.round(fx-T/2))),ty0=Math.max(0,Math.min(n-T,Math.round(fy-T/2)));
    const covered=_fmCoveredRadius(T*256,T*256,z,tx0,ty0,lat,lon);
    if(covered>=radius||z===1)return {z,tx0,ty0,T,covered};
  }
}
function _fmCoveredRadius(W,H,z,tx0,ty0,lat,lon){
  const world=256*2**z,rad=Math.PI/180;
  const x=(lon+180)/360*world-tx0*256;
  const y=(1-Math.log(Math.tan(lat*rad)+1/Math.cos(lat*rad))/Math.PI)/2*world-ty0*256;
  const north=_fmPxToLatLon(tx0*256,ty0*256,z)[0];
  const south=_fmPxToLatLon(tx0*256,ty0*256+H,z)[0];
  const scale=Math.min(_fmMetresPerPx(north,z),_fmMetresPerPx(south,z))/1609.344;
  return Math.max(0,Math.floor(Math.min(x,y,W-x,H-y)*scale));
}
function _fmWatchMasks(W,H,z,tx0,ty0,lat,lon,dir,radius){
  const world=256*Math.pow(2,z),rad=Math.PI/180;
  const mask=new Uint8Array(W*H);
  const usedRadius=Math.min(radius,_fmCoveredRadius(W,H,z,tx0,ty0,lat,lon));
  if(!(usedRadius>=10))return null;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const ll=_fmPxToLatLon(tx0*256+x+0.5,ty0*256+y+0.5,z);
    const a=lat*rad,b=ll[0]*rad,d=((ll[1]-lon+540)%360-180)*rad;
    const q=Math.sin((b-a)/2)**2+Math.cos(a)*Math.cos(b)*Math.sin(d/2)**2;
    const distance=3958.76*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,q))));
    if(distance>usedRadius)continue;
    const bearing=(Math.atan2(Math.sin(d)*Math.cos(b),Math.cos(a)*Math.sin(b)-Math.sin(a)*Math.cos(b)*Math.cos(d))/rad+360)%360;
    const offset=Math.abs((bearing-dir+540)%360-180);
    mask[y*W+x]=offset<=15?1:offset<=70?2:0;
  }
  return {mask,radius:usedRadius};
}
function _fmWatchMetrics(grid,mask){
  if(!grid||grid.tiles!==_FM_TILES*_FM_TILES||grid.g.length!==mask.length)return null;
  const primary={peak:0,area30:0,area40:0},extended={peak:0,area30:0,area40:0};
  for(let i=0;i<mask.length;i++){
    if(!mask[i])continue;
    const v=grid.g[i];
    const m=mask[i]===1?primary:extended;
    m.peak=Math.max(m.peak,v);if(v>=30)m.area30++;if(v>=40)m.area40++;
  }
  return {primary,extended};
}
// Cached local mosaics permit a changed bearing to be recomputed without
// downloading frames again. Do the expensive work outside the render path.
function _fmRefreshWatchHistory(state){
  if(!state||!state.mosaics||state.mosaics.length<3)return;
  if(typeof watchDirHint!=='function'||typeof getSteeringMv!=='function')return;
  const wd=watchDirHint(getSteeringMv());
  if(!wd||!Number.isFinite(wd.fromDeg)){state.watch=null;return}
  const dir=Math.round(wd.fromDeg)%360;
  const radius=state.requestedRadius;
  const signature=dir+'|'+radius+'|'+state.mosaics.map(f=>f.time).join(',');
  if(state.watchSignature===signature)return;
  state.watchSignature=signature;
  const first=state.mosaics[0].grid;
  const geometry=_fmWatchMasks(first.W,first.H,state.z,state.tx0,state.ty0,state.lat,state.lon,dir,radius);
  if(!geometry){state.watch=null;return}
  const primary=[],extended=[];
  for(const f of state.mosaics){
    const m=_fmWatchMetrics(f.grid,geometry.mask);
    if(m){primary.push({time:f.time,...m.primary});extended.push({time:f.time,...m.extended})}
  }
  state.watch={dir,radius:geometry.radius,primary:_fmRegionalTrend(primary,Date.now(),state.src),extended:_fmRegionalTrend(extended,Date.now(),state.src)};
}
function maybeRefreshWatchHistory(){
  if(typeof S==='undefined')return;
  const h=S._regionalRadarHistory;
  if(!h||h.key!==[S._locReqId,S.lat,S.lon].join('|')||h.watchQueued)return;
  if(h.requestedRadius!==(Number.isFinite(S.scanRadius)?S.scanRadius:80)){
    setTimeout(()=>maybeRegionalRadarHistory(),0);return;
  }
  h.watchQueued=true;
  setTimeout(()=>{
    h.watchQueued=false;
    if(S._regionalRadarHistory!==h||h.key!==[S._locReqId,S.lat,S.lon].join('|'))return;
    try{const before=h.watchSignature;_fmRefreshWatchHistory(h);
      if(before!==h.watchSignature&&typeof refreshRainClock==='function')refreshRainClock(true);
    }catch(e){console.warn('[Watch history]',e.message)}
  },0);
}
async function maybeRegionalRadarHistory(){
  if(typeof S==='undefined'||!Number.isFinite(S.lat)||!Number.isFinite(S.lon))return;
  const lat=S.lat,lon=S.lon,req=S._locReqId;
  const key=[req,lat,lon].join('|');
  const old=S._regionalRadarHistory;
  const requestedRadius=Number.isFinite(S.scanRadius)?S.scanRadius:80;
  if(old&&old.key===key&&old.requestedRadius===requestedRadius&&(old.loading||Date.now()-old.startedAt<5*60000))return;
  const state={key,requestedRadius,startedAt:Date.now(),loading:true,result:old&&old.key===key&&old.requestedRadius===requestedRadius?old.result:null};
  S._regionalRadarHistory=state;
  const current=()=>S._regionalRadarHistory===state&&S._locReqId===req&&S.lat===lat&&S.lon===lon;
  try{
    const of=await _fmObservedFrames(lat,lon,80,false);
    const frames=_fmObservedHistory(of.frames,Date.now());
    const {z,tx0,ty0,T}=_fmHistoryGeometry(lat,lon,requestedRadius);
    const rows=[];
    Object.assign(state,{mosaics:[],lat,lon,z,tx0,ty0,src:of.src});
    for(const frame of frames.slice().reverse()){
      if(!current())return;
      const g=await _fmFetchGrid(frame.path,z,tx0,ty0,T);
      if(!current())return;
      const m=_fmRegionalMetrics(g);
      if(m){rows.unshift({time:frame.time,...m});state.mosaics.unshift({time:frame.time,grid:g});}
      const trend=_fmRegionalTrend(rows,Date.now(),state.src);
      if(trend){state.result=trend;maybeRefreshWatchHistory();if(typeof refreshRainClock==='function')try{refreshRainClock(true)}catch(e){}}
      // Yield between mosaics; never hold the live scan pipeline.
      await new Promise(resolve=>setTimeout(resolve,0));
    }
    state.result=_fmRegionalTrend(rows,Date.now(),state.src);
    maybeRefreshWatchHistory();
  }catch(e){console.warn('[Regional radar history]',e.message)}
  finally{
    if(current()){state.loading=false;if(typeof refreshRainClock==='function')try{refreshRainClock(true)}catch(e){}}
  }
}
