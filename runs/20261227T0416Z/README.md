# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T04:16:05.619Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.abfdc6`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":988,"maxDbz":40,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":31,"directMax":31,"sfcObs":{"kmh":2.778,"dir":85,"gustKmh":2.778,"src":"KAJR","distMi":7.959496767899916,"at":1798344984755,"lat":34.607286,"lon":-83.506403},"wind":[2.778,85],"cur":{"t":4.15,"feels":4.1499999999999995,"rh":52,"p":1028.2,"cloud":44,"gust":2.778,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.37121666666667,"modelFields":[],"at":1798344984755}},"hero":"Light rainLIVE RADAR | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-26 23:00 · model run time not provided","stormCount":328,"version":"StormTracker v8.71"}`
- seconds to data: 21
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 51°/44mph · LLJ 0°/15 · downwind(LINE) 59°/79 · upwind 69°/36
- log: [Pirate] next hour: Light snow for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0104 0.0103 0.0103 0.0102 0.0102 0.0098 0.0095 0.0092 0.0088 0.0085 0.0083 0.0080 0.0077 0.0074 0.0072 0.0077 0.0083 0.0088 0.0095 0.0102 0.0109 0.0117 0.0125 0.0134 0.0144 0.0151 0.0159 0.0168 0.0177 0.0186 0.0196 
- radar scan finished
- log: [LineMotion] rain itself (NEXRAD mosaic): 51°/53mph from 97 blocks, confidence 0.9
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 49°/52mph median of 6 x 20-min pairs (46°/44@247b, 45°/49@250b, 48°/53@226b, 52°/49@202b, 53°/56@212b, 53°/58@167b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":988,"maxDbz":40,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":31,"directMax":31,"sfcObs":{"kmh":2.778,"dir":85,"gustKmh":2.778,"src":"KAJR","distMi":7.959496767899916,"at":1798344984755,"lat":34.607286,"lon":-83.506403},"wind":[2.778,85],"cur":{"t":4.15,"feels":4.1499999999999995,"rh":52,"p":1028.2,"cloud":44,"gust":2.778,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.37121666666667,"modelFields":[],"at":1798344984755}},"hero":"Light rainLIVE RADAR | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-26 23:00 · model run time not provided","stormCount":328,"version":"StormTracker v8.71"}
- scan dump a: 988 pts
- log: [STcmp] {"T":"39.5°","FL":"39.5 °F","RH":"52%","DP":"23.4 °F","W":"1.7 mph","D":"E (85°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/26 ☁️ 💧9% 50° 29° NWS "}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — starts in 8h:43m:16s, ends in 19h:43m:16s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":17,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4335 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":31,"inboundN":5,"directN":5,"directMax":31,"windows":"46-51m/31dBZ/2c 251-254m/25dBZ/1c 280-283m/27dBZ/1c 286-289m/25dBZ/1c"}

**Console errors (15)**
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
- `Failed to load resource: the server responded with a status of 408 ()`

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `408 https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss → Oops... Request Timeout.`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52055529262 · ref claude/storm-tracker-lightning-api-ogdk1k @ ccce115515d92d0d252cf94d257486a3ba2f44bd
