# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T23:39:07.816Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.fdf129`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":27774,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟡 1 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":12.088000000000001,"dir":10,"gustKmh":12.088000000000001,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798069168435,"lat":34.607286,"lon":-83.506403},"wind":[12.088000000000001,10],"cur":{"t":14,"feels":14.000000000000002,"rh":100,"p":1004.5,"cloud":100,"gust":12.088000000000001,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":64.47386666666667,"modelFields":[],"at":1798069168435}},"hero":"Light Rain | Measured · KTOC+KAJR · 12 mi · 64 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 18:00 · model run time not provided","stormCount":9083,"version":"StormTracker v8.49"}`
- seconds to data: 23
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 48°/60mph · LLJ 0°/28 · downwind(LINE) 60°/104 · upwind 75°/46
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0065 0.0065 0.0075 0.0086 0.0098 0.0112 0.0129 0.0148 0.0170 0.0194 0.0223 0.0255 0.0267 0.0279 0.0291 0.0304 0.0317 0.0331 0.0346 0.0361 0.0377 0.0393 0.0393 0.0393 0.0393 0.0393 0.0393 0.0393 0.0393 0.0393 0.0393 
- log: [ltg] WarPulse (shared): 127 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 60°/44mph median of 6 x 20-min pairs (87°/21@4301b, 61°/44@4483b, 61°/44@4599b, 60°/48@4320b, 59°/46@4460b, 60°/45@4354b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":27774,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟡 1 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":12.088000000000001,"dir":10,"gustKmh":12.088000000000001,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798069168435,"lat":34.607286,"lon":-83.506403},"wind":[12.088000000000001,10],"cur":{"t":14,"feels":14.000000000000002,"rh":100,"p":1004.5,"cloud":100,"gust":12.088000000000001,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":64.47386666666667,"modelFields":[],"at":1798069168435}},"hero":"Light Rain | Measured · KTOC+KAJR · 12 mi · 64 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 18:00 · model run time not provided","stormCount":9083,"version":"StormTracker v8.49"}
- scan dump a: 27774 pts
- log: [STcmp] {"T":"57.2°","FL":"57.2 °F","RH":"100%","DP":"57.2 °F","W":"7.5 mph","D":"N (10°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧80% 57° 46° NW"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"🌊 NWS: Flood Watch — in effect — ends in 18h:20m:10s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 10:00 AM –"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":24,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3965 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🟡 1 inbound","inboundMax":42,"inboundN":12,"directN":48,"directMax":42,"windows":"18-21m/30dBZ/1c 26-29m/30dBZ/1c 39-42m/25dBZ/1c 45-48m/25dBZ/1c 50-58m/25dBZ/3c 150-173m/42dBZ/11c 198-251m/35dBZ/28c 253-260m/25dBZ/2c"}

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
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51465365100 · ref claude/storm-tracker-lightning-api-ogdk1k @ f1e4a951bb601b3724c6d18fccb03c1cee63fa1b
