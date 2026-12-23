# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T16:42:23.485Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.7a0639`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":36177,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":11.118,"dir":95,"gustKmh":11.118,"src":"KAJR","distMi":7.959496767899916,"at":1798044171717,"lat":34.607286,"lon":-83.506403},"wind":[11.118,95],"cur":{"t":12.7,"feels":12.7,"rh":99,"p":1009.6,"cloud":100,"gust":11.118,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":27.685066666666668,"modelFields":[],"at":1798044171717}},"hero":"Light Rain | Measured · KAJR · 8 mi · 28 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 11:00 · model run time not provided","stormCount":11797,"version":"StormTracker v8.40"}`
- seconds to data: 47
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 38°/51mph · LLJ 5°/20 · downwind(LINE) 46°/86 · upwind 56°/36
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0371 0.0374 0.0377 0.0380 0.0382 0.0385 0.0388 0.0391 0.0393 0.0432 0.0474 0.0521 0.0572 0.0628 0.0690 0.0757 0.0831 0.0913 0.1003 0.0981 0.0960 0.0940 0.0920 0.0900 0.0881 0.0862 0.0844 0.0826 0.0808 0.0791 0.0774 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] frames (RainViewer): 40°/35mph median of 6 x 20-min pairs (44°/30@6792b, 41°/35@6659b, 39°/38@7082b, 35°/41@7061b, 40°/36@6861b, 40°/33@6955b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 3 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":36177,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":11.118,"dir":95,"gustKmh":11.118,"src":"KAJR","distMi":7.959496767899916,"at":1798044171717,"lat":34.607286,"lon":-83.506403},"wind":[11.118,95],"cur":{"t":12.7,"feels":12.7,"rh":99,"p":1009.6,"cloud":100,"gust":11.118,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":27.685066666666668,"modelFields":[],"at":1798044171717}},"hero":"Light Rain | Measured · KAJR · 8 mi · 28 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 11:00 · model run time not provided","stormCount":11797,"version":"StormTracker v8.40"}
- scan dump a: 36177 pts
- log: [STcmp] {"T":"54.9°","FL":"54.9 °F","RH":"99%","DP":"54.5 °F","W":"6.9 mph","D":"E (95°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 58° 46° N"}
- sonar card text saved (4357 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":45,"inboundN":12,"directN":93,"directMax":45,"windows":"11-60m/30dBZ/20c 66-69m/25dBZ/1c 73-131m/35dBZ/25c 134-185m/30dBZ/20c 188-210m/35dBZ/9c 240-246m/25dBZ/2c 249-252m/25dBZ/1c 259-293m/45dBZ/14c 295-298m/25dBZ/1c"}

**Console errors (12)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-23T15:17:40Z&end=2026-12-23T16:42:40Z`
- `FAIL net::ERR_ABORTED https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/1/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPo`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-23T15:23:09Z&end=2026-12-23T16:43:09Z`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51384835249 · ref claude/storm-tracker-lightning-api-ogdk1k @ e2e7a89b7f5cd863759421f346e93a9242cec7f2
