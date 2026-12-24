# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T18:38:05.379Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.917309`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":22367,"maxDbz":50,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":37,"directMax":37,"sfcObs":{"kmh":13.898,"dir":275,"gustKmh":13.898,"src":"KAJR","distMi":7.959496767899916,"at":1798137504249,"lat":34.607286,"lon":-83.506403},"wind":[13.898,275],"cur":{"t":7.949999999999999,"feels":5.554514721533117,"rh":67,"p":1007.2,"cloud":0,"gust":13.898,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":83.39485,"modelFields":[],"at":1798137504249}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 83 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 13:00 · model run time not provided","stormCount":5880,"version":"StormTracker v8.56"}`
- seconds to data: 22
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 44°/98mph · LLJ 83°/34 · downwind(LINE) 37°/171 · upwind 27°/75
- log: [LineMotion] rain itself (NEXRAD mosaic): 39°/77mph from 146 blocks, confidence 0.67
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0660 0.0656 0.0651 0.0705 0.0763 0.0826 0.0894 0.0967 0.1047 0.1133 0.1226 0.1327 0.1437 0.1318 0.1209 0.1109 0.1017 0.0933 0.0856 0.0785 0.0720 0.0660 0.0606 0.0628 0.0651 0.0675 0.0700 0.0725 0.0752 0.0779 0.0808 
- log: [ltg] WarPulse (shared): 2 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 26°/61mph median of 2 x 20-min pairs (31°/71@1785b, 18°/52@1859b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":22367,"maxDbz":50,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":37,"directMax":37,"sfcObs":{"kmh":13.898,"dir":275,"gustKmh":13.898,"src":"KAJR","distMi":7.959496767899916,"at":1798137504249,"lat":34.607286,"lon":-83.506403},"wind":[13.898,275],"cur":{"t":7.949999999999999,"feels":5.554514721533117,"rh":67,"p":1007.2,"cloud":0,"gust":13.898,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":83.39485,"modelFields":[],"at":1798137504249}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 83 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 13:00 · model run time not provided","stormCount":5880,"version":"StormTracker v8.56"}
- scan dump a: 22367 pts
- log: [STcmp] {"T":"46.3°","FL":"42.0 °F","RH":"67%","DP":"35.8 °F","W":"8.6 mph","D":"W (275°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ Raining now 62° 3"}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 37 dBZ). ETA ⏱️6m:24s (~12:45 PM). Not dangerous, just wet. 🌂 · 🟡 261 near-miss (6-12 mi) · 🔵 12"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":4,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4172 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":37,"inboundN":12,"directN":73,"directMax":37,"windows":"0-167m/37dBZ/73c"}

**Console errors (16)**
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
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51645356318 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
