# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T17:16:05.479Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.5d3c7a`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":84278,"maxDbz":57,"radarSource":"nexrad","wxSource":"NWS·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":37,"directMax":37,"sfcObs":{"kmh":9.252,"dir":20,"gustKmh":9.252,"src":"KAJR","distMi":7.959496767899916,"at":1798391787379,"lat":34.607286,"lon":-83.506403},"wind":[9.252,20],"cur":{"t":1.6,"feels":-1.1945356038415926,"rh":96,"p":1020.7,"cloud":100,"gust":9.252,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.28268333333333,"modelFields":["presMb"],"at":1798391787379}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 61 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-27 12:00 · model run time not provided","stormCount":11887,"version":"StormTracker v8.72"}`
- seconds to data: 29
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] stationary line(s): 22 mi 69°, 40 mi long
- log: [LineMotion] rain itself (NEXRAD mosaic): 40°/29mph from 252 blocks, confidence 0.74 · winds not loaded yet
- log: [Corfidi] mean 45°/50mph · LLJ 57°/26 · downwind(LINE) 40°/74 · upwind 32°/25
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 55°/30mph median of 6 x 20-min pairs (49°/33@6401b, 44°/41@6312b, 60°/28@6300b, 49°/31@6382b, 60°/29@6284b, 66°/26@6377b)
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0651 0.0628 0.0606 0.0584 0.0564 0.0540 0.0517 0.0495 0.0474 0.0454 0.0435 0.0417 0.0399 0.0382 0.0366 0.0358 0.0351 0.0343 0.0336 0.0329 0.0322 0.0315 0.0308 0.0301 0.0295 0.0289 0.0283 0.0277 0.0271 0.0265 0.0259 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":84278,"maxDbz":57,"radarSource":"nexrad","wxSource":"NWS·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":37,"directMax":37,"sfcObs":{"kmh":9.252,"dir":20,"gustKmh":9.252,"src":"KAJR","distMi":7.959496767899916,"at":1798391787379,"lat":34.607286,"lon":-83.506403},"wind":[9.252,20],"cur":{"t":1.6,"feels":-1.1945356038415926,"rh":96,"p":1020.7,"cloud":100,"gust":9.252,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.28268333333333,"modelFields":["presMb"],"at":1798391787379}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 61 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-27 12:00 · model run time not provided","stormCount":11887,"version":"StormTracker v8.72"}
- scan dump a: 84278 pts
- log: [STcmp] {"T":"34.9°","FL":"29.8 °F","RH":"96%","DP":"34.0 °F","W":"5.8 mph","D":"NNE (20°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌫️ Raining now 42° "}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — in effect — ends in 6h:43m:06s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":28,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4673 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":37,"inboundN":12,"directN":null,"directMax":null,"windows":"0-125m/37dBZ/53c 128-163m/35dBZ/14c"}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52143562440 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
