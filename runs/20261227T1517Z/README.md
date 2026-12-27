# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T15:15:56.983Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.956164`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":30371,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 4 inbound","inboundMax":52,"directMax":52,"sfcObs":{"kmh":3.704,"dir":320,"gustKmh":3.704,"src":"KAJR","distMi":7.959496767899916,"at":1798384576681,"lat":34.607286,"lon":-83.506403},"wind":[3.704,320],"cur":{"t":2.3,"feels":2.3000000000000003,"rh":92,"p":1022.8,"cloud":100,"gust":3.704,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":41.267583333333334,"modelFields":[],"at":1798384576681}},"hero":"Moderate–heavy snowLIVE RADAR | Measured · KAJR · 8 mi · 41 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 10:00 · model run time not provided","stormCount":8354,"version":"StormTracker v8.72"}`
- seconds to data: 25
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] stationary line(s): 115 mi 206°, 60 mi long; 169 mi 202°, 25 mi long
- log: [LineMotion] rain itself (NEXRAD mosaic): 45°/32mph from 230 blocks, confidence 0.73 · winds not loaded yet
- log: [Corfidi] mean 35°/53mph · LLJ 10°/33 · downwind(LINE) 45°/77 · upwind 67°/26
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.1047 0.0981 0.0920 0.0862 0.0808 0.0763 0.0720 0.0680 0.0642 0.0606 0.0572 0.0540 0.0510 0.0481 0.0454 0.0435 0.0417 0.0399 0.0382 0.0366 0.0351 0.0336 0.0322 0.0308 0.0295 0.0285 0.0275 0.0265 0.0255 0.0246 0.0238 
- radar scan finished
- startup screen gone
- log: [LineMotion] frames (NEXRAD mosaic): 75°/23mph median of 6 x 20-min pairs (78°/24@5708b, 72°/23@5481b, 72°/23@5531b, 82°/25@5369b, 77°/21@5222b, 68°/26@5075b)
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":30371,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 4 inbound","inboundMax":52,"directMax":52,"sfcObs":{"kmh":3.704,"dir":320,"gustKmh":3.704,"src":"KAJR","distMi":7.959496767899916,"at":1798384576681,"lat":34.607286,"lon":-83.506403},"wind":[3.704,320],"cur":{"t":2.3,"feels":2.3000000000000003,"rh":92,"p":1022.8,"cloud":100,"gust":3.704,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":41.267583333333334,"modelFields":[],"at":1798384576681}},"hero":"Moderate–heavy snowLIVE RADAR | Measured · KAJR · 8 mi · 41 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 10:00 · model run time not provided","stormCount":8354,"version":"StormTracker v8.72"}
- scan dump a: 30371 pts
- log: [STcmp] {"T":"36.1°","FL":"36.1 °F","RH":"92%","DP":"34.0 °F","W":"2.3 mph","D":"NW (320°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌫️ Snowing now 42° "}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — in effect — ends in 8h:43m:13s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":20,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4841 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🚨 4 inbound","inboundMax":52,"inboundN":12,"directN":223,"directMax":52,"windows":"0-262m/52dBZ/221c"}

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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52128639634 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
