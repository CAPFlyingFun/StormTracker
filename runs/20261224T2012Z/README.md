# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T20:10:43.606Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.17d426`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":61663,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":32,"directMax":32,"sfcObs":{"kmh":16.64,"dir":245,"gustKmh":16.64,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798143056546,"lat":34.607286,"lon":-83.506403},"wind":[16.64,245],"cur":{"t":6.25,"feels":3.0761138928244947,"rh":69,"p":1009.6,"cloud":100,"gust":16.64,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":55.908433333333335,"modelFields":[],"at":1798143056546}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 56 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 15:00 · model run time not provided","stormCount":8724,"version":"StormTracker v8.57"}`
- seconds to data: 42
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 47°/100mph · LLJ 96°/33 · downwind(LINE) 39°/179 · upwind 30°/82
- log: [Pirate] next hour: Light rain ending in < 1 min, returning 1 min later. · cache hit
- log: [Pirate] minutes in/h: 0.0003 0.0000 0.0004 0.0009 0.0015 0.0024 0.0032 0.0037 0.0044 0.0051 0.0060 0.0070 0.0075 0.0081 0.0087 0.0093 0.0100 0.0108 0.0116 0.0124 0.0134 0.0144 0.0138 0.0132 0.0126 0.0121 0.0116 0.0111 0.0106 0.0102 0.0097 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] rain itself (RainViewer): 35°/78mph from 177 blocks, confidence 0.64
- log: [LineMotion] frames (RainViewer): 37°/98mph median of 4 x 20-min pairs (37°/97@9896b, 36°/100@9677b, 37°/91@9818b, 37°/99@9494b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":61663,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":32,"directMax":32,"sfcObs":{"kmh":16.64,"dir":245,"gustKmh":16.64,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798143056546,"lat":34.607286,"lon":-83.506403},"wind":[16.64,245],"cur":{"t":6.25,"feels":3.0761138928244947,"rh":69,"p":1009.6,"cloud":100,"gust":16.64,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":55.908433333333335,"modelFields":[],"at":1798143056546}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 56 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 15:00 · model run time not provided","stormCount":8724,"version":"StormTracker v8.57"}
- scan dump a: 61663 pts
- log: [STcmp] {"T":"43.3°","FL":"37.5 °F","RH":"69%","DP":"33.8 °F","W":"10.3 mph","D":"WSW (245°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ 💧8% 62° 31° NWS "}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 31 dBZ). First cell center ETA ⏱️9m:54s (~2:21 PM). Not dangerous, just wet. 🌂 · 🟡 51 near-miss ("}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":31,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3797 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":32,"inboundN":12,"directN":21,"directMax":32,"windows":"8-27m/32dBZ/9c 29-39m/30dBZ/7c 41-44m/26dBZ/1c 55-58m/26dBZ/1c 60-63m/27dBZ/1c 110-113m/25dBZ/2c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (14)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-24T18:45:53Z&end=2026-12-24T20:10:53Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612241920/5/9/12.png`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612241920/5/8/13.png`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612241920/5/9/13.png`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612241910/5/8/12.png`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612241910/5/9/12.png`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612241910/5/8/13.png`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202612241910/5/9/13.png`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51659039699 · ref claude/storm-tracker-lightning-api-ogdk1k @ 27f64c770204f10583983b54d7d5231afb5324c9
