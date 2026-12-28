# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-28T13:15:51.190Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.5ed1e3`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":65,"maxDbz":44,"radarSource":"nexrad","wxSource":"NWS·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":5.544,"dir":200,"gustKmh":5.544,"src":"KAJR","distMi":7.959496767899916,"at":1798463772413,"lat":34.607286,"lon":-83.506403},"wind":[5.544,200],"cur":{"t":1.2,"feels":-0.446640490953908,"rh":87,"p":1015.2,"cloud":0,"gust":5.544,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":41.04123333333333,"modelFields":["presMb"],"at":1798463772414}},"hero":"Clear | Measured · KAJR · 8 mi · 41 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-28 08:00 · model run time not provided","stormCount":29,"version":"StormTracker v8.72"}`
- seconds to data: 28
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] rain itself (NEXRAD mosaic): not measured (not used) · winds not loaded yet
- log: [LineMotion] frames: too little rain to measure (92/15 bins)
- log: [LineMotion] frames: too little rain within 180 mi (45/17 bins)
- log: [LineMotion] frames: too little rain to measure (15/71 bins)
- log: [Corfidi] mean 122°/53mph · LLJ 173°/38 · downwind(LINE) 102°/87 · upwind 75°/41
- log: [LineMotion] frames: too little rain to measure (12/15 bins)
- log: [LineMotion] frames (NEXRAD mosaic): no clear movement (227°/4@183b, 208°/2@308b, 145°/0@163b, 240°/1@152b), not measured
- radar scan finished
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":65,"maxDbz":44,"radarSource":"nexrad","wxSource":"NWS·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":5.544,"dir":200,"gustKmh":5.544,"src":"KAJR","distMi":7.959496767899916,"at":1798463772413,"lat":34.607286,"lon":-83.506403},"wind":[5.544,200],"cur":{"t":1.2,"feels":-0.446640490953908,"rh":87,"p":1015.2,"cloud":0,"gust":5.544,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":41.04123333333333,"modelFields":["presMb"],"at":1798463772414}},"hero":"Clear | Measured · KAJR · 8 mi · 41 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-28 08:00 · model run time not provided","stormCount":29,"version":"StormTracker v8.72"}
- scan dump a: 65 pts
- log: [STcmp] {"T":"34.2°","FL":"31.2 °F","RH":"87%","DP":"30.7 °F","W":"3.4 mph","D":"SSW (200°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/28 ☀️ 💧0% 53° 28° NWS "}
- log: [STal] {"AL":["Special Weather Statement to 12-28T11:00"],"BAR":"🟡 NWS: Special Weather Statement — in effect — ends in 2h:43m:30s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":4,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":15}
- sonar card text saved (3517 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (15)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&daily=precipitation_sum&past_days=30&forecast_days=0&timezone=auto`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/elevation?latitude=34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.3448,34.3448,34.3448,34.3448,34.3448`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52302766603 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
