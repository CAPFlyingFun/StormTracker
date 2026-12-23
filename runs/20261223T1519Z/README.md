# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T15:18:03.655Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.1ebb9e`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":38579,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":6.476,"dir":50,"gustKmh":6.476,"src":"KAJR","distMi":7.959496767899916,"at":1798039108105,"lat":34.607286,"lon":-83.506403},"wind":[6.476,50],"cur":{"t":11.6,"feels":11.599999999999998,"rh":99,"p":1011.9,"cloud":100,"gust":6.476,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":63.25428333333333,"modelFields":[],"at":1798039108105}},"hero":"Overcast | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 10:00 · model run time not provided","stormCount":12715,"version":"StormTracker v8.40"}`
- seconds to data: 31
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] frames (NEXRAD mosaic): 34°/32mph median of 6 x 20-min pairs (34°/31@5194b, 38°/33@5180b, 34°/33@5083b, 34°/33@4988b, 29°/34@5007b, 36°/31@5064b)
- log: [Corfidi] mean 42°/46mph · LLJ 1°/31 · downwind(LINE) 59°/70 · upwind 85°/30
- radar scan finished
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0267 0.0261 0.0255 0.0257 0.0259 0.0261 0.0263 0.0265 0.0267 0.0269 0.0271 0.0273 0.0275 0.0291 0.0308 0.0326 0.0346 0.0366 0.0388 0.0411 0.0435 0.0461 0.0488 0.0510 0.0532 0.0556 0.0580 0.0606 0.0633 0.0660 0.0690 
- log: [ltg] WarPulse (shared): 2 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":38579,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":6.476,"dir":50,"gustKmh":6.476,"src":"KAJR","distMi":7.959496767899916,"at":1798039108105,"lat":34.607286,"lon":-83.506403},"wind":[6.476,50],"cur":{"t":11.6,"feels":11.599999999999998,"rh":99,"p":1011.9,"cloud":100,"gust":6.476,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":63.25428333333333,"modelFields":[],"at":1798039108105}},"hero":"Overcast | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 10:00 · model run time not provided","stormCount":12715,"version":"StormTracker v8.40"}
- scan dump a: 38579 pts
- log: [STcmp] {"T":"52.9°","FL":"52.9 °F","RH":"99%","DP":"52.7 °F","W":"4.0 mph","D":"NE (50°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 59° 46° N"}
- sonar card text saved (3599 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟢 12 inbound","inboundMax":35,"inboundN":12,"directN":119,"directMax":35,"windows":"11-21m/25dBZ/4c 23-26m/25dBZ/1c 29-164m/35dBZ/50c 170-209m/35dBZ/15c 211-218m/35dBZ/2c 220-241m/35dBZ/9c 243-251m/30dBZ/3c 253-309m/35dBZ/23c 318-328m/25dBZ/3c 341-344m/25dBZ/1c 346-349m/25dBZ/1c 352-362m/25dBZ/3c 364-367m/25dBZ/1c 369-380m/30dBZ/3c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (6)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51366687982 · ref claude/storm-tracker-lightning-api-ogdk1k @ e2e7a89b7f5cd863759421f346e93a9242cec7f2
