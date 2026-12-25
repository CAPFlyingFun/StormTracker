# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-25T12:16:06.689Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.729eff`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":35,"maxDbz":42,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":16.668,"dir":265,"gustKmh":16.668,"src":"KAJR","distMi":7.959496767899916,"at":1798200985875,"lat":34.607286,"lon":-83.506403},"wind":[16.668,265],"cur":{"t":-2.4,"feels":-7.67874996291593,"rh":52,"p":1021.4,"cloud":0,"gust":16.668,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.431216666666664,"modelFields":[],"at":1798200985875}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-25 07:00 · model run time not provided","stormCount":16,"version":"StormTracker v8.65"}`
- seconds to data: 21
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] rain itself (NEXRAD mosaic): not measured (not used) · winds not loaded yet
- log: [LineMotion] frames: too little rain to measure (15/21 bins)
- log: [LineMotion] frames: too little rain to measure (8/12 bins)
- log: [LineMotion] frames: too little rain to measure (9/15 bins)
- log: [LineMotion] frames: too little rain to measure (6/8 bins)
- log: [LineMotion] frames: too little rain to measure (11/9 bins)
- log: [LineMotion] frames: too little rain to measure (6/6 bins)
- log: [Corfidi] mean 84°/56mph · LLJ 117°/41 · downwind(LINE) 68°/81 · upwind 38°/31
- log: [LineMotion] frames (NEXRAD mosaic): no clear movement (108°/2@112b, 267°/0@96b, 274°/2@93b, 63°/0@70b, 347°/0@59b, 312°/1@59b), not measured
- radar scan finished
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":35,"maxDbz":42,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":16.668,"dir":265,"gustKmh":16.668,"src":"KAJR","distMi":7.959496767899916,"at":1798200985875,"lat":34.607286,"lon":-83.506403},"wind":[16.668,265],"cur":{"t":-2.4,"feels":-7.67874996291593,"rh":52,"p":1021.4,"cloud":0,"gust":16.668,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.431216666666664,"modelFields":[],"at":1798200985875}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-25 07:00 · model run time not provided","stormCount":16,"version":"StormTracker v8.65"}
- scan dump a: 35 pts
- log: [STcmp] {"T":"27.7°","FL":"18.2 °F","RH":"52%","DP":"12.2 °F","W":"10.4 mph","D":"W (265°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/25 ☀️ 💧0% 39° 28° NWS "}
- log: [STal] {"AL":["Special Weather Statement to 12-25T09:00"],"BAR":"🟡 NWS: Special Weather Statement — in effect — ends in 1h:43m:16s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":17,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3297 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (12)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/climo/reports/261225_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/climo/reports/261225_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51783546312 · ref claude/storm-tracker-lightning-api-ogdk1k @ 9bd8f717a488acdb6afcf1196d3f918dc2f3776e
