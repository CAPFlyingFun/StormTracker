# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2027-01-01T23:02:42.565Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.69d8b4`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":1559,"maxDbz":44,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":3.708,"dir":290,"gustKmh":3.708,"src":"KAJR","distMi":7.959496767899916,"at":1798844592403,"lat":34.607286,"lon":-83.506403},"wind":[3.708,290],"cur":{"t":9.65,"feels":9.650000000000002,"rh":41,"p":1022.8,"cloud":75,"gust":3.708,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":47.88751666666667,"modelFields":[],"at":1798844592403}},"hero":"Mostly Cloudy | Measured · KAJR · 8 mi · 48 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-01 18:00 · model run time not provided","stormCount":328,"version":"StormTracker v8.82"}`
- seconds to data: 33
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] rain itself (NEXRAD mosaic): 122°/35mph from 41 blocks, confidence 0.9 · winds not loaded yet
- log: [Corfidi] mean 134°/51mph · LLJ 94°/18 · downwind(LINE) 142°/88 · upwind 152°/38
- log: [LineMotion] pairs disagree (116°/29, 73°/19, 59°/22, 49°/18, 120°/36, 229°/64); kept 116°/29, 120°/36 to match the rain itself
- log: [LineMotion] frames (NEXRAD mosaic): 118°/32mph median of 2 x 20-min pairs (116°/29@152b, 120°/36@109b)
- radar scan finished
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":1559,"maxDbz":44,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":3.708,"dir":290,"gustKmh":3.708,"src":"KAJR","distMi":7.959496767899916,"at":1798844592403,"lat":34.607286,"lon":-83.506403},"wind":[3.708,290],"cur":{"t":9.65,"feels":9.650000000000002,"rh":41,"p":1022.8,"cloud":75,"gust":3.708,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":47.88751666666667,"modelFields":[],"at":1798844592403}},"hero":"Mostly Cloudy | Measured · KAJR · 8 mi · 48 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-01 18:00 · model run time not provided","stormCount":328,"version":"StormTracker v8.82"}
- scan dump a: 1559 pts
- log: [STcmp] {"T":"49.4°","FL":"49.4 °F","RH":"41%","DP":"27.0 °F","W":"2.3 mph","D":"WNW (290°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 1/1 ⛅ 💧5% 51° 38° NWS Sat"}
- log: [STal] {"AL":[],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 322 cells further out: 🔵 96 tracking (12-48 mi) · ⚪ 226 distant (48+ mi)."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":9,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":10}
- sonar card text saved (3667 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (10)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (9)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28/forecast`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.weather.gov/gridpoints/GSP/25,28`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/53213357697 · ref claude/storm-tracker-lightning-api-ogdk1k @ 159fcc31392062a369dec1341f7f927d02c73f7c
