# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T04:18:30.210Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.e09753`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":41030,"maxDbz":57,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🚨 1 inbound","inboundMax":44,"directMax":44,"sfcObs":{"kmh":9.182,"dir":105,"gustKmh":9.182,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798085928740,"lat":34.607286,"lon":-83.506403},"wind":[9.182,105],"cur":{"t":14.85,"feels":14.850000000000003,"rh":100,"p":1004.8,"cloud":100,"gust":9.182,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":43.8123,"modelFields":[],"at":1798085928740}},"hero":"Light Drizzle | Measured · KTOC+KAJR · 12 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 23:00 · model run time not provided","stormCount":11226,"version":"StormTracker v8.54"}`
- seconds to data: 26
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 44°/72mph · LLJ 9°/36 · downwind(LINE) 54°/117 · upwind 70°/47
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 12 min, returning 1 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0200 0.0226 0.0255 0.0192 0.0144 0.0108 0.0081 0.0061 0.0045 0.0034 0.0020 0.0008 0.0000 0.0004 0.0010 0.0017 0.0028 0.0034 0.0040 0.0048 0.0057 0.0068 0.0081 0.0080 0.0078 0.0077 0.0076 0.0075 0.0074 0.0073 0.0072 
- log: [LineMotion] rain itself (NEXRAD mosaic): 42°/56mph from 188 blocks, confidence 0.76
- log: [ltg] WarPulse (shared): 37 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 71°/18mph median of 6 x 20-min pairs (56°/12@4293b, 59°/21@4638b, 71°/19@4548b, 74°/20@4521b, 82°/14@4649b, 82°/16@4635b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":41030,"maxDbz":57,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🚨 1 inbound","inboundMax":44,"directMax":44,"sfcObs":{"kmh":9.182,"dir":105,"gustKmh":9.182,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798085928740,"lat":34.607286,"lon":-83.506403},"wind":[9.182,105],"cur":{"t":14.85,"feels":14.850000000000003,"rh":100,"p":1004.8,"cloud":100,"gust":9.182,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":43.8123,"modelFields":[],"at":1798085928740}},"hero":"Light Drizzle | Measured · KTOC+KAJR · 12 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 23:00 · model run time not provided","stormCount":11226,"version":"StormTracker v8.54"}
- scan dump a: 41030 pts
- log: [STcmp] {"T":"58.7°","FL":"58.7 °F","RH":"100%","DP":"58.7 °F","W":"5.7 mph","D":"ESE (105°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧60% 59° 46° NW"}
- log: [STal] {"AL":[],"BAR":"⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 7:00 PM – Tomorrow 6:00 AM (Slight)"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":29,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4171 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🚨 1 inbound","inboundMax":44,"inboundN":12,"directN":58,"directMax":44,"windows":"95-100m/28dBZ/2c 118-121m/25dBZ/1c 131-217m/44dBZ/55c"}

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

**Failed requests (8)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51507852306 · ref claude/storm-tracker-lightning-api-ogdk1k @ fc5e601fabfe2a2346a067f6937676a5e1a1df5f
