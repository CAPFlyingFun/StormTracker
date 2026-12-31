# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-31T03:16:05.079Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.53bb38`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":7,"maxDbz":28,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.258000000000001,"dir":310,"gustKmh":9.258000000000001,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798686982138,"lat":34.607286,"lon":-83.506403},"wind":[9.258000000000001,310],"cur":{"t":2.4,"feels":-0.24643845743261394,"rh":54,"p":1021.8,"cloud":0,"gust":9.258000000000001,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":26.36895,"modelFields":[],"at":1798686982138}},"hero":"Clear | Measured · KGVL+KAJR · 30 mi · 26 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-30 22:00 · model run time not provided","stormCount":1,"version":"StormTracker v8.78"}`
- seconds to data: 25
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 117°/24mph · LLJ 176°/16 · downwind(LINE) 98°/43 · upwind 77°/21
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] rain itself (NEXRAD mosaic): not measured (not used)
- log: [LineMotion] frames: too little rain to measure (12/0 bins)
- log: [LineMotion] frames: too little rain to measure (2/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/12 bins)
- log: [LineMotion] frames: too little rain to measure (7/2 bins)
- log: [LineMotion] frames: too little rain to measure (5/0 bins)
- log: [LineMotion] frames: too little rain to measure (6/7 bins)
- log: [LineMotion] frames: too little rain within 180 mi (55/16 bins)
- log: [LineMotion] frames: 1/6 pairs usable
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":7,"maxDbz":28,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.258000000000001,"dir":310,"gustKmh":9.258000000000001,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798686982138,"lat":34.607286,"lon":-83.506403},"wind":[9.258000000000001,310],"cur":{"t":2.4,"feels":-0.24643845743261394,"rh":54,"p":1021.8,"cloud":0,"gust":9.258000000000001,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":26.36895,"modelFields":[],"at":1798686982138}},"hero":"Clear | Measured · KGVL+KAJR · 30 mi · 26 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-30 22:00 · model run time not provided","stormCount":1,"version":"StormTracker v8.78"}
- scan dump a: 7 pts
- log: [STcmp] {"T":"36.3°","FL":"31.6 °F","RH":"54%","DP":"21.2 °F","W":"5.8 mph","D":"NW (310°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/30 ⛅ 💧0% 50° 23° NWS T"}
- log: [STal] {"AL":[],"BAR":"🔔 1 cell within 200 mi, 164 mi E of you. None approaching · Winds NW at 5.8 mph. 💨"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":30,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":15}
- sonar card text saved (2145 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KGVL+KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (173)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/813.png?t=1798686981328' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/549/813.png?t=1798686981328' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310235/7/33/50.png' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310235/7/33/51.png' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/99.png?t=1798686981402' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/102.png?t=1798686981402' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310245/7/33/50.png' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310245/7/34/51.png' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 408 ()`

**Failed requests (90)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/813.png?t=1798686981328`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/549/813.png?t=1798686981328`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310235/7/33/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310235/7/33/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/99.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/102.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310245/7/33/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310245/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/104.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/99.png?t=1798686981402`
- `408 https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss → Oops... Request Timeout.`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/101.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/103.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/99.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/101.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/102.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/104.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/100.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/102.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/104.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310255/7/33/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/99.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/100.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/102.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/104.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/100.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/102.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/104.png?t=1798686981402`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310305/7/34/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310305/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310315/7/33/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310315/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310245/7/33/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310245/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310255/7/33/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310255/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310305/7/34/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310305/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310315/7/33/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310315/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310225/7/33/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310225/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310215/7/33/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310215/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310205/7/33/50.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612310205/7/34/51.png`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/813.png?t=1798686981328&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/102.png?t=1798686981402&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/99.png?t=1798686981402&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/99.png?t=1798686981402&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/104.png?t=1798686981402&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/104.png?t=1798686981402&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/100.png?t=1798686981402&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/100.png?t=1798686981402&r=1`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/31/51.png?t=5995623`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/31/52.png?t=5995623`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52892492908 · ref claude/storm-tracker-lightning-api-ogdk1k @ b3000876b1d388c44407ac73db322fa1b50e55fe
