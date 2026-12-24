# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T15:17:49.897Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.c1ed72`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":22569,"maxDbz":52,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":31,"directMax":31,"sfcObs":{"kmh":28.706,"dir":260,"gustKmh":51.84,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798125490694,"lat":34.607286,"lon":-83.506403},"wind":[28.706,260],"cur":{"t":6.9,"feels":2.6503047725093944,"rh":71,"p":1008.9,"cloud":100,"gust":51.84,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":23.167416666666668,"modelFields":[],"at":1798125490694}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 23 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 10:00 · model run time not provided","stormCount":6168,"version":"StormTracker v8.56"}`
- seconds to data: 21
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/89mph · LLJ 75°/38 · downwind(LINE) 39°/146 · upwind 28°/59
- log: [LineMotion] rain itself (NEXRAD mosaic): 33°/76mph from 188 blocks, confidence 0.78
- radar scan finished
- log: [Pirate] next hour: Light rain ending in 2 min, returning 1 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0007 0.0003 0.0000 0.0003 0.0007 0.0011 0.0017 0.0025 0.0031 0.0036 0.0040 0.0046 0.0052 0.0056 0.0060 0.0064 0.0068 0.0073 0.0077 0.0083 0.0088 0.0094 0.0100 0.0092 0.0084 0.0077 0.0071 0.0065 0.0060 0.0055 0.0050 
- log: [LineMotion] frames (NEXRAD mosaic): 33°/88mph median of 6 x 20-min pairs (31°/80@3155b, 32°/83@3184b, 33°/94@2908b, 33°/95@2904b, 34°/92@3006b, 33°/83@3113b)
- log: [ltg] WarPulse (shared): 1 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":22569,"maxDbz":52,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":31,"directMax":31,"sfcObs":{"kmh":28.706,"dir":260,"gustKmh":51.84,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798125490694,"lat":34.607286,"lon":-83.506403},"wind":[28.706,260],"cur":{"t":6.9,"feels":2.6503047725093944,"rh":71,"p":1008.9,"cloud":100,"gust":51.84,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":23.167416666666668,"modelFields":[],"at":1798125490694}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 23 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 10:00 · model run time not provided","stormCount":6168,"version":"StormTracker v8.56"}
- scan dump a: 22569 pts
- log: [STcmp] {"T":"44.4°","FL":"36.8 °F","RH":"71%","DP":"35.6 °F","W":"17.8 mph","D":"W (260°)","G":"32.2 mph","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ 💧8% 62° 31° NWS "}
- log: [STal] {"AL":[],"BAR":"🌧️ Moderate rain heading your way from the SW (224°) at 63 mph. Strongest 31 dBZ. First cell center ETA ⏱️40m:27s (~9:59 AM). Might want to grab an u"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":15,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4656 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KGVL+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":31,"inboundN":12,"directN":21,"directMax":31,"windows":"39-51m/29dBZ/7c 72-95m/31dBZ/14c"}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51613028223 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
