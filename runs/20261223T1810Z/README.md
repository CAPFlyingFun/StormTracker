# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T18:09:03.162Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.55d78a`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":69901,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":10.190000000000001,"dir":90,"gustKmh":10.190000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798049368816,"lat":34.607286,"lon":-83.506403},"wind":[10.190000000000001,90],"cur":{"t":13.45,"feels":13.450000000000001,"rh":98,"p":1008.5,"cloud":100,"gust":10.190000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":54.2471,"modelFields":[],"at":1798049368816}},"hero":"Light Rain | Measured · KAJR · 8 mi · 54 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":11826,"version":"StormTracker v8.41"}`
- seconds to data: 31
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 30°/48mph · LLJ 24°/24 · downwind(LINE) 32°/73 · upwind 36°/24
- radar scan finished
- log: [Pirate] next hour: Light rain for the hour. · cache hit
- log: [Pirate] minutes in/h: 0.0134 0.0134 0.0134 0.0134 0.0134 0.0134 0.0134 0.0134 0.0134 0.0134 0.0134 0.0137 0.0140 0.0143 0.0146 0.0149 0.0152 0.0155 0.0159 0.0162 0.0166 0.0176 0.0186 0.0197 0.0209 0.0221 0.0234 0.0248 0.0263 0.0279 0.0295 
- log: [LineMotion] frames (NEXRAD mosaic): 43°/40mph median of 6 x 20-min pairs (44°/39@4271b, 42°/42@4394b, 42°/40@4483b, 39°/39@4773b, 52°/35@4966b, 85°/33@4977b)
- log: [ltg] WarPulse (shared): 28 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":69901,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":10.190000000000001,"dir":90,"gustKmh":10.190000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798049368816,"lat":34.607286,"lon":-83.506403},"wind":[10.190000000000001,90],"cur":{"t":13.45,"feels":13.450000000000001,"rh":98,"p":1008.5,"cloud":100,"gust":10.190000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":54.2471,"modelFields":[],"at":1798049368816}},"hero":"Light Rain | Measured · KAJR · 8 mi · 54 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":11826,"version":"StormTracker v8.41"}
- scan dump a: 69901 pts
- log: [STcmp] {"T":"56.2°","FL":"56.2 °F","RH":"98%","DP":"55.8 °F","W":"6.3 mph","D":"E (90°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 57° 46° N"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"🌊 NWS: Flood Watch — in effect — ends in 23h:50m:07s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 10:00 AM –"}
- sonar card text saved (4421 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":42,"inboundN":12,"directN":63,"directMax":42,"windows":"13-93m/35dBZ/40c 97-103m/30dBZ/2c 106-109m/25dBZ/1c 287-290m/25dBZ/1c 296-329m/42dBZ/19c"}

**Console errors (10)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (7)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51402858169 · ref claude/storm-tracker-lightning-api-ogdk1k @ b5a1ebc30cb0f91a04ee730a82e5e7f0598c3bf0
