# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-25T01:35:23.536Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.54bfe9`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":8013,"maxDbz":48,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":15.75,"dir":270,"gustKmh":15.75,"src":"KAJR","distMi":7.959496767899916,"at":1798162539499,"lat":34.607286,"lon":-83.506403},"wind":[15.75,270],"cur":{"t":2.05,"feels":-1.9985102054602857,"rh":65,"p":1014,"cloud":0,"gust":15.75,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":60.58355,"modelFields":[],"at":1798162539499}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 20:00 · model run time not provided","stormCount":2238,"version":"StormTracker v8.63"}`
- seconds to data: 23
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 45°/96mph · LLJ 112°/37 · downwind(LINE) 34°/182 · upwind 22°/89
- log: [LineMotion] rain itself (NEXRAD mosaic): 35°/73mph from 39 blocks, confidence 0.59
- radar scan finished
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] pairs disagree (101°/6, 43°/7, 61°/7, 87°/7, 64°/26, 3°/6); kept 35°/73 to match the rain itself
- log: [LineMotion] frames (NEXRAD mosaic): 35°/73mph median of 1 x 20-min pairs (35°/73@2727b)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":8013,"maxDbz":48,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":15.75,"dir":270,"gustKmh":15.75,"src":"KAJR","distMi":7.959496767899916,"at":1798162539499,"lat":34.607286,"lon":-83.506403},"wind":[15.75,270],"cur":{"t":2.05,"feels":-1.9985102054602857,"rh":65,"p":1014,"cloud":0,"gust":15.75,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":60.58355,"modelFields":[],"at":1798162539499}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 20:00 · model run time not provided","stormCount":2238,"version":"StormTracker v8.63"}
- scan dump a: 8013 pts
- log: [STcmp] {"T":"35.7°","FL":"28.4 °F","RH":"65%","DP":"25.2 °F","W":"9.8 mph","D":"W (270°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌤️ 💧0% 62° 32° NWS"}
- log: [STal] {"AL":["Special Weather Statement to 12-25T04:00"],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 676 cells further out: ⚪ 676 distant (48+ mi)."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":2,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4062 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51702740888 · ref claude/storm-tracker-lightning-api-ogdk1k @ 491edb02ba0097ec2660ed03e73c9dbf90eb022e
