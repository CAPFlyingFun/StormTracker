# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-25T05:16:08.934Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.359045`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":269,"maxDbz":33,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":17.596,"dir":275,"gustKmh":17.596,"src":"KAJR","distMi":7.959496767899916,"at":1798175788733,"lat":34.607286,"lon":-83.506403},"wind":[17.596,275],"cur":{"t":0,"feels":-4.850955097547992,"rh":63,"p":1016,"cloud":0,"gust":17.596,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.474266666666665,"modelFields":[],"at":1798175788733}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-25 00:00 · model run time not provided","stormCount":128,"version":"StormTracker v8.65"}`
- seconds to data: 30
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/98mph · LLJ 112°/39 · downwind(LINE) 35°/184 · upwind 23°/89
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] rain itself (RainViewer): not measured (not used)
- log: [LineMotion] frames: too little rain to measure (1/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/2 bins)
- log: [LineMotion] frames: too little rain to measure (0/1 bins)
- log: [LineMotion] frames: too little rain to measure (1/0 bins)
- log: [LineMotion] frames: too little rain to measure (1/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/1 bins)
- log: [LineMotion] frames (RainViewer): 98°/26mph median of 3 x 20-min pairs (90°/27@99b, 100°/26@94b, 98°/25@100b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":269,"maxDbz":33,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":17.596,"dir":275,"gustKmh":17.596,"src":"KAJR","distMi":7.959496767899916,"at":1798175788733,"lat":34.607286,"lon":-83.506403},"wind":[17.596,275],"cur":{"t":0,"feels":-4.850955097547992,"rh":63,"p":1016,"cloud":0,"gust":17.596,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.474266666666665,"modelFields":[],"at":1798175788733}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-25 00:00 · model run time not provided","stormCount":128,"version":"StormTracker v8.65"}
- scan dump a: 269 pts
- log: [STcmp] {"T":"32.0°","FL":"23.3 °F","RH":"63%","DP":"21.0 °F","W":"10.9 mph","D":"W (275°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/25 🌨️ 💧20% 39° 30° NW"}
- log: [STal] {"AL":["Special Weather Statement to 12-25T04:00"],"BAR":"🟡 NWS: Special Weather Statement — in effect — ends in 3h:43m:02s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":2,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4011 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (7)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-25T03:51:28Z&end=2026-12-25T05:16:28Z`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51730447632 · ref claude/storm-tracker-lightning-api-ogdk1k @ 9bd8f717a488acdb6afcf1196d3f918dc2f3776e
