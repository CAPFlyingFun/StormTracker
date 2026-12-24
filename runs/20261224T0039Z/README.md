# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T00:38:49.515Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.d335e2`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":28106,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":11.11,"dir":125,"gustKmh":11.11,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798072755591,"lat":34.607286,"lon":-83.506403},"wind":[11.11,125],"cur":{"t":14.3,"feels":14.300000000000002,"rh":98,"p":1005.2,"cloud":100,"gust":11.11,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":34.1866,"modelFields":[],"at":1798072755591}},"hero":"Rain | Measured · KGVL+KAJR · 30 mi · 34 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 19:00 · model run time not provided","stormCount":9760,"version":"StormTracker v8.49"}`
- seconds to data: 23
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 50°/68mph · LLJ 15°/21 · downwind(LINE) 56°/120 · upwind 63°/53
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Drizzle ending in 21 min. · cache miss
- log: [Pirate] minutes in/h: 0.0117 0.0100 0.0089 0.0078 0.0069 0.0061 0.0054 0.0048 0.0043 0.0038 0.0033 0.0030 0.0025 0.0020 0.0017 0.0013 0.0010 0.0008 0.0005 0.0003 0.0002 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [ltg] WarPulse (shared): 203 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 54°/48mph median of 6 x 20-min pairs (56°/43@4593b, 55°/44@4463b, 52°/52@4260b, 51°/53@4429b, 51°/53@4297b, 57°/44@4267b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":28106,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":11.11,"dir":125,"gustKmh":11.11,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798072755591,"lat":34.607286,"lon":-83.506403},"wind":[11.11,125],"cur":{"t":14.3,"feels":14.300000000000002,"rh":98,"p":1005.2,"cloud":100,"gust":11.11,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":34.1866,"modelFields":[],"at":1798072755591}},"hero":"Rain | Measured · KGVL+KAJR · 30 mi · 34 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 19:00 · model run time not provided","stormCount":9760,"version":"StormTracker v8.49"}
- scan dump a: 28106 pts
- log: [STcmp] {"T":"57.7°","FL":"57.7 °F","RH":"98%","DP":"57.2 °F","W":"6.9 mph","D":"SE (125°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧70% 59° 46° NW"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"🌊 NWS: Flood Watch — in effect — ends in 17h:20m:23s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 10:00 AM –"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":10,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3878 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KGVL+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":30,"inboundN":11,"directN":11,"directMax":30,"windows":"142-164m/30dBZ/11c"}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.spc.noaa.gov/products/md/' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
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

**Failed requests (13)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.spc.noaa.gov/products/md/`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&daily=precipitation_sum&past_days=30&forecast_days=0&timezone=auto`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/elevation?latitude=34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.3448,34.3448,34.3448,34.3448,34.3448`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51474831222 · ref claude/storm-tracker-lightning-api-ogdk1k @ 437adff08e086714c4256d8a8bb1820c31bd108f
