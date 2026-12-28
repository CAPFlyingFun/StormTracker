# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-28T23:20:41.728Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.3251b5`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":31,"maxDbz":39,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":18.522,"dir":320,"gustKmh":29.628,"src":"KAJR","distMi":7.959496767899916,"at":1798500053029,"lat":34.607286,"lon":-83.506403},"wind":[18.522,320],"cur":{"t":6.800000000000001,"feels":3.5245676027144293,"rh":67,"p":1015,"cloud":0,"gust":29.628,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":45.88211666666667,"modelFields":[],"at":1798500053029}},"hero":"Clear | Measured · KAJR · 8 mi · 46 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-28 18:00 · model run time not provided","stormCount":13,"version":"StormTracker v8.72"}`
- seconds to data: 26
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 92°/43mph · LLJ 190°/10 · downwind(LINE) 85°/88 · upwind 79°/46
- log: [Pirate] next hour: No precipitation for the hour. · cache hit
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] rain itself (NEXRAD mosaic): not measured (not used)
- log: [LineMotion] frames: too little rain to measure (5/8 bins)
- log: [LineMotion] frames: too little rain to measure (7/11 bins)
- log: [LineMotion] frames: too little rain to measure (8/5 bins)
- log: [LineMotion] frames: too little rain to measure (10/7 bins)
- radar scan finished
- startup screen gone
- log: [LineMotion] frames: too little rain to measure (4/8 bins)
- log: [LineMotion] frames: too little rain to measure (4/10 bins)
- log: [LineMotion] frames (NEXRAD mosaic): no clear movement (265°/3@60b, 288°/2@57b, 168°/1@55b, 168°/1@49b, 113°/1@50b), not measured
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":31,"maxDbz":39,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":18.522,"dir":320,"gustKmh":29.628,"src":"KAJR","distMi":7.959496767899916,"at":1798500053029,"lat":34.607286,"lon":-83.506403},"wind":[18.522,320],"cur":{"t":6.800000000000001,"feels":3.5245676027144293,"rh":67,"p":1015,"cloud":0,"gust":29.628,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":45.88211666666667,"modelFields":[],"at":1798500053029}},"hero":"Clear | Measured · KAJR · 8 mi · 46 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-28 18:00 · model run time not provided","stormCount":13,"version":"StormTracker v8.72"}
- scan dump a: 31 pts
- log: [STcmp] {"T":"44.2°","FL":"38.3 °F","RH":"67%","DP":"33.8 °F","W":"11.5 mph","D":"NW (320°)","G":"18.4 mph","TD":"16 DAYS swipe ← · tap a day Today 12/28 ⛅ 💧0% 53° 29° NWS T"}
- log: [STal] {"AL":[],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 7 cells further out: ⚪ 7 distant (48+ mi)."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":2,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":15}
- sonar card text saved (3238 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (10)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (5)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52407280948 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
