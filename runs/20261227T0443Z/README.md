# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T04:42:35.170Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.929c77`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":20373,"maxDbz":46,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":31,"directMax":31,"sfcObs":{"kmh":0,"dir":0,"gustKmh":0,"src":"KAJR","distMi":7.959496767899916,"at":1798346571724,"lat":34.607286,"lon":-83.506403},"wind":[0,0],"cur":{"t":4.4,"feels":4.400000000000001,"rh":55,"p":1026.5,"cloud":44,"gust":0,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":67.84236666666666,"modelFields":[],"at":1798346571724}},"hero":"Partly Cloudy | Measured · KAJR · 8 mi · 68 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-26 23:00 · model run time not provided","stormCount":701,"version":"StormTracker v8.71"}`
- seconds to data: 19
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 51°/47mph · LLJ 3°/16 · downwind(LINE) 59°/84 · upwind 69°/38
- log: [LineMotion] rain itself (NEXRAD mosaic): 50°/59mph from 95 blocks, confidence 0.9
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 47°/51mph median of 6 x 20-min pairs (44°/50@253b, 46°/53@229b, 43°/41@251b, 46°/53@291b, 48°/51@229b, 51°/48@241b)
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- startup screen gone
- log: [Pirate] next hour: Light snow for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0071 0.0084 0.0099 0.0117 0.0139 0.0164 0.0194 0.0229 0.0270 0.0248 0.0227 0.0209 0.0191 0.0176 0.0161 0.0148 0.0135 0.0124 0.0114 0.0115 0.0117 0.0118 0.0119 0.0121 0.0122 0.0124 0.0125 0.0126 0.0128 0.0121 0.0114 
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":20373,"maxDbz":46,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":31,"directMax":31,"sfcObs":{"kmh":0,"dir":0,"gustKmh":0,"src":"KAJR","distMi":7.959496767899916,"at":1798346571724,"lat":34.607286,"lon":-83.506403},"wind":[0,0],"cur":{"t":4.4,"feels":4.400000000000001,"rh":55,"p":1026.5,"cloud":44,"gust":0,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":67.84236666666666,"modelFields":[],"at":1798346571724}},"hero":"Partly Cloudy | Measured · KAJR · 8 mi · 68 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-26 23:00 · model run time not provided","stormCount":701,"version":"StormTracker v8.71"}
- scan dump a: 20373 pts
- log: [STcmp] {"T":"39.9°","FL":"39.9 °F","RH":"55%","DP":"25.2 °F","W":"0.0 mph","D":"N (0°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/26 ☁️ Raining now 50° 2"}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — starts in 8h:16m:49s, ends in 19h:16m:49s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":14,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3998 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":31,"inboundN":9,"directN":9,"directMax":31,"windows":"0-10m/26dBZ/2c 26-32m/28dBZ/2c 72-75m/29dBZ/1c 296-299m/31dBZ/1c 304-311m/29dBZ/2c 323-328m/31dBZ/2c"}

**Console errors (14)**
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
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52058214495 · ref claude/storm-tracker-lightning-api-ogdk1k @ ccce115515d92d0d252cf94d257486a3ba2f44bd
