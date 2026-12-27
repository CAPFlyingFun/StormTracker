# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T14:41:03.185Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.c6fd24`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":28060,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 3 inbound","inboundMax":46,"directMax":46,"sfcObs":{"kmh":3.708,"dir":35,"gustKmh":3.708,"src":"KAJR","distMi":7.959496767899916,"at":1798382483836,"lat":34.607286,"lon":-83.506403},"wind":[3.708,35],"cur":{"t":2.75,"feels":2.7500000000000018,"rh":83,"p":1021.8,"cloud":100,"gust":3.708,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":26.3443,"modelFields":[],"at":1798382483836}},"hero":"Heavy snowLIVE RADAR | Measured · KAJR · 8 mi · 26 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 09:00 · model run time not provided","stormCount":7417,"version":"StormTracker v8.72"}`
- seconds to data: 29
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 34°/55mph · LLJ 5°/34 · downwind(LINE) 45°/82 · upwind 66°/30
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.1218 0.1192 0.1166 0.1141 0.1117 0.1093 0.1070 0.1047 0.1024 0.1003 0.0988 0.0974 0.0960 0.0946 0.0933 0.0920 0.0906 0.0894 0.0881 0.0868 0.0881 0.0894 0.0906 0.0920 0.0933 0.0946 0.0960 0.0974 0.0988 0.1003 0.0920 
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 2 live strikes (quota cost ?)
- log: [LineMotion] stationary line(s): 131 mi 210°, 45 mi long
- log: [LineMotion] rain itself (NEXRAD mosaic): 49°/35mph from 200 blocks, confidence 0.72
- log: [LineMotion] frames (NEXRAD mosaic): 78°/25mph median of 6 x 20-min pairs (76°/23@5292b, 79°/21@5149b, 75°/25@4944b, 70°/32@4963b, 79°/26@5027b, 84°/25@5233b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":28060,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 3 inbound","inboundMax":46,"directMax":46,"sfcObs":{"kmh":3.708,"dir":35,"gustKmh":3.708,"src":"KAJR","distMi":7.959496767899916,"at":1798382483836,"lat":34.607286,"lon":-83.506403},"wind":[3.708,35],"cur":{"t":2.75,"feels":2.7500000000000018,"rh":83,"p":1021.8,"cloud":100,"gust":3.708,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":26.3443,"modelFields":[],"at":1798382483836}},"hero":"Heavy snowLIVE RADAR | Measured · KAJR · 8 mi · 26 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 09:00 · model run time not provided","stormCount":7417,"version":"StormTracker v8.72"}
- scan dump a: 28060 pts
- log: [STcmp] {"T":"37.0°","FL":"37.0 °F","RH":"83%","DP":"32.2 °F","W":"2.3 mph","D":"NE (35°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌫️ Snowing now 42° "}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"⚠️ Strong storm (45 dBZ) 3 mi SSW of you, heading for you at 47 mph. ETA ⏱️NOW (8:41 AM). Use caution.│🌨️ NWS: Winter Weather Advisory — in effect — "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":26,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4882 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🚨 3 inbound","inboundMax":46,"inboundN":12,"directN":103,"directMax":46,"windows":"0-147m/46dBZ/85c 214-251m/41dBZ/15c"}

**Console errors (14)**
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

**Failed requests (9)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52124342049 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
