# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T04:17:29.118Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.8195ff`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":7973,"maxDbz":45,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 6 inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":12.962,"dir":50,"gustKmh":12.962,"src":"KAJR","distMi":7.959496767899916,"at":1797999468171,"lat":34.607286,"lon":-83.506403},"wind":[12.962,50],"cur":{"t":8.3,"feels":6.119769914717344,"rh":90,"p":1018.4,"cloud":100,"gust":12.962,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.7996,"modelFields":[],"at":1797999468171}},"hero":"Light Rain | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 23:00 · model run time not provided","stormCount":2790,"version":"StormTracker v8.39"}`
- seconds to data: 20
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 38°/37mph · LLJ 336°/38 · downwind(LINE) 68°/66 · upwind 98°/39
- log: [LineMotion] frames (NEXRAD mosaic): 13°/34mph median of 6 x 20-min pairs (14°/34@901b, 11°/36@905b, 11°/37@765b, 9°/32@795b, 16°/35@702b, 14°/33@685b)
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 23 min, returning 1 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0097 0.0128 0.0168 0.0221 0.0206 0.0192 0.0178 0.0166 0.0154 0.0144 0.0134 0.0124 0.0116 0.0108 0.0088 0.0072 0.0059 0.0048 0.0039 0.0032 0.0022 0.0012 0.0005 0.0000 0.0007 0.0017 0.0031 0.0040 0.0052 0.0068 0.0088 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":7973,"maxDbz":45,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 6 inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":12.962,"dir":50,"gustKmh":12.962,"src":"KAJR","distMi":7.959496767899916,"at":1797999468171,"lat":34.607286,"lon":-83.506403},"wind":[12.962,50],"cur":{"t":8.3,"feels":6.119769914717344,"rh":90,"p":1018.4,"cloud":100,"gust":12.962,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.7996,"modelFields":[],"at":1797999468171}},"hero":"Light Rain | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 23:00 · model run time not provided","stormCount":2790,"version":"StormTracker v8.39"}
- scan dump a: 7973 pts
- log: [STcmp] {"T":"46.9°","FL":"43.0 °F","RH":"90%","DP":"44.2 °F","W":"8.1 mph","D":"NE (50°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/22 🌦️ 💧100% 58° 31° N"}
- sonar card text saved (4218 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟢 6 inbound","inboundMax":30,"inboundN":6,"directN":6,"directMax":30,"windows":"9-12m/30dBZ/1c 106-109m/25dBZ/1c 232-237m/30dBZ/2c 313-320m/30dBZ/2c"}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 408 ()`
- `Failed to load resource: the server responded with a status of 408 ()`

**Failed requests (9)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `408 https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss → Oops... Request Timeout.`
- `408 https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss → Oops... Request Timeout.`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51245482606 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6163b936ae5dc354ee16ec956a64fc5c12870840
