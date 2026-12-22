# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-22T19:03:05.879Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.71ebac`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":697,"maxDbz":42,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":11.118,"dir":100,"gustKmh":11.118,"src":"KAJR","distMi":7.959496767899916,"at":1797966214799,"lat":34.607286,"lon":-83.506403},"wind":[11.118,100],"cur":{"t":14.95,"feels":14.949999999999998,"rh":32,"p":1019.4,"cloud":0,"gust":11.118,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":48.41546666666667,"modelFields":[],"at":1797966214799}},"hero":"Clear | Measured · KAJR · 8 mi · 48 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 14:00 · model run time not provided","stormCount":247,"version":"StormTracker v8.36"}`
- seconds to data: 28
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- log: [LineMotion] frames: too little rain within 180 mi (0/47 bins)
- log: [LineMotion] frames: too little rain within 180 mi (0/12 bins)
- log: [LineMotion] frames: too little rain to measure (14/74 bins)
- log: [LineMotion] frames: too little rain to measure (7/47 bins)
- log: [LineMotion] frames: too little rain to measure (2/14 bins)
- log: [LineMotion] frames: too little rain to measure (0/7 bins)
- log: [LineMotion] frames: too little rain within 180 mi (15/169 bins)
- log: [LineMotion] frames: too little rain within 180 mi (15/88 bins)
- log: [LineMotion] frames: too little rain within 180 mi (11/15 bins)
- log: [LineMotion] frames: rain jumped 54→218 bins, pair skipped
- log: [LineMotion] frames: too little rain within 180 mi (13/11 bins)
- log: [LineMotion] frames: too little rain within 180 mi (6/7 bins)
- log: [LineMotion] frames: 0/6 pairs usable
- log: [Corfidi] mean 25°/28mph · LLJ 2°/21 · downwind(LINE) 38°/38 · upwind 68°/12
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":697,"maxDbz":42,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":11.118,"dir":100,"gustKmh":11.118,"src":"KAJR","distMi":7.959496767899916,"at":1797966214799,"lat":34.607286,"lon":-83.506403},"wind":[11.118,100],"cur":{"t":14.95,"feels":14.949999999999998,"rh":32,"p":1019.4,"cloud":0,"gust":11.118,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":48.41546666666667,"modelFields":[],"at":1797966214799}},"hero":"Clear | Measured · KAJR · 8 mi · 48 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 14:00 · model run time not provided","stormCount":247,"version":"StormTracker v8.36"}
- scan dump a: 697 pts
- log: [STcmp] {"temp":"58.9° →","FEELS LIKE":"58.9 °F →","HUMIDITY":"32% →","☁️ CLOUDS":"0% →","PRESSURE":"30.10 inHg →","PRECIP":"0.00 in →","🌡️ DEW PT":"29.3 °F →","☀️ UV INDEX":"3.4 ⤵","❄️ FREEZE LEVEL":"11,188 ft →","SPREAD":"29.6 °F","🌫️ F
- sonar card text saved (3389 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (16)**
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
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51143592716 · ref claude/storm-tracker-lightning-api-ogdk1k @ 53859f8995beeb08e9e37fd1c7f349e72b1b7844
