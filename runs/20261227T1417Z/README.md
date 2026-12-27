# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T14:16:02.206Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.83ef7a`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":15138,"maxDbz":51,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":41,"directMax":41,"sfcObs":{"kmh":3.704,"dir":30,"gustKmh":3.704,"src":"KAJR","distMi":7.959496767899916,"at":1798380981723,"lat":34.607286,"lon":-83.506403},"wind":[3.704,30],"cur":{"t":3.9499999999999997,"feels":3.9499999999999997,"rh":62,"p":1020.4,"cloud":100,"gust":3.704,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":41.36201666666667,"modelFields":[],"at":1798380981724}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 41 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 09:00 · model run time not provided","stormCount":5825,"version":"StormTracker v8.72"}`
- seconds to data: 21
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 35°/54mph · LLJ 6°/25 · downwind(LINE) 43°/87 · upwind 56°/35
- radar scan finished
- startup screen gone
- log: [LineMotion] rain itself (NEXRAD mosaic): 41°/40mph from 187 blocks, confidence 0.7
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0615 0.0646 0.0680 0.0715 0.0752 0.0757 0.0763 0.0768 0.0774 0.0779 0.0785 0.0791 0.0796 0.0802 0.0808 0.0837 0.0868 0.0900 0.0933 0.0967 0.1003 0.1039 0.1077 0.1117 0.1158 0.1209 0.1262 0.1318 0.1376 0.1437 0.1500 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 80°/26mph median of 6 x 20-min pairs (72°/30@4843b, 73°/26@5055b, 80°/27@5090b, 87°/27@5243b, 88°/22@5312b, 80°/24@5355b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":15138,"maxDbz":51,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":41,"directMax":41,"sfcObs":{"kmh":3.704,"dir":30,"gustKmh":3.704,"src":"KAJR","distMi":7.959496767899916,"at":1798380981723,"lat":34.607286,"lon":-83.506403},"wind":[3.704,30],"cur":{"t":3.9499999999999997,"feels":3.9499999999999997,"rh":62,"p":1020.4,"cloud":100,"gust":3.704,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":41.36201666666667,"modelFields":[],"at":1798380981724}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 41 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 09:00 · model run time not provided","stormCount":5825,"version":"StormTracker v8.72"}
- scan dump a: 15138 pts
- log: [STcmp] {"T":"39.1°","FL":"39.1 °F","RH":"62%","DP":"27.3 °F","W":"2.3 mph","D":"NNE (30°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌫️ Raining now 42° "}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — in effect — ends in 9h:43m:15s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":18,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4205 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":41,"inboundN":12,"directN":70,"directMax":41,"windows":"0-204m/39dBZ/50c 213-221m/32dBZ/3c 224-257m/41dBZ/16c"}

**Console errors (15)**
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
- `Failed to load resource: the server responded with a status of 408 ()`

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `408 https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss → Oops... Request Timeout.`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52121283078 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
