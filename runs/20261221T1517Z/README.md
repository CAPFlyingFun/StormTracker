# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-21T15:17:03.875Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.4bf4a9`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":15,"maxDbz":35,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":4.68,"dir":320,"gustKmh":4.68,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1797866251664,"lat":34.607286,"lon":-83.506403},"wind":[4.68,320],"cur":{"t":7.7,"feels":7.699999999999999,"rh":47,"p":1019.4,"cloud":0,"gust":4.68,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":62.253283333333336,"modelFields":[],"at":1797866251664}},"hero":"Clear | Measured · KTOC+KAJR · 12 mi · 62 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 10:00 · model run time not provided","stormCount":5,"version":"StormTracker v8.32"}`
- seconds to data: 33
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- log: [LineMotion] frames: too little rain to measure (10/3 bins)
- log: [LineMotion] frames: too little rain to measure (8/2 bins)
- log: [LineMotion] frames: too little rain to measure (2/10 bins)
- log: [LineMotion] frames: too little rain to measure (7/8 bins)
- log: [LineMotion] frames: too little rain to measure (8/2 bins)
- log: [LineMotion] frames: too little rain to measure (6/7 bins)
- log: [LineMotion] frames: rain jumped 1389→81 bins, pair skipped
- log: [LineMotion] frames: rain jumped 1303→115 bins, pair skipped
- log: [LineMotion] frames: 0/6 pairs usable
- log: [Corfidi] mean 109°/38mph · LLJ 95°/12 · downwind(LINE) 111°/63 · upwind 115°/26
- log: [Pirate] next hour: Clear for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":15,"maxDbz":35,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":4.68,"dir":320,"gustKmh":4.68,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1797866251664,"lat":34.607286,"lon":-83.506403},"wind":[4.68,320],"cur":{"t":7.7,"feels":7.699999999999999,"rh":47,"p":1019.4,"cloud":0,"gust":4.68,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":62.253283333333336,"modelFields":[],"at":1797866251664}},"hero":"Clear | Measured · KTOC+KAJR · 12 mi · 62 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 10:00 · model run time not provided","stormCount":5,"version":"StormTracker v8.32"}
- scan dump a: 15 pts
- sonar card text saved (3132 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (11)**
- `Failed to load resource: the server responded with a status of 503 ()`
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

**Failed requests (9)**
- `503 https://capflyingfun.github.io/StormTracker/js/ai.js?v=930`
- `FAIL net::ERR_ABORTED https://capflyingfun.github.io/StormTracker/js/ai.js?v=930`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50831909502 · ref claude/storm-tracker-lightning-api-ogdk1k @ fbc953ef773a69c748a9cb5adf3d86ebc1315562
