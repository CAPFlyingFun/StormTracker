# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T23:58:59.262Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.cb4705`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":60956,"maxDbz":55,"radarSource":"nexrad","wxSource":"AWC·KAJR [GFS+HRRR]","pill":"🟡 1 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":11.112,"dir":60,"gustKmh":11.112,"src":"KAJR","distMi":7.813215884847895,"at":1798070357803,"lat":34.607286,"lon":-83.506403},"wind":[11.112,60],"cur":{"t":14.1,"feels":14.099999999999998,"rh":99,"p":1004.5,"cloud":100,"gust":11.112,"obs":{"src":"KAJR","distMi":7.813215884847895,"ageMin":24.173583333333333,"modelFields":[],"at":1798070357804}},"hero":"Overcast | Measured · KAJR · 8 mi · 24 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 18:00 · model run time not provided","stormCount":11183,"version":"StormTracker v8.49"}`
- seconds to data: 26
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 48°/60mph · LLJ 0°/28 · downwind(LINE) 60°/104 · upwind 75°/46
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Rain ending in 41 min. · cache miss
- log: [Pirate] minutes in/h: 0.0382 0.0423 0.0426 0.0429 0.0432 0.0435 0.0438 0.0441 0.0445 0.0448 0.0451 0.0454 0.0393 0.0341 0.0295 0.0255 0.0221 0.0192 0.0166 0.0144 0.0124 0.0108 0.0140 0.0181 0.0234 0.0304 0.0393 0.0510 0.0660 0.0856 0.1109 
- log: [ltg] WarPulse (shared): 142 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 60°/45mph median of 6 x 20-min pairs (51°/53@4297b, 57°/44@4267b, 87°/21@4301b, 61°/44@4483b, 61°/44@4599b, 60°/48@4320b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":60956,"maxDbz":55,"radarSource":"nexrad","wxSource":"AWC·KAJR [GFS+HRRR]","pill":"🟡 1 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":11.112,"dir":60,"gustKmh":11.112,"src":"KAJR","distMi":7.813215884847895,"at":1798070357803,"lat":34.607286,"lon":-83.506403},"wind":[11.112,60],"cur":{"t":14.1,"feels":14.099999999999998,"rh":99,"p":1004.5,"cloud":100,"gust":11.112,"obs":{"src":"KAJR","distMi":7.813215884847895,"ageMin":24.173583333333333,"modelFields":[],"at":1798070357804}},"hero":"Overcast | Measured · KAJR · 8 mi · 24 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 18:00 · model run time not provided","stormCount":11183,"version":"StormTracker v8.49"}
- scan dump a: 60956 pts
- log: [STcmp] {"T":"57.4°","FL":"57.4 °F","RH":"99%","DP":"57.2 °F","W":"6.9 mph","D":"ENE (60°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧80% 57° 46° NW"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"⚠️ NWS: Flood Watch in effect│🌧️ Moderate rain moving toward you (35 dBZ). ETA ⏱️18m:27s (~6:18 PM). · 🟡 157 near-miss (6-12 mi) · 🔵 716 tracking ("}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":17,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3931 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟡 1 inbound","inboundMax":45,"inboundN":12,"directN":50,"directMax":45,"windows":"5-8m/25dBZ/1c 13-20m/25dBZ/4c 24-27m/25dBZ/1c 30-33m/25dBZ/1c 46-58m/30dBZ/5c 112-115m/30dBZ/1c 119-132m/45dBZ/8c 175-254m/35dBZ/29c"}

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

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51468520113 · ref claude/storm-tracker-lightning-api-ogdk1k @ f1e4a951bb601b3724c6d18fccb03c1cee63fa1b
