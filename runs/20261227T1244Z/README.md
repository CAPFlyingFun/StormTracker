# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T12:43:10.328Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.a60b58`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":60123,"maxDbz":53,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":33,"directMax":33,"sfcObs":{"kmh":10.192,"dir":45,"gustKmh":10.192,"src":"KAJR","distMi":7.959496767899916,"at":1798375400897,"lat":34.607286,"lon":-83.506403},"wind":[10.192,45],"cur":{"t":4,"feels":1.4365956148530639,"rh":61,"p":1021.8,"cloud":100,"gust":10.192,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":28.346333333333334,"modelFields":[],"at":1798375400897}},"hero":"Overcast | Measured · KAJR · 8 mi · 29 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 07:00 · model run time not provided","stormCount":8238,"version":"StormTracker v8.71"}`
- seconds to data: 29
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 37°/55mph · LLJ 358°/31 · downwind(LINE) 50°/88 · upwind 70°/36
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0035 0.0047 0.0063 0.0084 0.0113 0.0152 0.0204 0.0275 0.0279 0.0283 0.0287 0.0291 0.0295 0.0299 0.0304 0.0308 0.0313 0.0317 0.0315 0.0313 0.0310 0.0308 0.0306 0.0304 0.0301 0.0299 0.0297 0.0295 0.0317 0.0341 0.0366 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] rain itself (RainViewer): 41°/40mph from 256 blocks, confidence 0.79
- log: [LineMotion] frames (RainViewer): 62°/29mph median of 6 x 20-min pairs (71°/27@5420b, 61°/27@5440b, 61°/29@5126b, 61°/28@5007b, 71°/28@4885b, 63°/40@4666b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":60123,"maxDbz":53,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":33,"directMax":33,"sfcObs":{"kmh":10.192,"dir":45,"gustKmh":10.192,"src":"KAJR","distMi":7.959496767899916,"at":1798375400897,"lat":34.607286,"lon":-83.506403},"wind":[10.192,45],"cur":{"t":4,"feels":1.4365956148530639,"rh":61,"p":1021.8,"cloud":100,"gust":10.192,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":28.346333333333334,"modelFields":[],"at":1798375400897}},"hero":"Overcast | Measured · KAJR · 8 mi · 29 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 07:00 · model run time not provided","stormCount":8238,"version":"StormTracker v8.71"}
- scan dump a: 60123 pts
- log: [STcmp] {"T":"39.2°","FL":"34.6 °F","RH":"61%","DP":"27.0 °F","W":"6.3 mph","D":"NE (45°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌫️ 💧100% 42° 31° N"}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — starts in 16m:04s, ends in 11h:16m:04s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":29,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3878 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":33,"inboundN":12,"directN":27,"directMax":33,"windows":"5-25m/27dBZ/6c 38-41m/28dBZ/1c 45-48m/25dBZ/1c 50-53m/26dBZ/1c 72-92m/30dBZ/8c 97-103m/27dBZ/2c 109-112m/26dBZ/1c 114-117m/25dBZ/1c 122-125m/32dBZ/1c 143-158m/33dBZ/5c"}

**Console errors (10)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (5)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52110247566 · ref claude/storm-tracker-lightning-api-ogdk1k @ bf342a787c6d2a485a93ffe80f3e7ae8404e173b
