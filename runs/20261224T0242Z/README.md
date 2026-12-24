# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T02:41:53.116Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.351cf3`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":57382,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":7.412000000000001,"dir":135,"gustKmh":7.412000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798080140118,"lat":34.607286,"lon":-83.506403},"wind":[7.412000000000001,135],"cur":{"t":15.1,"feels":15.100000000000001,"rh":99,"p":1005.2,"cloud":100,"gust":7.412000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":87.06513333333334,"modelFields":[],"at":1798080140118}},"hero":"Overcast | Measured · KAJR · 8 mi · 87 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 21:00 · model run time not provided","stormCount":9872,"version":"StormTracker v8.51"}`
- seconds to data: 33
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/71mph · LLJ 13°/29 · downwind(LINE) 54°/119 · upwind 65°/49
- log: [LineMotion] frames (NEXRAD mosaic): 67°/34mph median of 6 x 20-min pairs (72°/33@3316b, 77°/29@3704b, 75°/31@3846b, 62°/35@4001b, 57°/45@4088b, 60°/42@4192b)
- radar scan finished
- log: [Pirate] next hour: Light rain ending in 18 min, returning 21 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0161 0.0148 0.0136 0.0124 0.0114 0.0105 0.0096 0.0088 0.0081 0.0068 0.0057 0.0048 0.0040 0.0034 0.0028 0.0017 0.0010 0.0004 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [ltg] WarPulse (shared): 38 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":57382,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":7.412000000000001,"dir":135,"gustKmh":7.412000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798080140118,"lat":34.607286,"lon":-83.506403},"wind":[7.412000000000001,135],"cur":{"t":15.1,"feels":15.100000000000001,"rh":99,"p":1005.2,"cloud":100,"gust":7.412000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":87.06513333333334,"modelFields":[],"at":1798080140118}},"hero":"Overcast | Measured · KAJR · 8 mi · 87 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 21:00 · model run time not provided","stormCount":9872,"version":"StormTracker v8.51"}
- scan dump a: 57382 pts
- log: [STcmp] {"T":"59.2°","FL":"59.2 °F","RH":"99%","DP":"59.0 °F","W":"4.6 mph","D":"SE (135°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧60% 59° 46° NW"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"🌊 NWS: Flood Watch — in effect — ends in 15h:17m:19s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 7:00 PM – "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":14,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4213 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":30,"inboundN":9,"directN":9,"directMax":30,"windows":"4-20m/30dBZ/7c 180-183m/25dBZ/1c"}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51493714487 · ref claude/storm-tracker-lightning-api-ogdk1k @ 2508f8f8c161ab85eee387d600f4162a84a4b17b
