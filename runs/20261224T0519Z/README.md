# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T05:17:48.392Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.0d2208`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":82781,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 1 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":9.266,"dir":150,"gustKmh":9.266,"src":"KAJR","distMi":7.959496767899916,"at":1798089480002,"lat":34.607286,"lon":-83.506403},"wind":[9.266,150],"cur":{"t":15.9,"feels":15.899999999999999,"rh":99,"p":1004.1,"cloud":100,"gust":9.266,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.98165,"modelFields":[],"at":1798089480003}},"hero":"Very heavy rainLIVE RADAR | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 00:00 · model run time not provided","stormCount":11297,"version":"StormTracker v8.55"}`
- seconds to data: 28
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] rain itself (NEXRAD mosaic): 43°/66mph from 227 blocks, confidence 0.76
- log: [Corfidi] mean 47°/78mph · LLJ 28°/42 · downwind(LINE) 53°/117 · upwind 66°/41
- log: [Pirate] next hour: Rain ending in 32 min, returning 1 min later. · cache miss
- log: [Pirate] minutes in/h: 0.2377 0.2377 0.2377 0.1848 0.1437 0.1117 0.0868 0.0675 0.0525 0.0408 0.0317 0.0246 0.0192 0.0164 0.0140 0.0119 0.0102 0.0087 0.0074 0.0063 0.0054 0.0046 0.0039 0.0036 0.0032 0.0028 0.0022 0.0017 0.0012 0.0008 0.0005 
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 50 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 52°/13mph median of 6 x 20-min pairs (45°/58@4789b, 46°/52@4762b, 52°/12@4613b, 57°/9@4358b, 52°/14@4345b, 51°/12@4439b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":82781,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 1 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":9.266,"dir":150,"gustKmh":9.266,"src":"KAJR","distMi":7.959496767899916,"at":1798089480002,"lat":34.607286,"lon":-83.506403},"wind":[9.266,150],"cur":{"t":15.9,"feels":15.899999999999999,"rh":99,"p":1004.1,"cloud":100,"gust":9.266,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.98165,"modelFields":[],"at":1798089480003}},"hero":"Very heavy rainLIVE RADAR | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 00:00 · model run time not provided","stormCount":11297,"version":"StormTracker v8.55"}
- scan dump a: 82781 pts
- log: [STcmp] {"T":"60.6°","FL":"60.6 °F","RH":"99%","DP":"60.4 °F","W":"5.8 mph","D":"SSE (150°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌦️ Raining now 61° "}
- log: [STal] {"AL":[],"BAR":"⚠️ Strong storm (45 dBZ) over you, heading for you at 60 mph. Use caution.│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood ch"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":21,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4465 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🚨 1 inbound","inboundMax":45,"inboundN":12,"directN":32,"directMax":45,"windows":"0-22m/45dBZ/15c 52-63m/28dBZ/6c 66-69m/26dBZ/1c 84-102m/38dBZ/8c 149-152m/27dBZ/1c 155-158m/27dBZ/1c"}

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

**Failed requests (9)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51516365204 · ref claude/storm-tracker-lightning-api-ogdk1k @ d51dc65b63334bbe586a621c5dbe8999db58e4d8
