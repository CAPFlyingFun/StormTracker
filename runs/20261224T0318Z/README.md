# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T03:17:31.769Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.921656`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":75421,"maxDbz":57,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟡 1 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":3.704,"dir":75,"gustKmh":3.704,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798082266956,"lat":34.607286,"lon":-83.506403},"wind":[3.704,75],"cur":{"t":14.75,"feels":14.75,"rh":100,"p":1005.2,"cloud":100,"gust":3.704,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":62.78256666666667,"modelFields":[],"at":1798082266956}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 22:00 · model run time not provided","stormCount":10833,"version":"StormTracker v8.53"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 47°/74mph · LLJ 15°/28 · downwind(LINE) 54°/126 · upwind 63°/53
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 33 min. · cache miss
- log: [Pirate] minutes in/h: 0.0065 0.0063 0.0062 0.0061 0.0063 0.0065 0.0067 0.0070 0.0073 0.0075 0.0078 0.0081 0.0084 0.0087 0.0106 0.0130 0.0159 0.0194 0.0238 0.0291 0.0356 0.0435 0.0532 0.0651 0.0445 0.0304 0.0207 0.0142 0.0097 0.0066 0.0045 
- log: [ltg] WarPulse (shared): 32 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 78°/18mph median of 6 x 20-min pairs (88°/16@4499b, 84°/17@4940b, 69°/23@5079b, 74°/20@5343b, 83°/14@5473b, 73°/19@5905b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":75421,"maxDbz":57,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟡 1 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":3.704,"dir":75,"gustKmh":3.704,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798082266956,"lat":34.607286,"lon":-83.506403},"wind":[3.704,75],"cur":{"t":14.75,"feels":14.75,"rh":100,"p":1005.2,"cloud":100,"gust":3.704,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":62.78256666666667,"modelFields":[],"at":1798082266956}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 22:00 · model run time not provided","stormCount":10833,"version":"StormTracker v8.53"}
- scan dump a: 75421 pts
- log: [STcmp] {"T":"58.5°","FL":"58.5 °F","RH":"100%","DP":"58.5 °F","W":"2.3 mph","D":"ENE (75°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧60% 59° 46° NW"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"⚠️ NWS: Flood Watch in effect│🌧️ 1 storm moving toward you (up to 42 dBZ). First cell center ETA ⏱️2h:12m:31s (~11:30 PM). · 🟡 60 near-miss (6-12 mi"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":20,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4214 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🟡 1 inbound","inboundMax":42,"inboundN":11,"directN":11,"directMax":42,"windows":"131-138m/29dBZ/3c 196-199m/28dBZ/1c 204-214m/42dBZ/7c"}

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (9)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51498958825 · ref claude/storm-tracker-lightning-api-ogdk1k @ a232dd81c550153f2761d8ac59155566d76d1d24
