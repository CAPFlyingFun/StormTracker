# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2027-01-02T18:15:07.642Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.96e808`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":195,"maxDbz":39,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":18.466,"dir":305,"gustKmh":27.78,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798913729549,"lat":34.607286,"lon":-83.506403},"wind":[18.466,305],"cur":{"t":17.9,"feels":17.9,"rh":49,"p":1017.7,"cloud":0,"gust":27.78,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":40.41388333333333,"modelFields":[],"at":1798913729549}},"hero":"Clear | Measured · KTOC+KAJR · 12 mi · 40 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-02 13:00 · model run time not provided","stormCount":73,"version":"StormTracker v8.83"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] rain itself (NEXRAD mosaic): 108°/24mph from 28 blocks, confidence 0.9 · winds not loaded yet
- log: [LineMotion] frames: too little rain within 180 mi (9/4 bins)
- log: [LineMotion] frames: too little rain within 180 mi (10/2 bins)
- log: [LineMotion] frames: too little rain within 180 mi (17/9 bins)
- log: [LineMotion] frames: too little rain within 180 mi (19/10 bins)
- log: [LineMotion] frames: too little rain within 180 mi (22/17 bins)
- log: [Corfidi] mean 129°/48mph · LLJ 145°/25 · downwind(LINE) 123°/72 · upwind 113°/25
- log: [LineMotion] frames: too little rain within 180 mi (26/19 bins)
- log: [LineMotion] frames (NEXRAD mosaic): 122°/18mph median of 6 x 20-min pairs (120°/18@555b, 127°/20@582b, 128°/17@582b, 122°/15@607b, 123°/18@634b, 119°/19@601b)
- radar scan finished
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":195,"maxDbz":39,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":18.466,"dir":305,"gustKmh":27.78,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798913729549,"lat":34.607286,"lon":-83.506403},"wind":[18.466,305],"cur":{"t":17.9,"feels":17.9,"rh":49,"p":1017.7,"cloud":0,"gust":27.78,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":40.41388333333333,"modelFields":[],"at":1798913729549}},"hero":"Clear | Measured · KTOC+KAJR · 12 mi · 40 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-02 13:00 · model run time not provided","stormCount":73,"version":"StormTracker v8.83"}
- scan dump a: 195 pts
- log: [STcmp] {"T":"64.2°","FL":"64.2 °F","RH":"49%","DP":"44.6 °F","W":"11.5 mph","D":"NW (305°)","G":"17.3 mph","TD":"16 DAYS swipe ← · tap a day Today 1/2 ☀️ 💧1% 64° 34° NWS Su"}
- log: [STal] {"AL":[],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 5 cells further out: ⚪ 5 distant (48+ mi)."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":30,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":10}
- sonar card text saved (3586 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/53337644275 · ref claude/storm-tracker-lightning-api-ogdk1k @ 60cb8b724af74fcaaaa2ed6eeff486ba4703abc2
