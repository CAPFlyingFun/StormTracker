# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T22:15:46.854Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.efb9fa`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":20138,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":27,"directMax":27,"sfcObs":{"kmh":2.772,"dir":20,"gustKmh":2.772,"src":"KAJR","distMi":7.959496767899916,"at":1798409769748,"lat":34.607286,"lon":-83.506403},"wind":[2.772,20],"cur":{"t":3.1500000000000004,"feels":3.150000000000001,"rh":92,"p":1016.3,"cloud":100,"gust":2.772,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.050983333333335,"modelFields":[],"at":1798409769749}},"hero":"Overcast | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 17:00 · model run time not provided","stormCount":5464,"version":"StormTracker v8.72"}`
- seconds to data: 25
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 98°/32mph · LLJ 125°/18 · downwind(LINE) 88°/48 · upwind 71°/18
- log: [Pirate] next hour: Drizzle ending in 34 min. · cache miss
- log: [Pirate] minutes in/h: 0.0034 0.0039 0.0045 0.0052 0.0061 0.0060 0.0059 0.0058 0.0057 0.0056 0.0056 0.0055 0.0054 0.0053 0.0052 0.0052 0.0052 0.0052 0.0052 0.0052 0.0052 0.0052 0.0052 0.0052 0.0052 0.0046 0.0040 0.0036 0.0031 0.0025 0.0017 
- log: [LineMotion] rain itself (NEXRAD mosaic): 90°/24mph from 52 blocks, confidence 0.72
- radar scan finished
- log: [LineMotion] only patchy rain left (52 blocks): 12°/14 mph is the area changing shape; using the rain itself
- log: [LineMotion] frames (NEXRAD mosaic): 90°/24mph (rain itself), pairs were median of 5 x 20-min pairs (12°/17@477b, 21°/11@596b, 11°/15@703b, 2°/14@1009b, 7°/7@1254b)
- log: [ltg] WarPulse (shared): 1 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":20138,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":27,"directMax":27,"sfcObs":{"kmh":2.772,"dir":20,"gustKmh":2.772,"src":"KAJR","distMi":7.959496767899916,"at":1798409769748,"lat":34.607286,"lon":-83.506403},"wind":[2.772,20],"cur":{"t":3.1500000000000004,"feels":3.150000000000001,"rh":92,"p":1016.3,"cloud":100,"gust":2.772,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.050983333333335,"modelFields":[],"at":1798409769749}},"hero":"Overcast | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 17:00 · model run time not provided","stormCount":5464,"version":"StormTracker v8.72"}
- scan dump a: 20138 pts
- log: [STcmp] {"T":"37.7°","FL":"37.7 °F","RH":"92%","DP":"35.6 °F","W":"1.7 mph","D":"NNE (20°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌫️ 💧9% 41° 32° NWS"}
- log: [STal] {"AL":[],"BAR":"🌦️ Light precipitation approaching — moderate rain inbound (35 dBZ max). First cell center ETA ⏱️5h:01m:26s (~9:18 PM). Nothing severe, but stay dry!"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":15,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4603 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":33,"inboundN":2,"directN":2,"directMax":33,"windows":"294-303m/33dBZ/2c"}

**Console errors (10)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (6)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52179730872 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
