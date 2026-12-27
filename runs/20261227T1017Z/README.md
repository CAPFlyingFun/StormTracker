# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T10:16:05.760Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.e9d730`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":31730,"maxDbz":57,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":26,"directMax":26,"sfcObs":{"kmh":6.476,"dir":35,"gustKmh":6.476,"src":"KAJR","distMi":7.959496767899916,"at":1798366583138,"lat":34.607286,"lon":-83.506403},"wind":[6.476,35],"cur":{"t":4.050000000000001,"feels":2.48656336577257,"rh":55,"p":1023.1,"cloud":100,"gust":6.476,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":41.38055,"modelFields":[],"at":1798366583138}},"hero":"Overcast | Measured · KAJR · 8 mi · 41 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 05:00 · model run time not provided","stormCount":4715,"version":"StormTracker v8.71"}`
- seconds to data: 21
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 38°/55mph · LLJ 18°/30 · downwind(LINE) 45°/83 · upwind 59°/29
- log: [Pirate] next hour: Drizzle starting in 55 min. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] rain itself (NEXRAD mosaic): 45°/53mph from 263 blocks, confidence 0.84
- radar scan finished
- startup screen gone
- log: [LineMotion] frames (NEXRAD mosaic): 45°/35mph median of 6 x 20-min pairs (45°/35@2332b, 48°/44@2348b, 44°/35@2195b, 45°/35@2056b, 45°/44@1874b, 44°/34@1757b)
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":31730,"maxDbz":57,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":26,"directMax":26,"sfcObs":{"kmh":6.476,"dir":35,"gustKmh":6.476,"src":"KAJR","distMi":7.959496767899916,"at":1798366583138,"lat":34.607286,"lon":-83.506403},"wind":[6.476,35],"cur":{"t":4.050000000000001,"feels":2.48656336577257,"rh":55,"p":1023.1,"cloud":100,"gust":6.476,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":41.38055,"modelFields":[],"at":1798366583138}},"hero":"Overcast | Measured · KAJR · 8 mi · 41 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 05:00 · model run time not provided","stormCount":4715,"version":"StormTracker v8.71"}
- scan dump a: 31730 pts
- log: [STcmp] {"T":"39.3°","FL":"36.5 °F","RH":"55%","DP":"24.6 °F","W":"4.0 mph","D":"NE (35°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌨️ 💧100% 42° 31° N"}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — starts in 2h:43m:13s, ends in 13h:43m:13s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":20,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3853 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":26,"inboundN":3,"directN":3,"directMax":26,"windows":"101-104m/25dBZ/1c 187-190m/26dBZ/1c 196-199m/26dBZ/1c"}

**Console errors (15)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (11)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/climo/reports/261227_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52093487990 · ref claude/storm-tracker-lightning-api-ogdk1k @ bf342a787c6d2a485a93ffe80f3e7ae8404e173b
