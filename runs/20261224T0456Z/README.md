# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T04:55:00.928Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.ff908e`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":88775,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"⚠️ 3 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":10.192,"dir":155,"gustKmh":10.192,"src":"KAJR","distMi":7.959496767899916,"at":1798088112046,"lat":34.607286,"lon":-83.506403},"wind":[10.192,155],"cur":{"t":15.9,"feels":15.899999999999999,"rh":99,"p":1004.5,"cloud":100,"gust":10.192,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":40.1841,"modelFields":[],"at":1798088112046}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 40 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 23:00 · model run time not provided","stormCount":12161,"version":"StormTracker v8.55"}`
- seconds to data: 34
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/77mph · LLJ 28°/37 · downwind(LINE) 52°/120 · upwind 61°/44
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0255 0.0291 0.0331 0.0377 0.0429 0.0488 0.0548 0.0615 0.0690 0.0774 0.0868 0.0974 0.1093 0.1226 0.1376 0.1544 0.1479 0.1416 0.1356 0.1299 0.1244 0.1192 0.1141 0.1093 0.1047 0.1003 0.0862 0.0741 0.0637 0.0548 0.0471 
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 38 live strikes (quota cost ?)
- log: [LineMotion] stationary line(s): 155 mi 206°, 24 mi long
- log: [LineMotion] rain itself (NEXRAD mosaic): 45°/64mph from 222 blocks, confidence 0.73
- log: [LineMotion] frames (NEXRAD mosaic): 63°/13mph median of 6 x 20-min pairs (43°/9@4343b, 59°/8@4270b, 46°/42@4286b, 56°/13@4341b, 67°/14@4378b, 73°/17@4432b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":88775,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"⚠️ 3 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":10.192,"dir":155,"gustKmh":10.192,"src":"KAJR","distMi":7.959496767899916,"at":1798088112046,"lat":34.607286,"lon":-83.506403},"wind":[10.192,155],"cur":{"t":15.9,"feels":15.899999999999999,"rh":99,"p":1004.5,"cloud":100,"gust":10.192,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":40.1841,"modelFields":[],"at":1798088112046}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 40 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 23:00 · model run time not provided","stormCount":12161,"version":"StormTracker v8.55"}
- scan dump a: 88775 pts
- log: [STcmp] {"T":"60.6°","FL":"60.6 °F","RH":"99%","DP":"60.4 °F","W":"6.3 mph","D":"SSE (155°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ Raining now 61° "}
- log: [STal] {"AL":[],"BAR":"⚠️ Strong storm (45 dBZ) 16 mi SW of you, passing near you at 59 mph. Possible ETA ~11:07 PM. Use caution.│⛈️ SPC: 5% severe-storm chance Today (Margi"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":21,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4644 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"⚠️ 3 inbound","inboundMax":45,"inboundN":12,"directN":104,"directMax":45,"windows":"0-59m/45dBZ/42c 71-95m/32dBZ/14c 97-116m/40dBZ/12c 122-150m/41dBZ/22c 174-199m/35dBZ/14c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (5)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51513053026 · ref claude/storm-tracker-lightning-api-ogdk1k @ d51dc65b63334bbe586a621c5dbe8999db58e4d8
