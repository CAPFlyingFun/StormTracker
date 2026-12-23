# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T07:17:43.421Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.8c7ca1`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":14733,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":18.568,"dir":75,"gustKmh":27.78,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798010282844,"lat":34.607286,"lon":-83.506403},"wind":[18.568,75],"cur":{"t":8.75,"feels":5.9638508553326295,"rh":97,"p":1015.65,"cloud":100,"gust":27.78,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":23.04735,"modelFields":[],"at":1798010282844}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 23 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 02:00 · model run time not provided","stormCount":4800,"version":"StormTracker v8.39"}`
- seconds to data: 21
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 27°/42mph · LLJ 345°/42 · downwind(LINE) 55°/60 · upwind 96°/30
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain starting in 3 min. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0002 0.0005 0.0007 0.0011 0.0015 0.0020 0.0025 0.0030 0.0033 0.0037 0.0038 0.0039 0.0041 0.0042 0.0044 0.0045 0.0047 0.0049 0.0051 0.0052 0.0051 0.0049 0.0047 0.0045 0.0044 0.0042 0.0041 0.0039 
- log: [LineMotion] frames (NEXRAD mosaic): 20°/34mph median of 6 x 20-min pairs (25°/35@2911b, 27°/36@2619b, 22°/31@2525b, 21°/33@2479b, 19°/34@2128b, 17°/35@1984b)
- log: [ltg] WarPulse (shared): 2 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":14733,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":18.568,"dir":75,"gustKmh":27.78,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798010282844,"lat":34.607286,"lon":-83.506403},"wind":[18.568,75],"cur":{"t":8.75,"feels":5.9638508553326295,"rh":97,"p":1015.65,"cloud":100,"gust":27.78,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":23.04735,"modelFields":[],"at":1798010282844}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 23 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 02:00 · model run time not provided","stormCount":4800,"version":"StormTracker v8.39"}
- scan dump a: 14733 pts
- log: [STcmp] {"T":"47.8°","FL":"42.7 °F","RH":"97%","DP":"46.9 °F","W":"11.5 mph","D":"ENE (75°)","G":"17.3 mph","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 63° 46° N"}
- sonar card text saved (3988 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KGVL+KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":45,"inboundN":12,"directN":72,"directMax":45,"windows":"56-59m/25dBZ/1c 171-215m/42dBZ/20c 223-289m/45dBZ/42c 292-305m/30dBZ/5c 307-319m/30dBZ/4c"}

**Console errors (15)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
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
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51274354865 · ref claude/storm-tracker-lightning-api-ogdk1k @ b1b21ecb3db10d9725164d397287dbaf0ad89f42
