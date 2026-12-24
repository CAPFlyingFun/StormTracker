# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T14:38:26.400Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.d6842b`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":42034,"maxDbz":53,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":27,"directMax":27,"sfcObs":{"kmh":17.602,"dir":260,"gustKmh":37.04,"src":"KAJR","distMi":7.959496767899916,"at":1798123123547,"lat":34.607286,"lon":-83.506403},"wind":[17.602,260],"cur":{"t":8.75,"feels":6.071108913516782,"rh":88,"p":1008.5,"cloud":44,"gust":37.04,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":83.62263333333334,"modelFields":[],"at":1798123123547}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 84 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 09:00 · model run time not provided","stormCount":6172,"version":"StormTracker v8.56"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] rain itself (NEXRAD mosaic): 33°/76mph from 176 blocks, confidence 0.78 (not used)
- log: [Corfidi] mean 46°/92mph · LLJ 68°/38 · downwind(LINE) 40°/149 · upwind 32°/59
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 34°/81mph median of 3 x 20-min pairs (33°/89@2947b, 33°/80@2739b, 34°/80@2634b)
- log: [Pirate] next hour: Light rain ending in 32 min, returning 11 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0075 0.0075 0.0075 0.0074 0.0072 0.0070 0.0069 0.0067 0.0066 0.0065 0.0063 0.0062 0.0061 0.0063 0.0066 0.0069 0.0072 0.0075 0.0078 0.0082 0.0086 0.0089 0.0093 0.0077 0.0064 0.0053 0.0044 0.0037 0.0030 0.0020 0.0011 
- log: [ltg] WarPulse (shared): 1 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":42034,"maxDbz":53,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":27,"directMax":27,"sfcObs":{"kmh":17.602,"dir":260,"gustKmh":37.04,"src":"KAJR","distMi":7.959496767899916,"at":1798123123547,"lat":34.607286,"lon":-83.506403},"wind":[17.602,260],"cur":{"t":8.75,"feels":6.071108913516782,"rh":88,"p":1008.5,"cloud":44,"gust":37.04,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":83.62263333333334,"modelFields":[],"at":1798123123547}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 84 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 09:00 · model run time not provided","stormCount":6172,"version":"StormTracker v8.56"}
- scan dump a: 42034 pts
- log: [STcmp] {"T":"47.8°","FL":"42.9 °F","RH":"88%","DP":"44.4 °F","W":"10.9 mph","D":"W (260°)","G":"23.0 mph","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ Raining now 62° 3"}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 32 dBZ). ETA ⏱️27m:22s (~9:06 AM). Not dangerous, just wet. 🌂 · 🟡 27 near-miss (6-12 mi) · 🔵 589"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":20,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4208 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":27,"inboundN":8,"directN":8,"directMax":27,"windows":"0-3m/26dBZ/1c 26-29m/25dBZ/1c 32-35m/27dBZ/1c 53-64m/27dBZ/5c"}

**Console errors (16)**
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
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (9)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51606399248 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
