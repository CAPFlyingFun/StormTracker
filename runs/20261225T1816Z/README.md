# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-25T18:15:48.308Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.f40636`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":24,"maxDbz":30,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":22.23,"dir":280,"gustKmh":37.044,"src":"KAJR","distMi":7.959496767899916,"at":1798222566321,"lat":34.607286,"lon":-83.506403},"wind":[22.23,280],"cur":{"t":4.1,"feels":-0.3200815550891573,"rh":27,"p":1025.1,"cloud":0,"gust":37.044,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":60.9784,"modelFields":[],"at":1798222566321}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-25 13:00 · model run time not provided","stormCount":12,"version":"StormTracker v8.67"}`
- seconds to data: 25
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 128°/68mph · LLJ 116°/26 · downwind(LINE) 131°/111 · upwind 135°/43
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] rain itself (NEXRAD mosaic): not measured (not used)
- log: [LineMotion] frames: too little rain to measure (6/3 bins)
- log: [LineMotion] frames: too little rain to measure (3/4 bins)
- log: [LineMotion] frames: too little rain to measure (0/6 bins)
- log: [LineMotion] frames: too little rain to measure (4/3 bins)
- log: [LineMotion] frames: too little rain to measure (6/0 bins)
- log: [LineMotion] frames: too little rain to measure (5/4 bins)
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): no clear movement (241°/1@70b, 72°/1@64b, 290°/1@100b, 282°/0@92b, 47°/0@88b, 82°/1@79b), not measured
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":24,"maxDbz":30,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":22.23,"dir":280,"gustKmh":37.044,"src":"KAJR","distMi":7.959496767899916,"at":1798222566321,"lat":34.607286,"lon":-83.506403},"wind":[22.23,280],"cur":{"t":4.1,"feels":-0.3200815550891573,"rh":27,"p":1025.1,"cloud":0,"gust":37.044,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":60.9784,"modelFields":[],"at":1798222566321}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-25 13:00 · model run time not provided","stormCount":12,"version":"StormTracker v8.67"}
- scan dump a: 24 pts
- log: [STcmp] {"T":"39.4°","FL":"31.4 °F","RH":"27%","DP":"8.4 °F","W":"13.8 mph","D":"W (280°)","G":"23.0 mph","TD":"16 DAYS swipe ← · tap a day Today 12/25 ☀️ 💧0% 39° 28° NWS "}
- log: [STal] {"AL":[],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 5 cells further out: ⚪ 5 distant (48+ mi)."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":8,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3176 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (14)**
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

**Failed requests (13)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51827686430 · ref claude/storm-tracker-lightning-api-ogdk1k @ 8e2c65b8db860a3afe69c42905c23d860951e35d
