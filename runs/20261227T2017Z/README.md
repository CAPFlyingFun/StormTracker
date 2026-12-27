# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T20:16:07.130Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.41fb1d`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":79638,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":38,"directMax":38,"sfcObs":{"kmh":12.962,"dir":40,"gustKmh":12.962,"src":"KAJR","distMi":7.959496767899916,"at":1798402583799,"lat":34.607286,"lon":-83.506403},"wind":[12.962,40],"cur":{"t":2.25,"feels":-1.2515354611976528,"rh":95,"p":1016.3,"cloud":100,"gust":12.962,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":81.29611666666666,"modelFields":[],"at":1798402583799}},"hero":"Overcast | Measured · KAJR · 8 mi · 81 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 15:00 · model run time not provided","stormCount":10693,"version":"StormTracker v8.72"}`
- seconds to data: 45
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 61°/39mph · LLJ 94°/11 · downwind(LINE) 56°/69 · upwind 49°/30
- log: [Pirate] next hour: Drizzle ending in 4 min. · cache miss
- log: [Pirate] minutes in/h: 0.0012 0.0008 0.0005 0.0002 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] rain itself (RainViewer): 47°/31mph from 162 blocks, confidence 0.76
- log: [LineMotion] frames (RainViewer): 74°/25mph median of 6 x 20-min pairs (80°/16@4031b, 73°/25@4353b, 63°/27@4610b, 62°/26@4896b, 79°/25@5112b, 75°/25@5396b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":79638,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":38,"directMax":38,"sfcObs":{"kmh":12.962,"dir":40,"gustKmh":12.962,"src":"KAJR","distMi":7.959496767899916,"at":1798402583799,"lat":34.607286,"lon":-83.506403},"wind":[12.962,40],"cur":{"t":2.25,"feels":-1.2515354611976528,"rh":95,"p":1016.3,"cloud":100,"gust":12.962,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":81.29611666666666,"modelFields":[],"at":1798402583799}},"hero":"Overcast | Measured · KAJR · 8 mi · 81 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 15:00 · model run time not provided","stormCount":10693,"version":"StormTracker v8.72"}
- scan dump a: 79638 pts
- log: [STcmp] {"T":"36.0°","FL":"29.7 °F","RH":"95%","DP":"34.7 °F","W":"8.1 mph","D":"NE (40°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌫️ 💧11% 41° 32° NW"}
- log: [STal] {"AL":[],"BAR":"🌦️ Light precipitation approaching — moderate rain inbound (38 dBZ max). First cell center ETA ⏱️2h:25m:18s (~4:42 PM). Nothing severe, but stay dry!"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":24,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3636 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":38,"inboundN":3,"directN":3,"directMax":38,"windows":"142-148m/38dBZ/1c 162-170m/36dBZ/2c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (7)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-27T18:51:17Z&end=2026-12-27T20:16:17Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52165459851 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
