# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T12:17:46.997Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.488967`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":42965,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":33,"directMax":33,"sfcObs":{"kmh":15.75,"dir":245,"gustKmh":15.75,"src":"KAJR","distMi":7.959496767899916,"at":1798114681735,"lat":34.607286,"lon":-83.506403},"wind":[15.75,245],"cur":{"t":10.25,"feels":10.250000000000002,"rh":89,"p":1006.5,"cloud":100,"gust":15.75,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.97795,"modelFields":[],"at":1798114681735}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 07:00 · model run time not provided","stormCount":5932,"version":"StormTracker v8.55"}`
- seconds to data: 22
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/90mph · LLJ 58°/33 · downwind(LINE) 43°/148 · upwind 39°/58
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 52 min. · cache miss
- log: [Pirate] minutes in/h: 0.0238 0.0246 0.0255 0.0245 0.0234 0.0224 0.0215 0.0206 0.0197 0.0189 0.0181 0.0173 0.0166 0.0170 0.0173 0.0177 0.0181 0.0185 0.0189 0.0193 0.0197 0.0201 0.0206 0.0204 0.0203 0.0201 0.0200 0.0199 0.0197 0.0196 0.0194 
- log: [ltg] WarPulse (shared): 3 live strikes (quota cost ?)
- log: [LineMotion] rain itself (NEXRAD mosaic): 37°/75mph from 152 blocks, confidence 0.82
- log: [LineMotion] frames: 0/6 pairs usable
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":42965,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":33,"directMax":33,"sfcObs":{"kmh":15.75,"dir":245,"gustKmh":15.75,"src":"KAJR","distMi":7.959496767899916,"at":1798114681735,"lat":34.607286,"lon":-83.506403},"wind":[15.75,245],"cur":{"t":10.25,"feels":10.250000000000002,"rh":89,"p":1006.5,"cloud":100,"gust":15.75,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.97795,"modelFields":[],"at":1798114681735}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 07:00 · model run time not provided","stormCount":5932,"version":"StormTracker v8.55"}
- scan dump a: 42965 pts
- log: [STcmp] {"T":"50.5°","FL":"50.5 °F","RH":"89%","DP":"47.3 °F","W":"9.8 mph","D":"WSW (245°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌦️ Raining now 62° "}
- log: [STal] {"AL":[],"BAR":"🌧️ Moderate rain heading your way from the SW (223°) at 70 mph. Strongest 33 dBZ. ETA ⏱️NOW (~6:18 AM). Might want to grab an umbrella! ☂️ · 🟡 82 ne"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":10,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4141 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":33,"inboundN":12,"directN":16,"directMax":33,"windows":"0-3m/33dBZ/3c 44-47m/25dBZ/1c 49-52m/27dBZ/1c 102-123m/31dBZ/10c"}

**Console errors (17)**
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
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 408 ()`

**Failed requests (9)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `408 https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss → Oops... Request Timeout.`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51583270003 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
