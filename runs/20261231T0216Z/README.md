# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-31T02:16:01.575Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.39fc2e`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":38,"maxDbz":50,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":6.476,"dir":0,"gustKmh":6.476,"src":"KAJR","distMi":7.959496767899916,"at":1798683374412,"lat":34.607286,"lon":-83.506403},"wind":[6.476,0],"cur":{"t":3.45,"feels":1.7931599648736412,"rh":37,"p":1021.8,"cloud":0,"gust":6.476,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.2228,"modelFields":[],"at":1798683374412}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-30 21:00 · model run time not provided","stormCount":16,"version":"StormTracker v8.78"}`
- seconds to data: 21
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 112°/26mph · LLJ 167°/16 · downwind(LINE) 95°/45 · upwind 75°/21
- log: [LineMotion] rain itself (NEXRAD mosaic): not measured (not used)
- log: [LineMotion] frames: too little rain to measure (0/5 bins)
- log: [LineMotion] frames: too little rain to measure (4/7 bins)
- log: [LineMotion] frames: too little rain to measure (4/0 bins)
- log: [LineMotion] frames: too little rain to measure (10/4 bins)
- log: [LineMotion] frames: too little rain to measure (1/4 bins)
- log: [LineMotion] frames: too little rain to measure (6/10 bins)
- log: [LineMotion] frames: too little rain to measure (19/63 bins)
- log: [LineMotion] frames: too little rain to measure (73/19 bins)
- log: [LineMotion] frames (NEXRAD mosaic): no clear movement (263°/1@83b, 340°/3@73b), not measured
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":38,"maxDbz":50,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":6.476,"dir":0,"gustKmh":6.476,"src":"KAJR","distMi":7.959496767899916,"at":1798683374412,"lat":34.607286,"lon":-83.506403},"wind":[6.476,0],"cur":{"t":3.45,"feels":1.7931599648736412,"rh":37,"p":1021.8,"cloud":0,"gust":6.476,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.2228,"modelFields":[],"at":1798683374412}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-30 21:00 · model run time not provided","stormCount":16,"version":"StormTracker v8.78"}
- scan dump a: 38 pts
- log: [STcmp] {"T":"38.2°","FL":"35.2 °F","RH":"37%","DP":"14.2 °F","W":"4.0 mph","D":"N (0°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/30 ⛅ 💧0% 50° 23° NWS T"}
- log: [STal] {"AL":[],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 6 cells further out: ⚪ 6 distant (48+ mi)."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":17,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":10}
- sonar card text saved (2498 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (132)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/813.png?t=1798683372976' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/99.png?t=1798683373005' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/100.png?t=1798683373005' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/101.png?t=1798683373005' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/103.png?t=1798683373005' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310135/7/34/51.png' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/99.png?t=1798683373005' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/100.png?t=1798683373005' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/104.png?t=1798683373005' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/100.png?t=1798683373005' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/103.png?t=1798683373005' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/99.png?t=1798683373005' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`

**Failed requests (68)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/813.png?t=1798683372976`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/99.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/100.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/101.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/103.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310135/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/99.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/100.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/104.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/100.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/103.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/99.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310145/7/33/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310145/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/103.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/101.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310155/7/34/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/103.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/104.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/101.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/103.png?t=1798683373005`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310205/7/33/51.png`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310215/7/34/51.png`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310145/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310155/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310205/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310215/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310125/7/33/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310115/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310105/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/103.png?t=1798683373005&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/100.png?t=1798683373005&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/104.png?t=1798683373005&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/101.png?t=1798683373005&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/103.png?t=1798683373005&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/101.png?t=1798683373005&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/31/51.png?t=5995611`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/31/52.png?t=5995611`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310215/5/8/13.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310215/5/9/13.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/33/52.png?t=5995611`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/34/47.png?t=5995611`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310205/5/9/12.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/34/47.png?t=5995611&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/34/51.png?t=5995611`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/34/53.png?t=5995611`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/34/51.png?t=5995611&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310155/5/9/12.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/35/49.png?t=5995611`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/35/51.png?t=5995611`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310145/5/9/13.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310145/5/9/12.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/36/48.png?t=5995611`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52884896243 · ref claude/storm-tracker-lightning-api-ogdk1k @ b3000876b1d388c44407ac73db322fa1b50e55fe
