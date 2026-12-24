# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T17:17:57.023Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.351a91`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":42278,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":12.962,"dir":280,"gustKmh":12.962,"src":"KAJR","distMi":7.959496767899916,"at":1798132692222,"lat":34.607286,"lon":-83.506403},"wind":[12.962,280],"cur":{"t":7.15,"feels":4.7186126945021005,"rh":76,"p":1008.5,"cloud":44,"gust":12.962,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":63.20368333333333,"modelFields":[],"at":1798132692223}},"hero":"Partly Cloudy | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 12:00 · model run time not provided","stormCount":5897,"version":"StormTracker v8.56"}`
- seconds to data: 22
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/95mph · LLJ 86°/36 · downwind(LINE) 38°/164 · upwind 27°/71
- log: [LineMotion] rain itself (NEXRAD mosaic): 37°/80mph from 116 blocks, confidence 0.75
- radar scan finished
- log: [Pirate] next hour: Drizzle ending in 22 min, returning 21 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0057 0.0068 0.0081 0.0075 0.0069 0.0064 0.0059 0.0054 0.0050 0.0046 0.0043 0.0040 0.0037 0.0033 0.0030 0.0025 0.0020 0.0015 0.0011 0.0007 0.0005 0.0002 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 33°/78mph median of 6 x 20-min pairs (34°/81@1726b, 35°/81@1603b, 35°/73@1614b, 34°/62@1544b, 32°/81@1540b, 30°/75@1443b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":42278,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":12.962,"dir":280,"gustKmh":12.962,"src":"KAJR","distMi":7.959496767899916,"at":1798132692222,"lat":34.607286,"lon":-83.506403},"wind":[12.962,280],"cur":{"t":7.15,"feels":4.7186126945021005,"rh":76,"p":1008.5,"cloud":44,"gust":12.962,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":63.20368333333333,"modelFields":[],"at":1798132692223}},"hero":"Partly Cloudy | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 12:00 · model run time not provided","stormCount":5897,"version":"StormTracker v8.56"}
- scan dump a: 42278 pts
- log: [STcmp] {"T":"44.9°","FL":"40.5 °F","RH":"76%","DP":"37.8 °F","W":"8.1 mph","D":"W (280°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ 💧8% 62° 31° NWS "}
- log: [STal] {"AL":[],"BAR":"🌧️ Moderate rain heading your way from the SW (226°) at 72 mph. Strongest 31 dBZ. First cell center ETA ⏱️1h:23m:23s (~12:42 PM). Might want to grab "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":19,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4599 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":35,"inboundN":12,"directN":44,"directMax":35,"windows":"82-85m/25dBZ/1c 98-109m/29dBZ/6c 113-159m/35dBZ/37c"}

**Console errors (16)**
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
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (8)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51632834994 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
