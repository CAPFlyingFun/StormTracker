# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T18:15:53.084Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.d91a57`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":40958,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"⚠️ 1 inbound","inboundMax":46,"directMax":46,"sfcObs":{"kmh":11.108,"dir":25,"gustKmh":11.108,"src":"KAJR","distMi":7.959496767899916,"at":1798395370819,"lat":34.607286,"lon":-83.506403},"wind":[11.108,25],"cur":{"t":1.95,"feels":-1.2278238825502106,"rh":96,"p":1018,"cloud":100,"gust":11.108,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.169533333333334,"modelFields":[],"at":1798395370820}},"hero":"Overcast | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 13:00 · model run time not provided","stormCount":11078,"version":"StormTracker v8.72"}`
- seconds to data: 38
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/46mph · LLJ 74°/21 · downwind(LINE) 38°/74 · upwind 26°/29
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0134 0.0134 0.0134 0.0134 0.0134 0.0139 0.0144 0.0149 0.0154 0.0160 0.0166 0.0172 0.0178 0.0185 0.0192 0.0196 0.0200 0.0204 0.0209 0.0213 0.0218 0.0223 0.0228 0.0233 0.0238 0.0246 0.0255 0.0265 0.0275 0.0285 0.0295 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] rain itself (RainViewer): 41°/35mph from 241 blocks, confidence 0.78
- log: [LineMotion] frames (RainViewer): 43°/44mph median of 6 x 20-min pairs (41°/43@6430b, 45°/45@6359b, 42°/47@6303b, 43°/45@6175b, 44°/42@6253b, 49°/35@6307b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 1 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":40958,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"⚠️ 1 inbound","inboundMax":46,"directMax":46,"sfcObs":{"kmh":11.108,"dir":25,"gustKmh":11.108,"src":"KAJR","distMi":7.959496767899916,"at":1798395370819,"lat":34.607286,"lon":-83.506403},"wind":[11.108,25],"cur":{"t":1.95,"feels":-1.2278238825502106,"rh":96,"p":1018,"cloud":100,"gust":11.108,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.169533333333334,"modelFields":[],"at":1798395370820}},"hero":"Overcast | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 13:00 · model run time not provided","stormCount":11078,"version":"StormTracker v8.72"}
- scan dump a: 40958 pts
- log: [STcmp] {"T":"35.5°","FL":"29.8 °F","RH":"96%","DP":"34.5 °F","W":"6.9 mph","D":"NNE (25°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌦️ 💧50% 42° 31° NW"}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — in effect — ends in 5h:43m:06s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":27,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3958 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"⚠️ 1 inbound","inboundMax":46,"inboundN":12,"directN":30,"directMax":46,"windows":"1-4m/25dBZ/1c 6-9m/27dBZ/1c 11-20m/27dBZ/4c 22-25m/25dBZ/1c 27-30m/26dBZ/1c 37-40m/25dBZ/1c 43-82m/46dBZ/21c"}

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

**Failed requests (8)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-27T16:51:09Z&end=2026-12-27T18:16:09Z`
- `FAIL net::ERR_ABORTED https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/0/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPo`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52150903560 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
