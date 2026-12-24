# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T17:39:19.796Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.7908a1`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":40675,"maxDbz":53,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":14.816,"dir":280,"gustKmh":14.816,"src":"KAJR","distMi":7.813215884847895,"at":1798133976087,"lat":34.607286,"lon":-83.506403},"wind":[14.816,280],"cur":{"t":7.1,"feels":4.379190715549868,"rh":66,"p":1008.5,"cloud":100,"gust":14.816,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":44.51575,"modelFields":[],"at":1798133976087}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 12:00 · model run time not provided","stormCount":5717,"version":"StormTracker v8.56"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/95mph · LLJ 86°/36 · downwind(LINE) 38°/164 · upwind 27°/71
- log: [LineMotion] rain itself (NEXRAD mosaic): 35°/78mph from 102 blocks, confidence 0.73
- radar scan finished
- log: [Pirate] next hour: Light rain ending in 11 min, returning 1 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0032 0.0032 0.0029 0.0024 0.0019 0.0015 0.0012 0.0009 0.0006 0.0004 0.0002 0.0000 0.0004 0.0010 0.0017 0.0028 0.0034 0.0040 0.0048 0.0057 0.0068 0.0081 0.0091 0.0103 0.0117 0.0132 0.0149 0.0168 0.0190 0.0215 0.0243 
- log: [LineMotion] frames (NEXRAD mosaic): 36°/73mph median of 6 x 20-min pairs (25°/61@1857b, 39°/75@1890b, 34°/81@1726b, 35°/81@1603b, 35°/73@1614b, 34°/62@1544b)
- log: [ltg] WarPulse (shared): 1 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":40675,"maxDbz":53,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":14.816,"dir":280,"gustKmh":14.816,"src":"KAJR","distMi":7.813215884847895,"at":1798133976087,"lat":34.607286,"lon":-83.506403},"wind":[14.816,280],"cur":{"t":7.1,"feels":4.379190715549868,"rh":66,"p":1008.5,"cloud":100,"gust":14.816,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":44.51575,"modelFields":[],"at":1798133976087}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 12:00 · model run time not provided","stormCount":5717,"version":"StormTracker v8.56"}
- scan dump a: 40675 pts
- log: [STcmp] {"T":"44.8°","FL":"39.9 °F","RH":"66%","DP":"34.0 °F","W":"9.2 mph","D":"W (280°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ 💧8% 62° 31° NWS "}
- log: [STal] {"AL":[],"BAR":"🌧️ Moderate rain heading your way from the SW (226°) at 72 mph. Strongest 34 dBZ. First cell center ETA ⏱️49m:22s (~12:29 PM). Might want to grab an "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":13,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4144 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":35,"inboundN":12,"directN":62,"directMax":35,"windows":"48-68m/30dBZ/11c 70-140m/35dBZ/42c 148-163m/32dBZ/9c"}

**Console errors (15)**
- `Failed to load resource: the server responded with a status of 503 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (13)**
- `503 https://capflyingfun.github.io/StormTracker/js/alerts.js?v=954`
- `FAIL net::ERR_ABORTED https://capflyingfun.github.io/StormTracker/js/alerts.js?v=954`
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&daily=precipitation_sum&past_days=30&forecast_days=0&timezone=auto`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51636229054 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
