# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T05:17:22.477Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.86881f`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":42120,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 6 inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":13.886,"dir":55,"gustKmh":25.928,"src":"KAJR","distMi":7.959496767899916,"at":1798003060003,"lat":34.607286,"lon":-83.506403},"wind":[13.886,55],"cur":{"t":8.05,"feels":5.678745046479171,"rh":96,"p":1018,"cloud":100,"gust":25.928,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.5379,"modelFields":[],"at":1798003060003}},"hero":"Snow | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 00:00 · model run time not provided","stormCount":3547,"version":"StormTracker v8.39"}`
- seconds to data: 25
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 34°/41mph · LLJ 342°/45 · downwind(LINE) 67°/65 · upwind 103°/38
- log: [LineMotion] frames (NEXRAD mosaic): 16°/42mph median of 6 x 20-min pairs (18°/41@1220b, 16°/43@1234b, 16°/46@1147b, 17°/37@1032b, 14°/36@1066b, 8°/45@1055b)
- radar scan finished
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: Drizzle ending in 3 min, returning 1 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0009 0.0005 0.0002 0.0000 0.0004 0.0009 0.0016 0.0026 0.0033 0.0039 0.0046 0.0054 0.0064 0.0075 0.0078 0.0081 0.0084 0.0087 0.0090 0.0093 0.0097 0.0100 0.0104 0.0108 0.0088 0.0072 0.0059 0.0048 0.0039 0.0032 0.0022 
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":42120,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 6 inbound","inboundMax":30,"directMax":30,"sfcObs":{"kmh":13.886,"dir":55,"gustKmh":25.928,"src":"KAJR","distMi":7.959496767899916,"at":1798003060003,"lat":34.607286,"lon":-83.506403},"wind":[13.886,55],"cur":{"t":8.05,"feels":5.678745046479171,"rh":96,"p":1018,"cloud":100,"gust":25.928,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.5379,"modelFields":[],"at":1798003060003}},"hero":"Snow | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 00:00 · model run time not provided","stormCount":3547,"version":"StormTracker v8.39"}
- scan dump a: 42120 pts
- log: [STcmp] {"T":"46.5°","FL":"42.2 °F","RH":"96%","DP":"45.3 °F","W":"8.6 mph","D":"NE (55°)","G":"16.1 mph","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 63° 47° N"}
- sonar card text saved (4041 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟢 6 inbound","inboundMax":30,"inboundN":6,"directN":6,"directMax":30,"windows":"14-17m/25dBZ/1c 314-320m/30dBZ/3c 337-340m/30dBZ/1c 346-349m/25dBZ/1c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (4)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51254733767 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6163b936ae5dc354ee16ec956a64fc5c12870840
