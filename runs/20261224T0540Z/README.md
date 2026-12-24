# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T05:38:43.214Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.dd9473`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":80762,"maxDbz":61,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":9.256,"dir":165,"gustKmh":9.256,"src":"KAJR","distMi":7.959496767899916,"at":1798090733659,"lat":34.607286,"lon":-83.506403},"wind":[9.256,165],"cur":{"t":16,"feels":16,"rh":100,"p":1004.5,"cloud":100,"gust":9.256,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":63.89378333333333,"modelFields":[],"at":1798090733660}},"hero":"Heavy Rain | Measured · KAJR · 8 mi · 64 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 00:00 · model run time not provided","stormCount":10970,"version":"StormTracker v8.55"}`
- seconds to data: 43
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 47°/78mph · LLJ 28°/42 · downwind(LINE) 53°/117 · upwind 66°/41
- log: [Pirate] next hour: Light rain ending in 2 min, returning 11 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0023 0.0008 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0002 0.0005 0.0007 0.0011 0.0015 0.0020 0.0025 0.0030 0.0033 0.0037 0.0044 0.0052 0.0063 0.0075 0.0090 0.0108 0.0129 0.0154 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] rain itself (RainViewer): 43°/66mph from 290 blocks, confidence 0.87
- log: [LineMotion] frames (RainViewer): 45°/54mph median of 6 x 20-min pairs (43°/62@4386b, 45°/58@4329b, 43°/59@4444b, 45°/51@4354b, 48°/6@4107b, 65°/8@4076b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 46 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":80762,"maxDbz":61,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":9.256,"dir":165,"gustKmh":9.256,"src":"KAJR","distMi":7.959496767899916,"at":1798090733659,"lat":34.607286,"lon":-83.506403},"wind":[9.256,165],"cur":{"t":16,"feels":16,"rh":100,"p":1004.5,"cloud":100,"gust":9.256,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":63.89378333333333,"modelFields":[],"at":1798090733660}},"hero":"Heavy Rain | Measured · KAJR · 8 mi · 64 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 00:00 · model run time not provided","stormCount":10970,"version":"StormTracker v8.55"}
- scan dump a: 80762 pts
- log: [STcmp] {"T":"60.8°","FL":"60.8 °F","RH":"100%","DP":"60.8 °F","W":"5.8 mph","D":"SSE (165°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌦️ 💧60% 61° 31° NW"}
- log: [STal] {"AL":[],"BAR":"⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 7:00 PM – Tomorrow 6:00 AM (Slight)"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":29,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4323 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":35,"inboundN":12,"directN":34,"directMax":35,"windows":"32-51m/35dBZ/12c 58-61m/32dBZ/1c 63-86m/34dBZ/12c 112-125m/30dBZ/5c 127-135m/28dBZ/4c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (8)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-24T04:13:53Z&end=2026-12-24T05:38:53Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-24T04:19:19Z&end=2026-12-24T05:39:19Z`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51519418756 · ref claude/storm-tracker-lightning-api-ogdk1k @ d51dc65b63334bbe586a621c5dbe8999db58e4d8
