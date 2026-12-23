# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T11:07:16.528Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.d34111`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":61822,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":4.63,"dir":40,"gustKmh":4.63,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798024059920,"lat":34.607286,"lon":-83.506403},"wind":[4.63,40],"cur":{"t":10.4,"feels":10.399999999999999,"rh":100,"p":1013,"cloud":100,"gust":4.63,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":32.5743,"modelFields":[],"at":1798024059920}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 33 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 06:00 · model run time not provided","stormCount":10973,"version":"StormTracker v8.39"}`
- seconds to data: 25
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 15°/48mph · LLJ 332°/50 · downwind(LINE) 46°/69 · upwind 87°/36
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.2119 0.2000 0.1888 0.1783 0.1822 0.1861 0.1902 0.1944 0.1986 0.2029 0.2074 0.2119 0.2165 0.2212 0.2150 0.2089 0.2029 0.1972 0.1916 0.1861 0.1809 0.1757 0.1707 0.1659 0.1612 0.1566 0.1522 0.1479 0.1437 0.1396 0.1356 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 26°/38mph median of 6 x 20-min pairs (43°/34@5534b, 35°/37@5203b, 27°/39@5270b, 24°/37@4901b, 21°/38@4867b, 21°/44@4340b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":61822,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":4.63,"dir":40,"gustKmh":4.63,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798024059920,"lat":34.607286,"lon":-83.506403},"wind":[4.63,40],"cur":{"t":10.4,"feels":10.399999999999999,"rh":100,"p":1013,"cloud":100,"gust":4.63,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":32.5743,"modelFields":[],"at":1798024059920}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 33 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 06:00 · model run time not provided","stormCount":10973,"version":"StormTracker v8.39"}
- scan dump a: 61822 pts
- log: [STcmp] {"T":"50.7°","FL":"50.7 °F","RH":"100%","DP":"50.7 °F","W":"2.9 mph","D":"NE (40°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 63° 46° N"}
- sonar card text saved (3807 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":42,"inboundN":12,"directN":72,"directMax":42,"windows":"0-92m/42dBZ/48c 102-105m/25dBZ/1c 185-238m/35dBZ/21c"}

**Console errors (13)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/2/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=*&returnGeometry=false&f=json' from origin 'https://capflyin`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/0/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=*&returnGeometry=false&f=json' from origin 'https://capflyin`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (7)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/2/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPo`
- `FAIL net::ERR_FAILED https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/0/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPo`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `404 https://www.spc.noaa.gov/climo/reports/261223_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51316882623 · ref claude/storm-tracker-lightning-api-ogdk1k @ b1b21ecb3db10d9725164d397287dbaf0ad89f42
