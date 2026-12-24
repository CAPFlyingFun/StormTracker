# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T18:59:28.558Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.43a563`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":23993,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":36,"directMax":36,"sfcObs":{"kmh":13.888000000000002,"dir":260,"gustKmh":13.888000000000002,"src":"KAJR","distMi":7.959496767899916,"at":1798138789163,"lat":34.607286,"lon":-83.506403},"wind":[13.888000000000002,260],"cur":{"t":7.65,"feels":5.188448474511868,"rh":59,"p":1008.9,"cloud":75,"gust":13.888000000000002,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":44.735033333333334,"modelFields":[],"at":1798138789163}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KAJR · 8 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 13:00 · model run time not provided","stormCount":6260,"version":"StormTracker v8.56"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 44°/98mph · LLJ 83°/34 · downwind(LINE) 37°/171 · upwind 27°/75
- log: [LineMotion] rain itself (NEXRAD mosaic): 37°/75mph from 137 blocks, confidence 0.69
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 38°/92mph median of 2 x 20-min pairs (38°/97@2600b, 39°/87@2352b)
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.1158 0.1077 0.1077 0.1077 0.1077 0.1077 0.1077 0.1077 0.1077 0.1077 0.1077 0.1077 0.1003 0.0933 0.0868 0.0808 0.0752 0.0700 0.0651 0.0606 0.0564 0.0525 0.0468 0.0417 0.0371 0.0331 0.0295 0.0263 0.0234 0.0209 0.0186 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":23993,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":36,"directMax":36,"sfcObs":{"kmh":13.888000000000002,"dir":260,"gustKmh":13.888000000000002,"src":"KAJR","distMi":7.959496767899916,"at":1798138789163,"lat":34.607286,"lon":-83.506403},"wind":[13.888000000000002,260],"cur":{"t":7.65,"feels":5.188448474511868,"rh":59,"p":1008.9,"cloud":75,"gust":13.888000000000002,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":44.735033333333334,"modelFields":[],"at":1798138789163}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KAJR · 8 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 13:00 · model run time not provided","stormCount":6260,"version":"StormTracker v8.56"}
- scan dump a: 23993 pts
- log: [STcmp] {"T":"45.8°","FL":"41.3 °F","RH":"59%","DP":"32.4 °F","W":"8.6 mph","D":"W (260°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ Raining now 62° 3"}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 33 dBZ). ETA ⏱️0m:25s (~1:00 PM). Not dangerous, just wet. 🌂 · 🟡 133 near-miss (6-12 mi) · 🔵 130"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":24,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4086 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":36,"inboundN":12,"directN":32,"directMax":36,"windows":"0-24m/37dBZ/19c 55-58m/25dBZ/1c 62-65m/25dBZ/1c 73-76m/25dBZ/1c 81-84m/25dBZ/1c 96-100m/25dBZ/2c 102-108m/26dBZ/3c 151-160m/29dBZ/4c"}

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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51648555831 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
