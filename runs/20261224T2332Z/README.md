# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T23:31:48.857Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.ea2510`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":42748,"maxDbz":44,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":29,"directMax":29,"sfcObs":{"kmh":13.898,"dir":249.99999999999994,"gustKmh":13.898,"src":"KAJR","distMi":7.959496767899916,"at":1798155119362,"lat":34.607286,"lon":-83.506403},"wind":[13.898,249.99999999999994],"cur":{"t":3.45,"feels":0.04159326903052355,"rh":68,"p":1010.9,"cloud":44,"gust":13.898,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":76.98836666666666,"modelFields":[],"at":1798155119362}},"hero":"Partly Cloudy | Measured · KAJR · 8 mi · 77 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 18:00 · model run time not provided","stormCount":3972,"version":"StormTracker v8.58"}`
- seconds to data: 22
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 44°/96mph · LLJ 116°/34 · downwind(LINE) 34°/185 · upwind 23°/92
- log: [Pirate] next hour: Light snow ending in 18 min, returning 1 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0069 0.0074 0.0080 0.0085 0.0092 0.0098 0.0105 0.0113 0.0121 0.0102 0.0086 0.0073 0.0062 0.0052 0.0044 0.0033 0.0018 0.0008 0.0000 0.0008 0.0019 0.0034 0.0045 0.0054 0.0064 0.0076 0.0091 0.0108 0.0128 0.0133 0.0139 
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] rain itself (NEXRAD mosaic): 65°/54mph from 54 blocks, confidence 0.38
- log: [LineMotion] frames (NEXRAD mosaic): 42°/41mph median of 2 x 20-min pairs (32°/70@634b, 82°/18@890b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":42748,"maxDbz":44,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":29,"directMax":29,"sfcObs":{"kmh":13.898,"dir":249.99999999999994,"gustKmh":13.898,"src":"KAJR","distMi":7.959496767899916,"at":1798155119362,"lat":34.607286,"lon":-83.506403},"wind":[13.898,249.99999999999994],"cur":{"t":3.45,"feels":0.04159326903052355,"rh":68,"p":1010.9,"cloud":44,"gust":13.898,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":76.98836666666666,"modelFields":[],"at":1798155119362}},"hero":"Partly Cloudy | Measured · KAJR · 8 mi · 77 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 18:00 · model run time not provided","stormCount":3972,"version":"StormTracker v8.58"}
- scan dump a: 42748 pts
- log: [STcmp] {"T":"38.2°","FL":"32.1 °F","RH":"68%","DP":"28.6 °F","W":"8.6 mph","D":"WSW (250°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌤️ 💧10% 62° 31° NW"}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Light rain/snow moving toward you (up to 29 dBZ). First cell center ETA ⏱️0m:26s (~5:33 PM). Not dangerous, just wet. 🌂 · 🟡 6 near-miss "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":10,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4698 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":29,"inboundN":4,"directN":4,"directMax":29,"windows":"0-5m/29dBZ/3c 7-10m/27dBZ/1c"}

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

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51686792744 · ref claude/storm-tracker-lightning-api-ogdk1k @ c5f9d1292466451a3ef67c921e113405cf547fbb
