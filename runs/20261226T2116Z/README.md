# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-26T21:15:48.409Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.508d31`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":14,"maxDbz":43,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":2.7,"dir":280,"gustKmh":2.7,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798319772659,"lat":34.607286,"lon":-83.506403},"wind":[2.7,280],"cur":{"t":10.85,"feels":10.850000000000001,"rh":26,"p":1027.5,"cloud":0,"gust":2.7,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":41.12525,"modelFields":[],"at":1798319772659}},"hero":"Clear | Measured · KTOC+KAJR · 12 mi · 41 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-26 16:00 · model run time not provided","stormCount":9,"version":"StormTracker v8.69"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 67°/44mph · LLJ 77°/13 · downwind(LINE) 65°/74 · upwind 62°/31
- log: [LineMotion] rain itself (NEXRAD mosaic): not measured (not used)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (1/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (1/1 bins)
- radar scan finished
- log: [LineMotion] frames: too little rain to measure (1/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/1 bins)
- log: [LineMotion] frames: too little rain to measure (14/20 bins)
- log: [LineMotion] frames: too little rain to measure (21/14 bins)
- log: [LineMotion] frames: too little rain to measure (18/21 bins)
- log: [LineMotion] frames (NEXRAD mosaic): no clear movement (81°/1@22b, 349°/1@26b, 196°/1@24b), not measured
- log: [ltg] WarPulse (shared): 1 live strikes (quota cost ?)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":14,"maxDbz":43,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":2.7,"dir":280,"gustKmh":2.7,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798319772659,"lat":34.607286,"lon":-83.506403},"wind":[2.7,280],"cur":{"t":10.85,"feels":10.850000000000001,"rh":26,"p":1027.5,"cloud":0,"gust":2.7,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":41.12525,"modelFields":[],"at":1798319772659}},"hero":"Clear | Measured · KTOC+KAJR · 12 mi · 41 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-26 16:00 · model run time not provided","stormCount":9,"version":"StormTracker v8.69"}
- scan dump a: 14 pts
- log: [STcmp] {"T":"51.5°","FL":"51.5 °F","RH":"26%","DP":"17.6 °F","W":"1.7 mph","D":"W (280°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/26 ☀️ 💧9% 52° 29° NWS "}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — starts in 15h:43m:29s, ends in 26h:43m:29s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":4,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3375 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (11)**
- `Failed to load resource: the server responded with a status of 503 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (8)**
- `503 https://capflyingfun.github.io/StormTracker/js/station.js?v=967`
- `FAIL net::ERR_ABORTED https://capflyingfun.github.io/StormTracker/js/station.js?v=967`
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52009739501 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d8703b543c5b0544c489db0e77f3885ed30cb89
