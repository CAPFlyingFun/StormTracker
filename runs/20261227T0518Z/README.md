# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T05:17:24.776Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.929c77`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":2025,"maxDbz":46,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":2.778,"dir":295,"gustKmh":2.778,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798348661331,"lat":34.607286,"lon":-83.506403},"wind":[2.778,295],"cur":{"t":4.1,"feels":4.100000000000001,"rh":60,"p":1027.9,"cloud":75,"gust":2.778,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":42.6858,"modelFields":[],"at":1798348661332}},"hero":"Mostly Cloudy | Measured · KTOC+KAJR · 12 mi · 43 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 00:00 · model run time not provided","stormCount":678,"version":"StormTracker v8.71"}`
- seconds to data: 19
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 49°/49mph · LLJ 4°/16 · downwind(LINE) 57°/88 · upwind 66°/40
- log: [LineMotion] rain itself (NEXRAD mosaic): 50°/59mph from 107 blocks, confidence 0.9
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: Light snow ending in 3 min, returning 11 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0025 0.0014 0.0006 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0003 0.0007 0.0012 0.0018 0.0024 0.0031 0.0039 0.0043 0.0047 0.0051 0.0052 0.0054 0.0056 0.0057 0.0059 0.0061 0.0062 
- log: [LineMotion] frames (NEXRAD mosaic): 44°/52mph median of 6 x 20-min pairs (46°/52@246b, 44°/66@252b, 41°/65@245b, 41°/50@257b, 45°/43@251b, 46°/48@248b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":2025,"maxDbz":46,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":2.778,"dir":295,"gustKmh":2.778,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798348661331,"lat":34.607286,"lon":-83.506403},"wind":[2.778,295],"cur":{"t":4.1,"feels":4.100000000000001,"rh":60,"p":1027.9,"cloud":75,"gust":2.778,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":42.6858,"modelFields":[],"at":1798348661332}},"hero":"Mostly Cloudy | Measured · KTOC+KAJR · 12 mi · 43 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 00:00 · model run time not provided","stormCount":678,"version":"StormTracker v8.71"}
- scan dump a: 2025 pts
- log: [STcmp] {"T":"39.4°","FL":"39.4 °F","RH":"60%","DP":"26.6 °F","W":"1.7 mph","D":"WNW (295°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌦️ 💧100% 41° 30° N"}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"☔ Heads up! Moderate rain/snow moving toward you (up to 30 dBZ). First cell center ETA ⏱️2h:01m:41s (~1:19 AM). Not dangerous, just wet. 🌂 · 🟡 31 ne"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":4,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4226 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":30,"inboundN":12,"directN":12,"directMax":30,"windows":"120-123m/28dBZ/1c 231-245m/30dBZ/5c 301-304m/28dBZ/1c 308-316m/29dBZ/3c 327-333m/28dBZ/2c"}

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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52061719070 · ref claude/storm-tracker-lightning-api-ogdk1k @ ccce115515d92d0d252cf94d257486a3ba2f44bd
