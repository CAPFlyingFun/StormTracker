# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T15:42:24.879Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.f1486c`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":80065,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":3.78,"dir":5,"gustKmh":3.78,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798040557569,"lat":34.607286,"lon":-83.506403},"wind":[3.78,5],"cur":{"t":11.45,"feels":11.45,"rh":100,"p":1010.6,"cloud":100,"gust":3.78,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":47.6214,"modelFields":[],"at":1798040557569}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 48 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 10:00 · model run time not provided","stormCount":13638,"version":"StormTracker v8.40"}`
- seconds to data: 47
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 42°/46mph · LLJ 1°/31 · downwind(LINE) 59°/70 · upwind 85°/30
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0291 0.0289 0.0287 0.0285 0.0283 0.0281 0.0279 0.0277 0.0275 0.0281 0.0287 0.0293 0.0299 0.0306 0.0313 0.0319 0.0326 0.0333 0.0341 0.0353 0.0366 0.0380 0.0393 0.0408 0.0423 0.0438 0.0454 0.0471 0.0488 0.0485 0.0481 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] frames (RainViewer): 34°/32mph median of 6 x 20-min pairs (40°/32@6810b, 32°/29@6917b, 32°/33@6719b, 33°/34@6691b, 35°/31@6682b, 32°/34@6799b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 17 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":80065,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":3.78,"dir":5,"gustKmh":3.78,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798040557569,"lat":34.607286,"lon":-83.506403},"wind":[3.78,5],"cur":{"t":11.45,"feels":11.45,"rh":100,"p":1010.6,"cloud":100,"gust":3.78,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":47.6214,"modelFields":[],"at":1798040557569}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 48 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 10:00 · model run time not provided","stormCount":13638,"version":"StormTracker v8.40"}
- scan dump a: 80065 pts
- log: [STcmp] {"T":"52.6°","FL":"52.6 °F","RH":"100%","DP":"52.6 °F","W":"2.3 mph","D":"N (5°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 59° 46° N"}
- sonar card text saved (3916 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🟢 12 inbound","inboundMax":35,"inboundN":12,"directN":113,"directMax":35,"windows":"26-29m/25dBZ/1c 31-45m/25dBZ/5c 49-122m/35dBZ/24c 126-147m/30dBZ/6c 149-152m/30dBZ/2c 155-164m/30dBZ/3c 166-266m/35dBZ/38c 277-286m/30dBZ/3c 289-316m/35dBZ/10c 321-324m/25dBZ/1c 328-331m/25dBZ/1c 333-383m/30dBZ/19c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (6)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-23T14:17:36Z&end=2026-12-23T15:42:36Z`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51371944022 · ref claude/storm-tracker-lightning-api-ogdk1k @ e2e7a89b7f5cd863759421f346e93a9242cec7f2
