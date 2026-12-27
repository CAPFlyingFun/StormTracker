# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T13:21:18.775Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.e9712b`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":27044,"maxDbz":51,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":39,"directMax":39,"sfcObs":{"kmh":5.562,"dir":20,"gustKmh":5.562,"src":"KAJR","distMi":7.959496767899916,"at":1798377697199,"lat":34.607286,"lon":-83.506403},"wind":[5.562,20],"cur":{"t":4,"feels":2.745843498119211,"rh":61,"p":1020.7,"cloud":100,"gust":5.562,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":66.61396666666667,"modelFields":[],"at":1798377697200}},"hero":"Overcast | Measured · KAJR · 8 mi · 67 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 08:00 · model run time not provided","stormCount":7164,"version":"StormTracker v8.72"}`
- seconds to data: 22
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 36°/56mph · LLJ 4°/25 · downwind(LINE) 44°/91 · upwind 57°/37
- radar scan finished
- log: [Pirate] next hour: Light rain for the hour. · cache hit
- log: [Pirate] minutes in/h: 0.0117 0.0119 0.0121 0.0123 0.0124 0.0126 0.0128 0.0130 0.0132 0.0134 0.0136 0.0138 0.0140 0.0142 0.0144 0.0162 0.0183 0.0207 0.0234 0.0265 0.0299 0.0338 0.0382 0.0432 0.0488 0.0513 0.0540 0.0568 0.0597 0.0628 0.0660 
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] rain itself (NEXRAD mosaic): 38°/43mph from 193 blocks, confidence 0.7
- log: [LineMotion] frames (NEXRAD mosaic): 70°/27mph median of 6 x 20-min pairs (71°/24@5503b, 85°/26@5580b, 73°/23@5628b, 68°/28@5692b, 64°/33@5681b, 61°/29@5573b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":27044,"maxDbz":51,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":39,"directMax":39,"sfcObs":{"kmh":5.562,"dir":20,"gustKmh":5.562,"src":"KAJR","distMi":7.959496767899916,"at":1798377697199,"lat":34.607286,"lon":-83.506403},"wind":[5.562,20],"cur":{"t":4,"feels":2.745843498119211,"rh":61,"p":1020.7,"cloud":100,"gust":5.562,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":66.61396666666667,"modelFields":[],"at":1798377697200}},"hero":"Overcast | Measured · KAJR · 8 mi · 67 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 08:00 · model run time not provided","stormCount":7164,"version":"StormTracker v8.72"}
- scan dump a: 27044 pts
- log: [STcmp] {"T":"39.2°","FL":"36.9 °F","RH":"61%","DP":"27.0 °F","W":"3.5 mph","D":"NNE (20°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌫️ 💧100% 42° 31° N"}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — in effect — ends in 10h:37m:57s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":6,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4308 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":39,"inboundN":12,"directN":37,"directMax":39,"windows":"0-3m/27dBZ/2c 38-41m/25dBZ/1c 44-90m/39dBZ/25c 95-117m/36dBZ/9c"}

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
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
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52114751269 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
