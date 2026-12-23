# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T20:14:34.789Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.83aebb`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":29161,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":11.120000000000001,"dir":65,"gustKmh":11.120000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798056891485,"lat":34.607286,"lon":-83.506403},"wind":[11.120000000000001,65],"cur":{"t":13.95,"feels":13.95,"rh":97,"p":1006.2,"cloud":100,"gust":11.120000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":59.78378333333333,"modelFields":[],"at":1798056891485}},"hero":"Light Drizzle | Measured · KAJR · 8 mi · 60 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 15:00 · model run time not provided","stormCount":9672,"version":"StormTracker v8.43"}`
- seconds to data: 23
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 38°/44mph · LLJ 0°/22 · downwind(LINE) 48°/72 · upwind 64°/30
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 16 min. · cache miss
- log: [Pirate] minutes in/h: 0.0042 0.0054 0.0071 0.0093 0.0121 0.0158 0.0206 0.0158 0.0121 0.0093 0.0071 0.0054 0.0042 0.0032 0.0018 0.0007 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [ltg] WarPulse (shared): 40 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":29161,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":11.120000000000001,"dir":65,"gustKmh":11.120000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798056891485,"lat":34.607286,"lon":-83.506403},"wind":[11.120000000000001,65],"cur":{"t":13.95,"feels":13.95,"rh":97,"p":1006.2,"cloud":100,"gust":11.120000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":59.78378333333333,"modelFields":[],"at":1798056891485}},"hero":"Light Drizzle | Measured · KAJR · 8 mi · 60 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 15:00 · model run time not provided","stormCount":9672,"version":"StormTracker v8.43"}
- log: [LineMotion] frames (NEXRAD mosaic): 63°/23mph median of 6 x 20-min pairs (54°/39@3649b, 53°/38@3599b, 60°/27@3496b, 67°/20@3010b, 70°/18@2957b, 59°/15@2896b)
- scan dump a: 29161 pts
- log: [STcmp] {"T":"57.1°","FL":"57.1 °F","RH":"97%","DP":"56.3 °F","W":"6.9 mph","D":"ENE (65°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 58° 46° N"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"⚠️ NWS: Flood Watch in effect│🌧️ 12 rain areas moving toward you (35 dBZ). ETA ⏱️5h:31m:33s (~7:46 PM). · 🟡 49 near-miss (6-12 mi) · 🔵 451 tracking"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":17,"lastNewAlert":null,"scanEveryMin":5}
- sonar card text saved (3635 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟢 12 inbound","inboundMax":35,"inboundN":12,"directN":15,"directMax":35,"windows":"330-333m/25dBZ/2c 339-346m/25dBZ/2c 348-382m/35dBZ/11c"}

**Console errors (17)**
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
- `Failed to load resource: the server responded with a status of 408 ()`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `408 https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss → Oops... Request Timeout.`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&daily=precipitation_sum&past_days=30&forecast_days=0&timezone=auto`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/elevation?latitude=34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.3448,34.3448,34.3448,34.3448,34.3448`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51428149693 · ref claude/storm-tracker-lightning-api-ogdk1k @ 45efb437750949929519bc155ed279a56849221a
