# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T18:57:03.657Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.347bab`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":28585,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":5.562,"dir":40,"gustKmh":5.562,"src":"KAJR","distMi":7.959496767899916,"at":1798052241523,"lat":34.607286,"lon":-83.506403},"wind":[5.562,40],"cur":{"t":13.75,"feels":13.75,"rh":99,"p":1008.2,"cloud":100,"gust":5.562,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":42.358666666666664,"modelFields":[],"at":1798052241523}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KAJR · 8 mi · 43 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":9492,"version":"StormTracker v8.41"}`
- seconds to data: 44
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 27°/47mph · LLJ 12°/24 · downwind(LINE) 32°/72 · upwind 41°/25
- log: [Pirate] next hour: Rain ending in 43 min. · cache miss
- log: [Pirate] minutes in/h: 0.1783 0.1916 0.2059 0.2212 0.1972 0.1757 0.1566 0.1396 0.1244 0.1109 0.0988 0.0881 0.0785 0.0700 0.0741 0.0785 0.0831 0.0881 0.0933 0.0988 0.1047 0.1109 0.1174 0.1244 0.1010 0.0820 0.0665 0.0540 0.0438 0.0356 0.0289 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] frames (RainViewer): 37°/38mph median of 6 x 20-min pairs (35°/37@4633b, 36°/37@4691b, 35°/39@5033b, 38°/39@5166b, 41°/37@5528b, 38°/43@5540b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 23 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":28585,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":5.562,"dir":40,"gustKmh":5.562,"src":"KAJR","distMi":7.959496767899916,"at":1798052241523,"lat":34.607286,"lon":-83.506403},"wind":[5.562,40],"cur":{"t":13.75,"feels":13.75,"rh":99,"p":1008.2,"cloud":100,"gust":5.562,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":42.358666666666664,"modelFields":[],"at":1798052241523}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KAJR · 8 mi · 43 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":9492,"version":"StormTracker v8.41"}
- scan dump a: 28585 pts
- log: [STcmp] {"T":"56.8°","FL":"56.8 °F","RH":"99%","DP":"56.5 °F","W":"3.5 mph","D":"NE (40°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 58° 46° N"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"⚠️ Strong storm (45 dBZ) 4 mi S of you, passing near you at 32 mph. Possible ETA ~1:04 PM. Use caution.│🌊 NWS: Flood Watch — in effect — ends in 23h:"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":13,"lastNewAlert":null,"scanEveryMin":5}
- sonar card text saved (4511 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":45,"inboundN":12,"directN":45,"directMax":45,"windows":"0-49m/45dBZ/29c 300-303m/25dBZ/1c 335-366m/35dBZ/13c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (8)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-23T17:32:21Z&end=2026-12-23T18:57:21Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-23T17:37:47Z&end=2026-12-23T18:57:47Z`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51412637241 · ref claude/storm-tracker-lightning-api-ogdk1k @ 718b9c09ebd15a85107b1b6f2fa5cc2349005181
