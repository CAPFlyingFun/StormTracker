# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T00:15:58.930Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.7a0e97`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":234,"maxDbz":32,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":2.778,"dir":50,"gustKmh":2.778,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798330580521,"lat":34.607286,"lon":-83.506403},"wind":[2.778,50],"cur":{"t":7.5,"feels":7.5,"rh":32,"p":1026.8,"cloud":100,"gust":2.778,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":51.25331666666667,"modelFields":[],"at":1798330580522}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 51 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-26 19:00 · model run time not provided","stormCount":75,"version":"StormTracker v8.71"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 58°/44mph · LLJ 46°/9 · downwind(LINE) 60°/80 · upwind 61°/36
- log: [LineMotion] rain itself (NEXRAD mosaic): 58°/57mph from 21 blocks, confidence 0.9
- log: [LineMotion] frames: too little rain to measure (14/35 bins)
- log: [LineMotion] frames: too little rain to measure (12/16 bins)
- log: [LineMotion] frames: too little rain to measure (7/14 bins)
- log: [LineMotion] frames: too little rain to measure (8/12 bins)
- log: [LineMotion] frames: too little rain to measure (8/7 bins)
- log: [LineMotion] frames: too little rain to measure (11/8 bins)
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 60°/57mph median of 6 x 20-min pairs (61°/58@519b, 60°/57@552b, 60°/50@519b, 60°/58@513b, 58°/61@502b, 58°/48@428b)
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":234,"maxDbz":32,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":2.778,"dir":50,"gustKmh":2.778,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798330580521,"lat":34.607286,"lon":-83.506403},"wind":[2.778,50],"cur":{"t":7.5,"feels":7.5,"rh":32,"p":1026.8,"cloud":100,"gust":2.778,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":51.25331666666667,"modelFields":[],"at":1798330580522}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 51 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-26 19:00 · model run time not provided","stormCount":75,"version":"StormTracker v8.71"}
- scan dump a: 234 pts
- log: [STcmp] {"T":"45.5°","FL":"45.5 °F","RH":"32%","DP":"17.6 °F","W":"1.7 mph","D":"NE (50°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/26 ☁️ 💧9% 50° 29° NWS "}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — starts in 12h:43m:22s, ends in 23h:43m:22s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":12,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4034 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KGVL+KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (5)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52030192591 · ref claude/storm-tracker-lightning-api-ogdk1k @ 232aaa58e6dde7865cd5b466f42ee456fd8b5467
