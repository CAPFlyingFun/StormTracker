# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T18:16:52.008Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.968c11`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":36708,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":10.190000000000001,"dir":90,"gustKmh":10.190000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798049835498,"lat":34.607286,"lon":-83.506403},"wind":[10.190000000000001,90],"cur":{"t":13.45,"feels":13.450000000000001,"rh":98,"p":1008.5,"cloud":100,"gust":10.190000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.167,"modelFields":[],"at":1798049835499}},"hero":"Light Rain | Measured · KAJR · 8 mi · 62 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":10174,"version":"StormTracker v8.41"}`
- seconds to data: 25
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 30°/48mph · LLJ 24°/24 · downwind(LINE) 32°/73 · upwind 36°/24
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0112 0.0116 0.0120 0.0124 0.0134 0.0144 0.0154 0.0166 0.0178 0.0192 0.0206 0.0221 0.0238 0.0255 0.0265 0.0275 0.0285 0.0295 0.0306 0.0317 0.0329 0.0341 0.0353 0.0366 0.0363 0.0361 0.0358 0.0356 0.0353 0.0351 0.0348 
- log: [ltg] WarPulse (shared): 31 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 42°/41mph median of 6 x 20-min pairs (44°/43@4163b, 44°/39@4271b, 42°/42@4394b, 42°/40@4483b, 39°/39@4773b, 52°/35@4966b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":36708,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":10.190000000000001,"dir":90,"gustKmh":10.190000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798049835498,"lat":34.607286,"lon":-83.506403},"wind":[10.190000000000001,90],"cur":{"t":13.45,"feels":13.450000000000001,"rh":98,"p":1008.5,"cloud":100,"gust":10.190000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.167,"modelFields":[],"at":1798049835499}},"hero":"Light Rain | Measured · KAJR · 8 mi · 62 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":10174,"version":"StormTracker v8.41"}
- scan dump a: 36708 pts
- log: [STcmp] {"T":"56.2°","FL":"56.2 °F","RH":"98%","DP":"55.8 °F","W":"6.3 mph","D":"E (90°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 57° 46° N"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"⚠️ NWS: Flood Watch in effect│🌧️ 12 rain areas moving toward you (35 dBZ). ETA ⏱️10m:32s (~12:28 PM). · 🟡 220 near-miss (6-12 mi) · 🔵 1603 tracking"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":120,"lastNewAlert":null,"scanEveryMin":10}
- sonar card text saved (4378 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟢 12 inbound","inboundMax":35,"inboundN":12,"directN":49,"directMax":35,"windows":"8-92m/35dBZ/38c 303-328m/35dBZ/11c"}

**Console errors (10)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (6)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51404496836 · ref claude/storm-tracker-lightning-api-ogdk1k @ d318f4dc7a4bf64d34dc8e4b1fa9515ab82ba8a8
