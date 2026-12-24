# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T21:16:34.084Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.e01105`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":26224,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":18.52,"dir":260,"gustKmh":29.628,"src":"KAJR","distMi":7.959496767899916,"at":1798147015756,"lat":34.607286,"lon":-83.506403},"wind":[18.52,260],"cur":{"t":5.3,"feels":1.6446050313658764,"rh":61,"p":1009.2,"cloud":75,"gust":29.628,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.8688,"modelFields":[],"at":1798147015756}},"hero":"Mostly Cloudy | Measured · KAJR · 8 mi · 62 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 16:00 · model run time not provided","stormCount":7156,"version":"StormTracker v8.57"}`
- seconds to data: 23
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] rain itself (NEXRAD mosaic): 39°/77mph from 135 blocks, confidence 0.6 (not used)
- log: [Corfidi] mean 45°/100mph · LLJ 104°/25 · downwind(LINE) 38°/188 · upwind 31°/90
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0121 0.0117 0.0114 0.0111 0.0108 0.0111 0.0114 0.0117 0.0121 0.0124 0.0128 0.0132 0.0136 0.0140 0.0144 0.0140 0.0136 0.0132 0.0128 0.0124 0.0121 0.0117 0.0114 0.0111 0.0108 0.0112 0.0117 0.0123 0.0128 0.0134 0.0140 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 35°/93mph median of 5 x 20-min pairs (90°/20@8430b, 68°/33@8766b, 35°/93@9178b, 37°/98@9352b, 38°/97@9570b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":26224,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":18.52,"dir":260,"gustKmh":29.628,"src":"KAJR","distMi":7.959496767899916,"at":1798147015756,"lat":34.607286,"lon":-83.506403},"wind":[18.52,260],"cur":{"t":5.3,"feels":1.6446050313658764,"rh":61,"p":1009.2,"cloud":75,"gust":29.628,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.8688,"modelFields":[],"at":1798147015756}},"hero":"Mostly Cloudy | Measured · KAJR · 8 mi · 62 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 16:00 · model run time not provided","stormCount":7156,"version":"StormTracker v8.57"}
- scan dump a: 26224 pts
- log: [STcmp] {"T":"41.5°","FL":"35.0 °F","RH":"61%","DP":"29.1 °F","W":"11.5 mph","D":"W (260°)","G":"18.4 mph","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ 💧8% 62° 31° NWS "}
- log: [STal] {"AL":[],"BAR":"🌦️ Light precipitation approaching — moderate rain inbound (30 dBZ max). First cell center ETA ⏱️35m:23s (~3:52 PM). Nothing severe, but stay dry! 💧"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":4,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4668 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":30,"inboundN":12,"directN":24,"directMax":30,"windows":"34-72m/30dBZ/21c 96-101m/30dBZ/3c"}

**Console errors (15)**
- `Failed to load resource: the server responded with a status of 503 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (11)**
- `503 https://capflyingfun.github.io/StormTracker/js/fctimeline.js?v=955`
- `FAIL net::ERR_ABORTED https://capflyingfun.github.io/StormTracker/js/fctimeline.js?v=955`
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51668406683 · ref claude/storm-tracker-lightning-api-ogdk1k @ b994f60093e326f97c5cea7a37a0bfb8d5a45ba1
