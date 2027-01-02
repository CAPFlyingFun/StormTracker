# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2027-01-02T19:17:36.807Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.85877b`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":56,"maxDbz":32,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":17.596,"dir":280,"gustKmh":17.596,"src":"KAJR","distMi":7.959496767899916,"at":1798917475433,"lat":34.607286,"lon":-83.506403},"wind":[17.596,280],"cur":{"t":17.2,"feels":17.199999999999996,"rh":51,"p":1017,"cloud":0,"gust":17.596,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.87213333333333,"modelFields":[],"at":1798917475433}},"hero":"Clear | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-02 14:00 · model run time not provided","stormCount":26,"version":"StormTracker v8.84"}`
- seconds to data: 21
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] rain itself (NEXRAD mosaic): 117°/25mph from 14 blocks, confidence 0.9 · winds not loaded yet
- log: [LineMotion] frames: too little rain within 180 mi (4/0 bins)
- log: [LineMotion] frames: too little rain within 180 mi (6/4 bins)
- log: [LineMotion] frames: too little rain within 180 mi (6/4 bins)
- log: [LineMotion] frames: too little rain within 180 mi (11/6 bins)
- log: [Corfidi] mean 128°/46mph · LLJ 149°/19 · downwind(LINE) 123°/74 · upwind 114°/29
- log: [LineMotion] frames: too little rain within 180 mi (7/6 bins)
- log: [LineMotion] frames: too little rain within 180 mi (1/11 bins)
- log: [LineMotion] frames (NEXRAD mosaic): 120°/19mph median of 6 x 20-min pairs (129°/21@299b, 121°/22@396b, 119°/18@426b, 121°/20@468b, 117°/19@500b, 116°/17@523b)
- radar scan finished
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":56,"maxDbz":32,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":17.596,"dir":280,"gustKmh":17.596,"src":"KAJR","distMi":7.959496767899916,"at":1798917475433,"lat":34.607286,"lon":-83.506403},"wind":[17.596,280],"cur":{"t":17.2,"feels":17.199999999999996,"rh":51,"p":1017,"cloud":0,"gust":17.596,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.87213333333333,"modelFields":[],"at":1798917475433}},"hero":"Clear | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-02 14:00 · model run time not provided","stormCount":26,"version":"StormTracker v8.84"}
- scan dump a: 56 pts
- log: [STcmp] {"T":"63.0°","FL":"63.0 °F","RH":"51%","DP":"44.8 °F","W":"10.9 mph","D":"W (280°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 1/2 🌤️ 💧0% 64° 32° NWS S"}
- log: [STal] {"AL":[],"BAR":"🔔 26 cells within 200 mi, closest 59 mi NE of you · Last scan just now. None approaching — continuing to monitor. 📡"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":27,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":15}
- sonar card text saved (3281 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/53345232357 · ref claude/storm-tracker-lightning-api-ogdk1k @ 99ca7d3a671f9cb708790c2dee4e16b14a9cda40
