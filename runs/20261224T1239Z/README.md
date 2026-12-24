# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T12:38:26.218Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.c198a9`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":40802,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":29,"directMax":29,"sfcObs":{"kmh":14.824000000000002,"dir":240,"gustKmh":14.824000000000002,"src":"KAJR","distMi":7.959496767899916,"at":1798115918511,"lat":34.607286,"lon":-83.506403},"wind":[14.824000000000002,240],"cur":{"t":10.1,"feels":10.100000000000001,"rh":90,"p":1006.2,"cloud":100,"gust":14.824000000000002,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":83.64181666666667,"modelFields":[],"at":1798115918511}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 84 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 07:00 · model run time not provided","stormCount":5626,"version":"StormTracker v8.55"}`
- seconds to data: 22
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/87mph · LLJ 60°/32 · downwind(LINE) 43°/142 · upwind 39°/56
- log: [Pirate] next hour: Light rain ending in 52 min. · cache miss
- log: [Pirate] minutes in/h: 0.0192 0.0221 0.0255 0.0234 0.0215 0.0197 0.0181 0.0166 0.0152 0.0140 0.0128 0.0117 0.0108 0.0113 0.0119 0.0125 0.0132 0.0139 0.0146 0.0153 0.0161 0.0170 0.0178 0.0182 0.0186 0.0190 0.0194 0.0199 0.0203 0.0207 0.0212 
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 2 live strikes (quota cost ?)
- log: [LineMotion] rain itself (NEXRAD mosaic): 33°/76mph from 150 blocks, confidence 0.81 (not used)
- log: [LineMotion] frames: 0/6 pairs usable
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":40802,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":29,"directMax":29,"sfcObs":{"kmh":14.824000000000002,"dir":240,"gustKmh":14.824000000000002,"src":"KAJR","distMi":7.959496767899916,"at":1798115918511,"lat":34.607286,"lon":-83.506403},"wind":[14.824000000000002,240],"cur":{"t":10.1,"feels":10.100000000000001,"rh":90,"p":1006.2,"cloud":100,"gust":14.824000000000002,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":83.64181666666667,"modelFields":[],"at":1798115918511}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 84 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 07:00 · model run time not provided","stormCount":5626,"version":"StormTracker v8.55"}
- scan dump a: 40802 pts
- log: [STcmp] {"T":"50.2°","FL":"50.2 °F","RH":"90%","DP":"47.3 °F","W":"9.2 mph","D":"WSW (240°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌦️ Raining now 62° "}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Light rain moving toward you (up to 28 dBZ). ETA ⏱️27m:26s (~7:06 AM). Not dangerous, just wet. 🌂 · 🟡 41 near-miss (6-12 mi) · 🔵 817 tr"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":18,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3645 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":29,"inboundN":12,"directN":13,"directMax":29,"windows":"0-2m/29dBZ/1c 26-42m/28dBZ/7c 87-91m/27dBZ/2c 96-99m/27dBZ/2c 107-110m/27dBZ/1c"}

**Console errors (15)**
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
- `Failed to load resource: the server responded with a status of 408 ()`

**Failed requests (11)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `408 https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss → Oops... Request Timeout.`
- `FAIL net::ERR_ABORTED https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/1/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPo`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51586629899 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
