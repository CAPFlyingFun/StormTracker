# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T10:06:39.374Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.b86408`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":20586,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":11.11,"dir":85,"gustKmh":14.816,"src":"KAJR","distMi":7.959496767899916,"at":1798020417110,"lat":34.607286,"lon":-83.506403},"wind":[11.11,85],"cur":{"t":10.2,"feels":10.2,"rh":99,"p":1013.6,"cloud":100,"gust":14.816,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":51.94611666666667,"modelFields":[],"at":1798020417110}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 52 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 05:00 · model run time not provided","stormCount":6991,"version":"StormTracker v8.39"}`
- seconds to data: 22
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 19°/49mph · LLJ 334°/48 · downwind(LINE) 47°/72 · upwind 85°/37
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.2327 0.2518 0.2726 0.2950 0.2765 0.2592 0.2429 0.2277 0.2134 0.2000 0.1875 0.1757 0.1647 0.1544 0.1555 0.1566 0.1578 0.1589 0.1600 0.1612 0.1624 0.1635 0.1647 0.1659 0.1589 0.1522 0.1457 0.1396 0.1337 0.1280 0.1226 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 24°/40mph median of 6 x 20-min pairs (26°/43@4417b, 26°/43@4262b, 24°/39@4053b, 20°/37@3954b, 24°/41@3710b, 23°/39@3465b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":20586,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":11.11,"dir":85,"gustKmh":14.816,"src":"KAJR","distMi":7.959496767899916,"at":1798020417110,"lat":34.607286,"lon":-83.506403},"wind":[11.11,85],"cur":{"t":10.2,"feels":10.2,"rh":99,"p":1013.6,"cloud":100,"gust":14.816,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":51.94611666666667,"modelFields":[],"at":1798020417110}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 52 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 05:00 · model run time not provided","stormCount":6991,"version":"StormTracker v8.39"}
- scan dump a: 20586 pts
- log: [STcmp] {"T":"50.4°","FL":"50.4 °F","RH":"99%","DP":"50.0 °F","W":"6.9 mph","D":"E (85°)","G":"9.2 mph","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 62° 46° N"}
- sonar card text saved (3820 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":42,"inboundN":12,"directN":99,"directMax":42,"windows":"0-150m/42dBZ/74c 162-165m/35dBZ/1c 227-256m/35dBZ/13c"}

**Console errors (15)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (11)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `404 https://www.spc.noaa.gov/climo/reports/261223_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51305268281 · ref claude/storm-tracker-lightning-api-ogdk1k @ b1b21ecb3db10d9725164d397287dbaf0ad89f42
