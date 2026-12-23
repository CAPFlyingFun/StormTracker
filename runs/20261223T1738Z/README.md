# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T17:36:49.220Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.e44b9c`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":74680,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":11.120000000000001,"dir":95,"gustKmh":11.120000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798047433368,"lat":34.607286,"lon":-83.506403},"wind":[11.120000000000001,95],"cur":{"t":13.15,"feels":13.15,"rh":99,"p":1009.2,"cloud":100,"gust":11.120000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":42.02301666666666,"modelFields":[],"at":1798047433368}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 42 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 12:00 · model run time not provided","stormCount":12362,"version":"StormTracker v8.41"}`
- seconds to data: 32
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 29°/48mph · LLJ 10°/29 · downwind(LINE) 36°/70 · upwind 53°/23
- log: [LineMotion] frames (NEXRAD mosaic): 52°/35mph median of 5 x 20-min pairs (39°/39@4773b, 52°/35@4966b, 85°/33@4977b, 83°/30@5059b, 42°/33@5212b)
- radar scan finished
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0624 0.0633 0.0642 0.0651 0.0710 0.0774 0.0844 0.0920 0.1003 0.1093 0.1192 0.1299 0.1416 0.1544 0.1578 0.1612 0.1647 0.1683 0.1720 0.1757 0.1796 0.1835 0.1875 0.1916 0.1757 0.1612 0.1479 0.1356 0.1244 0.1141 0.1047 
- log: [ltg] WarPulse (shared): 36 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":74680,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":11.120000000000001,"dir":95,"gustKmh":11.120000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798047433368,"lat":34.607286,"lon":-83.506403},"wind":[11.120000000000001,95],"cur":{"t":13.15,"feels":13.15,"rh":99,"p":1009.2,"cloud":100,"gust":11.120000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":42.02301666666666,"modelFields":[],"at":1798047433368}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 42 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 12:00 · model run time not provided","stormCount":12362,"version":"StormTracker v8.41"}
- scan dump a: 74680 pts
- log: [STcmp] {"T":"55.7°","FL":"55.7 °F","RH":"99%","DP":"55.4 °F","W":"6.9 mph","D":"E (95°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 57° 46° N"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"🌊 NWS: Flood Watch — in effect — ends in 24h:22m:17s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 10:00 AM –"}
- sonar card text saved (4445 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":45,"inboundN":12,"directN":141,"directMax":45,"windows":"0-136m/42dBZ/67c 138-144m/25dBZ/2c 148-151m/25dBZ/1c 155-158m/25dBZ/1c 166-183m/35dBZ/8c 185-215m/30dBZ/12c 219-258m/42dBZ/18c 277-300m/42dBZ/12c 308-339m/45dBZ/19c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (4)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51396277516 · ref claude/storm-tracker-lightning-api-ogdk1k @ 67990181070ea2947a4019107ae08e2ade63d107
