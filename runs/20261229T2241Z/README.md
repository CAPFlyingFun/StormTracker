# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-29T22:40:45.828Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.2d1bad`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":8,"maxDbz":33,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":14.824000000000002,"dir":300,"gustKmh":44.448,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798584064377,"lat":34.607286,"lon":-83.506403},"wind":[14.824000000000002,300],"cur":{"t":4.75,"feels":1.4843692063798386,"rh":62,"p":1016.3,"cloud":75,"gust":44.448,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":41.072916666666664,"modelFields":[],"at":1798584064377}},"hero":"Mostly Cloudy | Measured · KGVL+KAJR · 30 mi · 41 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-29 17:00 · model run time not provided","stormCount":2,"version":"StormTracker v8.73"}`
- seconds to data: 26
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 107°/77mph · LLJ 136°/37 · downwind(LINE) 99°/124 · upwind 86°/49
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] rain itself (NEXRAD mosaic): not measured (not used)
- log: [LineMotion] frames: too little rain to measure (10/2 bins)
- log: [LineMotion] frames: too little rain to measure (17/3 bins)
- log: [LineMotion] frames: too little rain to measure (25/10 bins)
- log: [LineMotion] frames: too little rain to measure (26/17 bins)
- radar scan finished
- startup screen gone
- log: [LineMotion] frames: too little rain to measure (12/26 bins)
- log: [LineMotion] frames (NEXRAD mosaic): 110°/20mph median of 4 x 20-min pairs (113°/13@260b, 108°/27@299b, 125°/24@394b, 95°/18@401b)
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":8,"maxDbz":33,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":14.824000000000002,"dir":300,"gustKmh":44.448,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798584064377,"lat":34.607286,"lon":-83.506403},"wind":[14.824000000000002,300],"cur":{"t":4.75,"feels":1.4843692063798386,"rh":62,"p":1016.3,"cloud":75,"gust":44.448,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":41.072916666666664,"modelFields":[],"at":1798584064377}},"hero":"Mostly Cloudy | Measured · KGVL+KAJR · 30 mi · 41 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-29 17:00 · model run time not provided","stormCount":2,"version":"StormTracker v8.73"}
- scan dump a: 8 pts
- log: [STcmp] {"T":"40.5°","FL":"34.7 °F","RH":"62%","DP":"28.4 °F","W":"9.2 mph","D":"WNW (300°)","G":"27.6 mph","TD":"16 DAYS swipe ← · tap a day Today 12/29 ☀️ 💧0% 43° 26° NWS "}
- log: [STal] {"AL":[],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 1 cell further out: ⚪ 1 distant (48+ mi)."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":13,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":15}
- sonar card text saved (3311 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KGVL+KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (15)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 408 ()`

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `408 https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss → Oops... Request Timeout.`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52629468303 · ref claude/storm-tracker-lightning-api-ogdk1k @ 7b9afc65271677932c351bb2a75c525070a134f0
