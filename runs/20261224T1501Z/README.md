# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T14:59:48.587Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.c1ed72`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":21260,"maxDbz":52,"radarSource":"nexrad","wxSource":"NWS·KGVL [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":28,"directMax":28,"sfcObs":null,"wind":[22.6,293],"cur":{"t":7,"feels":3.3319960826764987,"rh":70,"p":1008.9,"cloud":100,"gust":48.168,"obs":{"src":"KGVL","distMi":29.623727318742777,"ageMin":45.27238333333333,"modelFields":["windKmh","presMb"],"at":1798124416346}},"hero":"Overcast | Measured · KGVL · 30 mi · 45 min ago · model: wind, pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-24 10:00 · model run time not provided","stormCount":5863,"version":"StormTracker v8.56"}`
- seconds to data: 43
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/92mph · LLJ 68°/38 · downwind(LINE) 40°/149 · upwind 32°/59
- log: [Pirate] next hour: Drizzle starting in 11 min, ending 19 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0002 0.0004 0.0006 0.0009 0.0012 0.0015 0.0019 0.0024 0.0029 0.0032 0.0029 0.0024 0.0019 0.0015 0.0012 0.0009 0.0006 0.0004 0.0002 0.0000 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] rain itself (RainViewer): 33°/76mph from 197 blocks, confidence 0.87
- log: [LineMotion] frames (RainViewer): 33°/89mph median of 6 x 20-min pairs (33°/87@2923b, 33°/81@3007b, 34°/92@3079b, 34°/94@2943b, 34°/84@2968b, 33°/90@2879b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 3 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":21260,"maxDbz":52,"radarSource":"nexrad","wxSource":"NWS·KGVL [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":28,"directMax":28,"sfcObs":null,"wind":[22.6,293],"cur":{"t":7,"feels":3.3319960826764987,"rh":70,"p":1008.9,"cloud":100,"gust":48.168,"obs":{"src":"KGVL","distMi":29.623727318742777,"ageMin":45.27238333333333,"modelFields":["windKmh","presMb"],"at":1798124416346}},"hero":"Overcast | Measured · KGVL · 30 mi · 45 min ago · model: wind, pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-24 10:00 · model run time not provided","stormCount":5863,"version":"StormTracker v8.56"}
- scan dump a: 21260 pts
- log: [STcmp] {"T":"44.6°","FL":"38.0 °F","RH":"70%","DP":"35.6 °F","W":"14.0 mph","D":"WNW (293°)","G":"29.9 mph","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ 💧8% 62° 31° NWS "}
- log: [STal] {"AL":[],"BAR":"🌧️ Light rain heading your way from the SW (222°) at 67 mph. Strongest 28 dBZ. First cell center ETA ⏱️42m:24s (~9:43 AM). Might want to grab an umbr"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":36,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4523 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL [GFS+HRRR]","obs":true,"sfc":null}
- storms tab: {"pill":"🌧️ inbound","inboundMax":28,"inboundN":6,"directN":6,"directMax":28,"windows":"41-48m/26dBZ/2c 51-64m/28dBZ/4c"}

**Console errors (11)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: net::ERR_TIMED_OUT`
- `Failed to load resource: net::ERR_TIMED_OUT`
- `Failed to load resource: net::ERR_TIMED_OUT`

**Failed requests (18)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-24T13:35:04Z&end=2026-12-24T15:00:04Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612241355/5/8/12.png`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612241355/5/9/12.png`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612241355/5/8/13.png`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612241355/5/9/13.png`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/37/49.png?t=5993748`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/37/50.png?t=5993748`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/37/51.png?t=5993748`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-24T14:40:55Z&end=2026-12-24T15:00:55Z`
- `FAIL net::ERR_TIMED_OUT https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/37/49.png?t=5993748&r=1`
- `FAIL net::ERR_TIMED_OUT https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/37/50.png?t=5993748&r=1`
- `FAIL net::ERR_TIMED_OUT https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/37/51.png?t=5993748&r=1`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51609926503 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
