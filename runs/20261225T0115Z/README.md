# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-25T01:14:39.085Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.de5f5a`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.6544804,"lon":-83.6349252,"scanRadius":200,"rawScanPts":18319,"maxDbz":48,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":19.366,"dir":270,"gustKmh":31.484,"src":"KTOC+KAJR","distMi":19.71490257849376,"at":1798161310743,"lat":34.6544804,"lon":-83.6349252},"wind":[19.366,270],"cur":{"t":3.05,"feels":-1.2918758692459953,"rh":60,"p":1013.6,"cloud":0,"gust":31.484,"obs":{"src":"KTOC+KAJR","distMi":19.71490257849376,"ageMin":40.17903333333334,"modelFields":[],"at":1798161310744}},"hero":"Clear | Measured · KTOC+KAJR · 20 mi · 40 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 20:00 · model run time not provided","stormCount":2497,"version":"StormTracker v8.62"}`
- seconds to data: 29
- tapped suggestion: 17 Lumber Clarkesville, Georgia
- log: [LineMotion] rain itself (NEXRAD mosaic): 36°/77mph from 46 blocks, confidence 0.56 (not used)
- log: [Corfidi] mean 44°/96mph · LLJ 112°/35 · downwind(LINE) 34°/181 · upwind 23°/88
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 66°/6mph median of 5 x 20-min pairs (46°/7@3277b, 89°/9@3446b, 80°/13@3587b, 12°/6@3857b, 107°/5@3808b)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.6544804,"lon":-83.6349252,"scanRadius":200,"rawScanPts":18319,"maxDbz":48,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":19.366,"dir":270,"gustKmh":31.484,"src":"KTOC+KAJR","distMi":19.71490257849376,"at":1798161310743,"lat":34.6544804,"lon":-83.6349252},"wind":[19.366,270],"cur":{"t":3.05,"feels":-1.2918758692459953,"rh":60,"p":1013.6,"cloud":0,"gust":31.484,"obs":{"src":"KTOC+KAJR","distMi":19.71490257849376,"ageMin":40.17903333333334,"modelFields":[],"at":1798161310744}},"hero":"Clear | Measured · KTOC+KAJR · 20 mi · 40 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 20:00 · model run time not provided","stormCount":2497,"version":"StormTracker v8.62"}
- scan dump a: 18319 pts
- log: [STcmp] {"T":"37.5°","FL":"29.7 °F","RH":"60%","DP":"24.8 °F","W":"12.0 mph","D":"W (270°)","G":"19.6 mph","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌤️ 💧0% 62° 32° NWS"}
- log: [STal] {"AL":["Special Weather Statement to 12-25T04:00"],"BAR":"🟡 NWS: Special Weather Statement — in effect — ends in 7h:44m:30s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":3,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3440 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://nominatim.openstreetmap.org/search?format=json&q=6725%20Highway%2017%2C%20Clarkesville%2C%20GA%2030523&limit=5&addressdetails=1' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the request`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (11)**
- `FAIL net::ERR_FAILED https://nominatim.openstreetmap.org/search?format=json&q=6725%20Highway%2017%2C%20Clarkesville%2C%20GA%2030523&limit=5&addressdetails=1`
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.1349,34.1545,-83.1349,35.1545&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51700024134 · ref claude/storm-tracker-lightning-api-ogdk1k @ 2eea6273e3f0f0dc1d69611c741bcab59a169d9c
