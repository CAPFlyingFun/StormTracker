# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-21T12:00:41.664Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.977831`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":99,"maxDbz":42,"radarSource":"nexrad","wxSource":"AWC·KGVL [GFS+HRRR]","pill":"🟢 1 inbound","inboundMax":25,"directMax":25,"sfcObs":{"kmh":7.408,"dir":300,"gustKmh":7.408,"src":"KGVL","distMi":29.6193316837467,"at":1797854493602,"lat":34.607286,"lon":-83.506403},"wind":[7.408,300],"cur":{"t":3.9,"feels":2.02535051203676,"rh":67,"p":1018.7,"cloud":0,"gust":7.408,"obs":{"src":"KGVL","distMi":29.6193316837467,"ageMin":6.287966666666667,"modelFields":[],"at":1797854493602}},"hero":"Clear | Measured · KGVL · 30 mi · 6 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 07:00 · model run time not provided","stormCount":38,"version":"StormTracker v8.32"}`
- seconds to data: 33
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- log: [LineMotion] frames: too little rain to measure (7/6 bins)
- log: [LineMotion] frames: too little rain to measure (14/8 bins)
- log: [LineMotion] frames: too little rain to measure (12/7 bins)
- log: [LineMotion] frames: too little rain to measure (12/14 bins)
- log: [LineMotion] frames: too little rain to measure (8/12 bins)
- log: [LineMotion] frames: too little rain to measure (9/12 bins)
- log: [LineMotion] frames (NEXRAD mosaic): no clear movement (17°/0@1641b, 61°/1@1516b, 60°/0@1771b, 255°/0@1589b), not measured
- log: [Corfidi] mean 104°/39mph · LLJ 99°/14 · downwind(LINE) 105°/64 · upwind 107°/25
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: Clear for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LINE] warning motions unavailable: signal timed out
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":99,"maxDbz":42,"radarSource":"nexrad","wxSource":"AWC·KGVL [GFS+HRRR]","pill":"🟢 1 inbound","inboundMax":25,"directMax":25,"sfcObs":{"kmh":7.408,"dir":300,"gustKmh":7.408,"src":"KGVL","distMi":29.6193316837467,"at":1797854493602,"lat":34.607286,"lon":-83.506403},"wind":[7.408,300],"cur":{"t":3.9,"feels":2.02535051203676,"rh":67,"p":1018.7,"cloud":0,"gust":7.408,"obs":{"src":"KGVL","distMi":29.6193316837467,"ageMin":6.287966666666667,"modelFields":[],"at":1797854493602}},"hero":"Clear | Measured · KGVL · 30 mi · 6 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 07:00 · model run time not provided","stormCount":38,"version":"StormTracker v8.32"}
- scan dump a: 99 pts
- sonar card text saved (3366 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"AWC·KGVL [GFS+HRRR]","obs":true,"sfc":"KGVL"}
- storms tab: {"pill":"🟢 1 inbound","inboundMax":25,"inboundN":1,"directN":1,"directMax":25,"windows":"43-46m/25dBZ/1c"}

**Console errors (25)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://api.weather.gov/gridpoints/GSP/25,28' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.weather.gov/gridpoints/GSP/25,28/forecast' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.weather.gov/gridpoints/GSP/25,28/forecast' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.weather.gov/gridpoints/GSP/25,28' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://api.weather.gov/stations/KGVL/observations/latest' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (22)**
- `FAIL net::ERR_FAILED https://api.weather.gov/gridpoints/GSP/25,28`
- `FAIL net::ERR_FAILED https://api.weather.gov/gridpoints/GSP/25,28/forecast`
- `FAIL net::ERR_FAILED https://api.weather.gov/gridpoints/GSP/25,28/forecast`
- `FAIL net::ERR_FAILED https://api.weather.gov/gridpoints/GSP/25,28`
- `FAIL net::ERR_ABORTED https://api.weather.gov/products/types/AFD/locations/GSP`
- `FAIL net::ERR_ABORTED https://api.weather.gov/stations/KAJR/observations/latest`
- `FAIL net::ERR_ABORTED https://api.weather.gov/alerts/active?point=34.6073,-83.5064`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `404 https://www.spc.noaa.gov/climo/reports/261221_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://api.weather.gov/alerts/active?event=Severe%20Thunderstorm%20Warning%2CTornado%20Warning%2CSpecial%20Marine%20Warning%2CSpecial%20Weather%20Statement`
- `FAIL net::ERR_ABORTED https://api.weather.gov/stations/KTOC/observations/latest`
- `FAIL net::ERR_ABORTED https://api.weather.gov/stations/K18A/observations/latest`
- `FAIL net::ERR_FAILED https://api.weather.gov/stations/KGVL/observations/latest`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50795835393 · ref claude/storm-tracker-lightning-api-ogdk1k @ fbc953ef773a69c748a9cb5adf3d86ebc1315562
