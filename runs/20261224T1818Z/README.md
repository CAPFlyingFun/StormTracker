# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T18:17:22.717Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.d4dc1a`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":20829,"maxDbz":52,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":38,"directMax":38,"sfcObs":{"kmh":14.824000000000002,"dir":270,"gustKmh":14.824000000000002,"src":"KAJR","distMi":7.959496767899916,"at":1798136259797,"lat":34.607286,"lon":-83.506403},"wind":[14.824000000000002,270],"cur":{"t":7.949999999999999,"feels":5.424705986630071,"rh":67,"p":1007.9,"cloud":0,"gust":14.824000000000002,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.659533333333336,"modelFields":[],"at":1798136259798}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 13:00 · model run time not provided","stormCount":5463,"version":"StormTracker v8.56"}`
- seconds to data: 20
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 44°/98mph · LLJ 83°/34 · downwind(LINE) 37°/171 · upwind 28°/75
- radar scan finished
- startup screen gone
- log: [LineMotion] rain itself (NEXRAD mosaic): 39°/77mph from 138 blocks, confidence 0.66
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0231 0.0228 0.0224 0.0221 0.0226 0.0231 0.0236 0.0241 0.0246 0.0252 0.0257 0.0263 0.0269 0.0275 0.0291 0.0308 0.0326 0.0346 0.0366 0.0388 0.0411 0.0435 0.0461 0.0488 0.0502 0.0517 0.0532 0.0548 0.0564 0.0580 0.0597 
- log: [ltg] WarPulse (shared): 4 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 29°/65mph median of 4 x 20-min pairs (31°/71@1785b, 18°/52@1859b, 25°/61@1857b, 39°/75@1890b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":20829,"maxDbz":52,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":38,"directMax":38,"sfcObs":{"kmh":14.824000000000002,"dir":270,"gustKmh":14.824000000000002,"src":"KAJR","distMi":7.959496767899916,"at":1798136259797,"lat":34.607286,"lon":-83.506403},"wind":[14.824000000000002,270],"cur":{"t":7.949999999999999,"feels":5.424705986630071,"rh":67,"p":1007.9,"cloud":0,"gust":14.824000000000002,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.659533333333336,"modelFields":[],"at":1798136259798}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 13:00 · model run time not provided","stormCount":5463,"version":"StormTracker v8.56"}
- scan dump a: 20829 pts
- log: [STcmp] {"T":"46.3°","FL":"41.8 °F","RH":"67%","DP":"35.8 °F","W":"9.2 mph","D":"W (270°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ Raining now 62° 3"}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 38 dBZ). ETA ⏱️7m:27s (~12:25 PM). Not dangerous, just wet. 🌂 · 🟡 341 near-miss (6-12 mi) · 🔵 10"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":17,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4150 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":38,"inboundN":12,"directN":98,"directMax":38,"windows":"0-94m/34dBZ/65c 97-103m/27dBZ/3c 106-118m/26dBZ/6c 127-155m/38dBZ/23c"}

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

**Failed requests (8)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51642157416 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
