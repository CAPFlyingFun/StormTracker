# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T01:58:55.468Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.361b61`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":55194,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":7.412000000000001,"dir":130,"gustKmh":7.412000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798077550717,"lat":34.607286,"lon":-83.506403},"wind":[7.412000000000001,130],"cur":{"t":15,"feels":15,"rh":100,"p":1004.5,"cloud":100,"gust":7.412000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":44.178266666666666,"modelFields":[],"at":1798077550717}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 20:00 · model run time not provided","stormCount":10430,"version":"StormTracker v8.50"}`
- seconds to data: 23
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 49°/72mph · LLJ 22°/21 · downwind(LINE) 53°/125 · upwind 59°/54
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 41 min, returning 11 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0248 0.0255 0.0233 0.0212 0.0193 0.0176 0.0160 0.0146 0.0133 0.0121 0.0110 0.0100 0.0096 0.0092 0.0088 0.0084 0.0081 0.0077 0.0074 0.0071 0.0068 0.0065 0.0062 0.0059 0.0056 0.0053 0.0051 0.0048 0.0046 0.0044 0.0041 
- log: [ltg] WarPulse (shared): 52 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 55°/50mph median of 6 x 20-min pairs (60°/40@4055b, 56°/51@4088b, 55°/50@4344b, 56°/45@4116b, 53°/51@4253b, 53°/52@4329b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":55194,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":7.412000000000001,"dir":130,"gustKmh":7.412000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798077550717,"lat":34.607286,"lon":-83.506403},"wind":[7.412000000000001,130],"cur":{"t":15,"feels":15,"rh":100,"p":1004.5,"cloud":100,"gust":7.412000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":44.178266666666666,"modelFields":[],"at":1798077550717}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 20:00 · model run time not provided","stormCount":10430,"version":"StormTracker v8.50"}
- scan dump a: 55194 pts
- log: [STcmp] {"T":"59.0°","FL":"59.0 °F","RH":"100%","DP":"59.0 °F","W":"4.6 mph","D":"SE (130°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧60% 59° 46° NW"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"⚠️ NWS: Flood Watch in effect│🌧️ Moderate rain moving toward you (up to 30 dBZ). ETA ⏱️NOW (~7:59 PM). · 🟡 113 near-miss (6-12 mi) · 🔵 755 tracking"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":7,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3928 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":30,"inboundN":12,"directN":28,"directMax":30,"windows":"0-4m/25dBZ/2c 72-75m/25dBZ/1c 83-86m/25dBZ/1c 162-188m/30dBZ/15c 191-201m/25dBZ/5c 203-209m/25dBZ/2c 211-217m/25dBZ/2c 219-222m/30dBZ/1c"}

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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51487206688 · ref claude/storm-tracker-lightning-api-ogdk1k @ 437adff08e086714c4256d8a8bb1820c31bd108f
