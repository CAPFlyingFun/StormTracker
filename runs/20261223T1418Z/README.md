# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T14:17:52.400Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.66600e`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":82986,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 12 inbound","inboundMax":55,"directMax":55,"sfcObs":{"kmh":8.33,"dir":85,"gustKmh":8.33,"src":"KAJR","distMi":7.959496767899916,"at":1798035494654,"lat":34.607286,"lon":-83.506403},"wind":[8.33,85],"cur":{"t":12,"feels":12,"rh":97,"p":1011.9,"cloud":100,"gust":8.33,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":63.06021666666667,"modelFields":[],"at":1798035494654}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 09:00 · model run time not provided","stormCount":13910,"version":"StormTracker v8.40"}`
- seconds to data: 30
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 36°/47mph · LLJ 353°/41 · downwind(LINE) 59°/70 · upwind 94°/33
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0540 0.0593 0.0651 0.0624 0.0597 0.0572 0.0548 0.0525 0.0502 0.0481 0.0461 0.0441 0.0423 0.0414 0.0405 0.0396 0.0388 0.0380 0.0371 0.0363 0.0356 0.0348 0.0341 0.0336 0.0331 0.0326 0.0322 0.0317 0.0313 0.0308 0.0304 
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 41°/31mph median of 6 x 20-min pairs (42°/31@5446b, 41°/34@5498b, 41°/30@5681b, 39°/31@5824b, 41°/34@5505b, 42°/31@5893b)
- log: [ltg] WarPulse (shared): 4 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":82986,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 12 inbound","inboundMax":55,"directMax":55,"sfcObs":{"kmh":8.33,"dir":85,"gustKmh":8.33,"src":"KAJR","distMi":7.959496767899916,"at":1798035494654,"lat":34.607286,"lon":-83.506403},"wind":[8.33,85],"cur":{"t":12,"feels":12,"rh":97,"p":1011.9,"cloud":100,"gust":8.33,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":63.06021666666667,"modelFields":[],"at":1798035494654}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 09:00 · model run time not provided","stormCount":13910,"version":"StormTracker v8.40"}
- scan dump a: 82986 pts
- log: [STcmp] {"T":"53.6°","FL":"53.6 °F","RH":"97%","DP":"52.7 °F","W":"5.2 mph","D":"E (85°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 61° 46° N"}
- sonar card text saved (4061 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🚨 12 inbound","inboundMax":55,"inboundN":12,"directN":178,"directMax":55,"windows":"0-9m/25dBZ/4c 11-23m/25dBZ/5c 28-31m/25dBZ/1c 37-40m/25dBZ/1c 57-60m/25dBZ/1c 63-82m/35dBZ/7c 90-125m/30dBZ/15c 127-145m/35dBZ/7c 147-195m/42dBZ/25c 198-205m/30dBZ/3c 208-329m/55dBZ/110c"}

**Console errors (9)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 408 ()`

**Failed requests (6)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `408 https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss → Oops... Request Timeout.`
- `FAIL net::ERR_ABORTED https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/4/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPo`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51353913653 · ref claude/storm-tracker-lightning-api-ogdk1k @ e2e7a89b7f5cd863759421f346e93a9242cec7f2
