# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T23:15:56.844Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.0a3745`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":11640,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":2.778,"dir":350,"gustKmh":2.778,"src":"KAJR","distMi":7.959496767899916,"at":1798413375649,"lat":34.607286,"lon":-83.506403},"wind":[2.778,350],"cur":{"t":3.05,"feels":3.050000000000001,"rh":95,"p":1016,"cloud":100,"gust":2.778,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.260783333333336,"modelFields":[],"at":1798413375650}},"hero":"Overcast | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 18:00 · model run time not provided","stormCount":3160,"version":"StormTracker v8.72"}`
- seconds to data: 20
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 103°/33mph · LLJ 129°/18 · downwind(LINE) 94°/51 · upwind 78°/19
- log: [LineMotion] rain itself (NEXRAD mosaic): 96°/19mph from 34 blocks, confidence 0.9
- radar scan finished
- log: [Pirate] next hour: Drizzle ending in 4 min, returning 11 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0010 0.0007 0.0004 0.0002 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0002 0.0004 0.0007 0.0010 0.0013 0.0017 0.0022 0.0028 0.0031 0.0034 0.0031 0.0028 0.0022 0.0017 0.0013 0.0010 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- startup screen gone
- log: [LineMotion] only patchy rain left (34 blocks): 13°/18 mph is the area changing shape; using the rain itself
- log: [LineMotion] frames (NEXRAD mosaic): 96°/19mph (rain itself), pairs were median of 5 x 20-min pairs (17°/14@239b, 38°/8@262b, 14°/20@252b, 12°/19@266b, 13°/18@359b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":11640,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":2.778,"dir":350,"gustKmh":2.778,"src":"KAJR","distMi":7.959496767899916,"at":1798413375649,"lat":34.607286,"lon":-83.506403},"wind":[2.778,350],"cur":{"t":3.05,"feels":3.050000000000001,"rh":95,"p":1016,"cloud":100,"gust":2.778,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.260783333333336,"modelFields":[],"at":1798413375650}},"hero":"Overcast | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 18:00 · model run time not provided","stormCount":3160,"version":"StormTracker v8.72"}
- scan dump a: 11640 pts
- log: [STcmp] {"T":"37.5°","FL":"37.5 °F","RH":"95%","DP":"36.1 °F","W":"1.7 mph","D":"N (350°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 ⛅ 💧3% 39° 32° NWS M"}
- log: [STal] {"AL":[],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 54 cells further out: 🟡 9 near-miss (6-12 mi) · 🔵 7 tracking (12-48 mi) · ⚪ 38 distant (48+ mi)"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":19,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4277 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52186729152 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
