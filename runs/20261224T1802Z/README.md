# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T18:00:37.967Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.8267dd`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":19338,"maxDbz":51,"radarSource":"nexrad","wxSource":"NWS·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":32,"directMax":32,"sfcObs":{"kmh":14.832,"dir":280,"gustKmh":14.832,"src":"KAJR","distMi":7.959496767899916,"at":1798135280549,"lat":34.607286,"lon":-83.506403},"wind":[14.832,280],"cur":{"t":8.1,"feels":5.608325749108067,"rh":66,"p":1008.3,"cloud":0,"gust":14.832,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":46.279916666666665,"modelFields":["presMb"],"at":1798135280550}},"hero":"Clear | Measured · KAJR · 8 mi · 46 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-24 13:00 · model run time not provided","stormCount":5058,"version":"StormTracker v8.56"}`
- seconds to data: 40
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 44°/98mph · LLJ 83°/34 · downwind(LINE) 37°/171 · upwind 28°/75
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0174 0.0171 0.0167 0.0164 0.0160 0.0157 0.0153 0.0150 0.0147 0.0144 0.0146 0.0148 0.0150 0.0152 0.0154 0.0157 0.0159 0.0161 0.0164 0.0166 0.0166 0.0166 0.0166 0.0166 0.0166 0.0166 0.0166 0.0166 0.0166 0.0166 0.0182 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] rain itself (RainViewer): 37°/80mph from 123 blocks, confidence 0.8
- log: [LineMotion] frames (RainViewer): 31°/74mph median of 6 x 20-min pairs (31°/79@1723b, 18°/59@1722b, 19°/62@1723b, 32°/68@1686b, 36°/90@1675b, 34°/82@1534b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":19338,"maxDbz":51,"radarSource":"nexrad","wxSource":"NWS·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":32,"directMax":32,"sfcObs":{"kmh":14.832,"dir":280,"gustKmh":14.832,"src":"KAJR","distMi":7.959496767899916,"at":1798135280549,"lat":34.607286,"lon":-83.506403},"wind":[14.832,280],"cur":{"t":8.1,"feels":5.608325749108067,"rh":66,"p":1008.3,"cloud":0,"gust":14.832,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":46.279916666666665,"modelFields":["presMb"],"at":1798135280550}},"hero":"Clear | Measured · KAJR · 8 mi · 46 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-24 13:00 · model run time not provided","stormCount":5058,"version":"StormTracker v8.56"}
- scan dump a: 19338 pts
- log: [STcmp] {"T":"46.6°","FL":"42.1 °F","RH":"66%","DP":"35.8 °F","W":"9.2 mph","D":"W (280°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ 💧8% 62° 31° NWS "}
- log: [STal] {"AL":[],"BAR":"🌦️ Light precipitation approaching — moderate rain inbound (32 dBZ max). ETA ⏱️33m:28s (~12:35 PM). Nothing severe, but stay dry! 💧 · 🟡 310 near-mi"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":6,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4295 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":32,"inboundN":12,"directN":83,"directMax":32,"windows":"0-2m/25dBZ/1c 15-18m/25dBZ/1c 22-121m/32dBZ/70c 132-157m/29dBZ/11c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (9)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-24T16:36:10Z&end=2026-12-24T18:01:10Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-24T17:42:01Z&end=2026-12-24T18:02:01Z`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51639454835 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
