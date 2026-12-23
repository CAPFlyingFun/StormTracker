# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T23:16:49.389Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.f144b8`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":56798,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":2.772,"dir":345,"gustKmh":2.772,"src":"KAJR","distMi":7.959496767899916,"at":1798067838522,"lat":34.607286,"lon":-83.506403},"wind":[2.772,345],"cur":{"t":14.05,"feels":14.049999999999999,"rh":100,"p":1006.2,"cloud":100,"gust":2.772,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.00945,"modelFields":[],"at":1798067838522}},"hero":"Drizzle | Measured · KAJR · 8 mi · 62 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 18:00 · model run time not provided","stormCount":10338,"version":"StormTracker v8.48"}`
- seconds to data: 33
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 48°/60mph · LLJ 0°/28 · downwind(LINE) 60°/104 · upwind 75°/46
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0047 0.0047 0.0046 0.0045 0.0045 0.0045 0.0045 0.0045 0.0045 0.0045 0.0045 0.0045 0.0045 0.0045 0.0052 0.0059 0.0067 0.0076 0.0087 0.0099 0.0112 0.0128 0.0146 0.0166 0.0157 0.0148 0.0140 0.0132 0.0124 0.0117 0.0111 
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 60°/45mph median of 6 x 20-min pairs (61°/44@4599b, 60°/48@4320b, 59°/46@4460b, 60°/45@4354b, 59°/45@4040b, 60°/40@3998b)
- log: [ltg] WarPulse (shared): 292 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":56798,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":2.772,"dir":345,"gustKmh":2.772,"src":"KAJR","distMi":7.959496767899916,"at":1798067838522,"lat":34.607286,"lon":-83.506403},"wind":[2.772,345],"cur":{"t":14.05,"feels":14.049999999999999,"rh":100,"p":1006.2,"cloud":100,"gust":2.772,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.00945,"modelFields":[],"at":1798067838522}},"hero":"Drizzle | Measured · KAJR · 8 mi · 62 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 18:00 · model run time not provided","stormCount":10338,"version":"StormTracker v8.48"}
- scan dump a: 56798 pts
- log: [STcmp] {"T":"57.3°","FL":"57.3 °F","RH":"100%","DP":"57.2 °F","W":"1.7 mph","D":"NNW (345°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧80% 57° 46° NW"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"⚠️ NWS: Flood Watch in effect│🌧️ Moderate rain moving toward you (35 dBZ). ETA ⏱️47m:25s (~6:05 PM). · 🟡 87 near-miss (6-12 mi) · 🔵 801 tracking (1"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":13,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4021 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":35,"inboundN":12,"directN":34,"directMax":35,"windows":"46-69m/30dBZ/12c 71-74m/25dBZ/1c 78-81m/25dBZ/1c 83-86m/25dBZ/1c 94-97m/25dBZ/1c 102-105m/25dBZ/1c 119-132m/25dBZ/5c 201-204m/25dBZ/1c 231-234m/25dBZ/1c 237-257m/35dBZ/9c 260-263m/25dBZ/1c"}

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

**Failed requests (8)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51461674928 · ref claude/storm-tracker-lightning-api-ogdk1k @ 80151794de508598073fc8614a94712bbdf2df53
