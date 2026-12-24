# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T00:16:13.604Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.f2ca60`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":58293,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":8.34,"dir":100,"gustKmh":8.34,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798071407424,"lat":34.607286,"lon":-83.506403},"wind":[8.34,100],"cur":{"t":14.45,"feels":14.449999999999998,"rh":97,"p":1004.8,"cloud":100,"gust":8.34,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":46.57841666666667,"modelFields":[],"at":1798071407424}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 47 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 19:00 · model run time not provided","stormCount":11011,"version":"StormTracker v8.49"}`
- seconds to data: 32
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 50°/68mph · LLJ 15°/21 · downwind(LINE) 56°/120 · upwind 63°/53
- log: [Pirate] next hour: Rain ending in 34 min. · cache miss
- log: [Pirate] minutes in/h: 0.0295 0.0317 0.0341 0.0366 0.0393 0.0451 0.0517 0.0593 0.0680 0.0779 0.0894 0.1024 0.1174 0.1347 0.1544 0.1192 0.0920 0.0710 0.0548 0.0423 0.0326 0.0252 0.0194 0.0150 0.0116 0.0094 0.0076 0.0062 0.0050 0.0041 0.0033 
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 55°/49mph median of 6 x 20-min pairs (52°/52@4260b, 51°/53@4429b, 51°/53@4297b, 57°/44@4267b, 87°/21@4301b, 61°/44@4483b)
- log: [ltg] WarPulse (shared): 127 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":58293,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":8.34,"dir":100,"gustKmh":8.34,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798071407424,"lat":34.607286,"lon":-83.506403},"wind":[8.34,100],"cur":{"t":14.45,"feels":14.449999999999998,"rh":97,"p":1004.8,"cloud":100,"gust":8.34,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":46.57841666666667,"modelFields":[],"at":1798071407424}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 47 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 19:00 · model run time not provided","stormCount":11011,"version":"StormTracker v8.49"}
- scan dump a: 58293 pts
- log: [STcmp] {"T":"58.0°","FL":"58.0 °F","RH":"97%","DP":"57.2 °F","W":"5.2 mph","D":"E (100°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧70% 57° 46° NW"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"🌊 NWS: Flood Watch — in effect — ends in 17h:42m:50s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 10:00 AM –"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":13,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3888 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KGVL+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":35,"inboundN":12,"directN":22,"directMax":35,"windows":"5-30m/35dBZ/14c 72-79m/30dBZ/2c 141-147m/25dBZ/2c 149-152m/30dBZ/1c 176-181m/25dBZ/2c 189-192m/25dBZ/1c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (5)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51471276095 · ref claude/storm-tracker-lightning-api-ogdk1k @ f1e4a951bb601b3724c6d18fccb03c1cee63fa1b
