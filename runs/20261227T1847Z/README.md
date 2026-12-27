# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T18:45:53.178Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.d91a57`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":41946,"maxDbz":59,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":28,"directMax":28,"sfcObs":{"kmh":14.815999999999999,"dir":45,"gustKmh":14.815999999999999,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798397190011,"lat":34.607286,"lon":-83.506403},"wind":[14.815999999999999,45],"cur":{"t":2.5,"feels":-1.2848011204526857,"rh":96,"p":1017.7,"cloud":100,"gust":14.815999999999999,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":16.184083333333334,"modelFields":[],"at":1798397190011}},"hero":"Light–moderate rainLIVE RADAR | Measured · KGVL+KAJR · 30 mi · 16 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 13:00 · model run time not provided","stormCount":11212,"version":"StormTracker v8.72"}`
- seconds to data: 36
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 45°/44mph · LLJ 80°/16 · downwind(LINE) 38°/75 · upwind 29°/32
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0304 0.0281 0.0259 0.0239 0.0221 0.0224 0.0228 0.0231 0.0234 0.0238 0.0241 0.0245 0.0248 0.0252 0.0255 0.0236 0.0218 0.0201 0.0186 0.0172 0.0159 0.0147 0.0136 0.0125 0.0116 0.0114 0.0112 0.0111 0.0109 0.0108 0.0106 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] rain itself (RainViewer): 41°/40mph from 197 blocks, confidence 0.72
- log: [LineMotion] frames (RainViewer): 45°/45mph median of 6 x 20-min pairs (65°/31@6147b, 61°/39@6179b, 45°/48@6245b, 41°/43@6430b, 45°/45@6359b, 42°/47@6303b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":41946,"maxDbz":59,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":28,"directMax":28,"sfcObs":{"kmh":14.815999999999999,"dir":45,"gustKmh":14.815999999999999,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798397190011,"lat":34.607286,"lon":-83.506403},"wind":[14.815999999999999,45],"cur":{"t":2.5,"feels":-1.2848011204526857,"rh":96,"p":1017.7,"cloud":100,"gust":14.815999999999999,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":16.184083333333334,"modelFields":[],"at":1798397190011}},"hero":"Light–moderate rainLIVE RADAR | Measured · KGVL+KAJR · 30 mi · 16 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 13:00 · model run time not provided","stormCount":11212,"version":"StormTracker v8.72"}
- scan dump a: 41946 pts
- log: [STcmp] {"T":"36.5°","FL":"29.7 °F","RH":"96%","DP":"35.6 °F","W":"9.2 mph","D":"NE (45°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌦️ Raining now 42° "}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — in effect — ends in 5h:13m:08s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":26,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4516 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KGVL+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":28,"inboundN":12,"directN":13,"directMax":28,"windows":"0-30m/28dBZ/12c"}

**Console errors (10)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-27T17:21:10Z&end=2026-12-27T18:46:10Z`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-27T17:26:28Z&end=2026-12-27T18:46:28Z`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/32/48.png?t=5994657`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/32/49.png?t=5994657`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52154582652 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
