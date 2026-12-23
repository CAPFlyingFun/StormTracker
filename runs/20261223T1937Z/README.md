# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T19:35:55.396Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.41cd27`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":27943,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟢 5 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":11.188,"dir":40,"gustKmh":11.188,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798054576417,"lat":34.607286,"lon":-83.506403},"wind":[11.188,40],"cur":{"t":13.3,"feels":13.299999999999999,"rh":100,"p":1006.2,"cloud":100,"gust":11.188,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":61.18,"modelFields":[],"at":1798054576418}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 14:00 · model run time not provided","stormCount":9227,"version":"StormTracker v8.42"}`
- seconds to data: 43
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 34°/49mph · LLJ 15°/23 · downwind(LINE) 39°/76 · upwind 49°/28
- log: [Pirate] next hour: Light rain ending in 24 min. · cache miss
- log: [Pirate] minutes in/h: 0.0361 0.0343 0.0326 0.0310 0.0295 0.0273 0.0252 0.0233 0.0215 0.0199 0.0183 0.0170 0.0157 0.0145 0.0134 0.0107 0.0086 0.0068 0.0055 0.0044 0.0035 0.0026 0.0014 0.0006 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] frames (RainViewer): 42°/27mph median of 6 x 20-min pairs (71°/15@4028b, 47°/25@4009b, 53°/16@4114b, 37°/29@4356b, 35°/37@4633b, 36°/37@4691b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 105 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":27943,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟢 5 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":11.188,"dir":40,"gustKmh":11.188,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798054576417,"lat":34.607286,"lon":-83.506403},"wind":[11.188,40],"cur":{"t":13.3,"feels":13.299999999999999,"rh":100,"p":1006.2,"cloud":100,"gust":11.188,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":61.18,"modelFields":[],"at":1798054576418}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 14:00 · model run time not provided","stormCount":9227,"version":"StormTracker v8.42"}
- scan dump a: 27943 pts
- log: [STcmp] {"T":"55.9°","FL":"55.9 °F","RH":"100%","DP":"55.9 °F","W":"7.0 mph","D":"NE (40°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 58° 46° N"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"🌊 NWS: Flood Watch — in effect — ends in 22h:23m:03s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 10:00 AM –"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":60,"lastNewAlert":null,"scanEveryMin":5}
- sonar card text saved (4486 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🟢 5 inbound","inboundMax":35,"inboundN":5,"directN":5,"directMax":35,"windows":"0-7m/35dBZ/3c 12-15m/25dBZ/1c"}

**Console errors (7)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (6)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-23T18:11:10Z&end=2026-12-23T19:36:10Z`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51420477878 · ref claude/storm-tracker-lightning-api-ogdk1k @ 718b9c09ebd15a85107b1b6f2fa5cc2349005181
