# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T15:59:17.378Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.ee8d24`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":10757,"maxDbz":52,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":27.788,"dir":254.99999999999997,"gustKmh":37.04,"src":"KAJR","distMi":7.959496767899916,"at":1798127976139,"lat":34.607286,"lon":-83.506403},"wind":[27.788,254.99999999999997],"cur":{"t":6.95,"feels":2.7916792548725766,"rh":79,"p":1010.6,"cloud":100,"gust":37.04,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":44.602266666666665,"modelFields":[],"at":1798127976139}},"hero":"Overcast | Measured · KAJR · 8 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 10:00 · model run time not provided","stormCount":5100,"version":"StormTracker v8.56"}`
- seconds to data: 23
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/91mph · LLJ 76°/39 · downwind(LINE) 38°/149 · upwind 26°/60
- radar scan finished
- log: [LineMotion] rain itself (NEXRAD mosaic): 35°/78mph from 183 blocks, confidence 0.71
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 41 min. · cache miss
- log: [Pirate] minutes in/h: 0.0154 0.0166 0.0164 0.0161 0.0159 0.0157 0.0154 0.0152 0.0150 0.0148 0.0146 0.0144 0.0145 0.0146 0.0147 0.0148 0.0149 0.0150 0.0151 0.0152 0.0153 0.0154 0.0147 0.0140 0.0133 0.0126 0.0120 0.0114 0.0109 0.0103 0.0098 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 33°/83mph median of 6 x 20-min pairs (33°/77@2288b, 33°/84@2527b, 33°/83@2898b, 30°/92@2913b, 31°/80@3155b, 32°/83@3184b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":10757,"maxDbz":52,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":27.788,"dir":254.99999999999997,"gustKmh":37.04,"src":"KAJR","distMi":7.959496767899916,"at":1798127976139,"lat":34.607286,"lon":-83.506403},"wind":[27.788,254.99999999999997],"cur":{"t":6.95,"feels":2.7916792548725766,"rh":79,"p":1010.6,"cloud":100,"gust":37.04,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":44.602266666666665,"modelFields":[],"at":1798127976139}},"hero":"Overcast | Measured · KAJR · 8 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 10:00 · model run time not provided","stormCount":5100,"version":"StormTracker v8.56"}
- scan dump a: 10757 pts
- log: [STcmp] {"T":"44.5°","FL":"37.0 °F","RH":"79%","DP":"38.5 °F","W":"17.3 mph","D":"WSW (255°)","G":"23.0 mph","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ 💧8% 62° 31° NWS "}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 31 dBZ). Possible ETA ~10:18 AM (may shift). Not dangerous, just wet. 🌂 · 🟡 30 near-miss (6-12 mi"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":14,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4196 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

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
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (7)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51619950034 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
