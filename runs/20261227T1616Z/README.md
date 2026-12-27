# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T16:15:50.337Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.ba2113`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":35769,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR [GFS+HRRR]","pill":"⚠️ 3 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":0,"dir":0,"gustKmh":0,"src":"KAJR","distMi":7.959496767899916,"at":1798388168058,"lat":34.607286,"lon":-83.506403},"wind":[0,0],"cur":{"t":1.5,"feels":1.5000000000000016,"rh":95,"p":1021.1,"cloud":100,"gust":0,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":41.13353333333333,"modelFields":["presMb"],"at":1798388168059}},"hero":"Light–moderate rain/snowLIVE RADAR | Measured · KAJR · 8 mi · 41 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-27 11:00 · model run time not provided","stormCount":9664,"version":"StormTracker v8.72"}`
- seconds to data: 26
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 36°/53mph · LLJ 38°/32 · downwind(LINE) 36°/74 · upwind 34°/21
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0218 0.0231 0.0245 0.0259 0.0275 0.0279 0.0283 0.0287 0.0291 0.0295 0.0299 0.0304 0.0308 0.0313 0.0317 0.0319 0.0322 0.0324 0.0326 0.0329 0.0331 0.0333 0.0336 0.0338 0.0341 0.0343 0.0346 0.0348 0.0351 0.0353 0.0356 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] rain itself (NEXRAD mosaic): 40°/29mph from 263 blocks, confidence 0.74
- log: [LineMotion] frames (NEXRAD mosaic): 61°/26mph median of 6 x 20-min pairs (69°/21@6447b, 62°/26@6398b, 60°/26@6477b, 61°/27@6478b, 60°/27@6081b, 71°/21@5868b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":35769,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR [GFS+HRRR]","pill":"⚠️ 3 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":0,"dir":0,"gustKmh":0,"src":"KAJR","distMi":7.959496767899916,"at":1798388168058,"lat":34.607286,"lon":-83.506403},"wind":[0,0],"cur":{"t":1.5,"feels":1.5000000000000016,"rh":95,"p":1021.1,"cloud":100,"gust":0,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":41.13353333333333,"modelFields":["presMb"],"at":1798388168059}},"hero":"Light–moderate rain/snowLIVE RADAR | Measured · KAJR · 8 mi · 41 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-27 11:00 · model run time not provided","stormCount":9664,"version":"StormTracker v8.72"}
- scan dump a: 35769 pts
- log: [STcmp] {"T":"34.7°","FL":"34.7 °F","RH":"95%","DP":"33.4 °F","W":"0.0 mph","D":"N (0°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌫️ Rain & snow now "}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — in effect — ends in 7h:43m:20s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":14,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4745 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"⚠️ 3 inbound","inboundMax":45,"inboundN":12,"directN":142,"directMax":45,"windows":"0-243m/45dBZ/130c 246-269m/35dBZ/12c"}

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
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52136100627 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
