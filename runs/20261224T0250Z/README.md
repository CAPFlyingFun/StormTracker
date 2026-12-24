# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T02:49:30.688Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.351cf3`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":91708,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":3.704,"dir":70,"gustKmh":3.704,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798080582082,"lat":34.607286,"lon":-83.506403},"wind":[3.704,70],"cur":{"t":14.6,"feels":14.600000000000001,"rh":100,"p":1005.2,"cloud":100,"gust":3.704,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":34.68463333333333,"modelFields":[],"at":1798080582082}},"hero":"Light–moderate rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 35 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 21:00 · model run time not provided","stormCount":12986,"version":"StormTracker v8.52"}`
- seconds to data: 33
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/71mph · LLJ 13°/29 · downwind(LINE) 54°/119 · upwind 65°/49
- log: [Pirate] next hour: Light rain ending in 18 min, returning 21 min later. · cache hit
- log: [Pirate] minutes in/h: 0.0161 0.0148 0.0136 0.0124 0.0114 0.0105 0.0096 0.0088 0.0081 0.0068 0.0057 0.0048 0.0040 0.0034 0.0028 0.0017 0.0010 0.0004 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 74°/20mph median of 5 x 20-min pairs (74°/20@5343b, 83°/14@5473b, 73°/19@5905b, 57°/26@6075b, 67°/33@6359b)
- startup screen gone
- log: [ltg] WarPulse (shared): 21 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":91708,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":3.704,"dir":70,"gustKmh":3.704,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798080582082,"lat":34.607286,"lon":-83.506403},"wind":[3.704,70],"cur":{"t":14.6,"feels":14.600000000000001,"rh":100,"p":1005.2,"cloud":100,"gust":3.704,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":34.68463333333333,"modelFields":[],"at":1798080582082}},"hero":"Light–moderate rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 35 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 21:00 · model run time not provided","stormCount":12986,"version":"StormTracker v8.52"}
- scan dump a: 91708 pts
- log: [STcmp] {"T":"58.3°","FL":"58.3 °F","RH":"100%","DP":"58.3 °F","W":"2.3 mph","D":"ENE (70°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧60% 58° 46° NW"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"🌊 NWS: Flood Watch — in effect — ends in 15h:09m:37s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 7:00 PM – "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":27,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4465 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":30,"inboundN":6,"directN":6,"directMax":30,"windows":"0-2m/29dBZ/1c 4-7m/30dBZ/1c 38-41m/27dBZ/1c 167-170m/26dBZ/1c 172-177m/28dBZ/2c"}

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

**Failed requests (6)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51494831213 · ref claude/storm-tracker-lightning-api-ogdk1k @ 1979c271c262d41c529ee57d36dcb8ec59afb4db
