# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T16:06:21.825Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.081e87`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.6544804,"lon":-83.6349252,"scanRadius":200,"rawScanPts":36095,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":8.33,"dir":95,"gustKmh":8.33,"src":"KAJR","distMi":11.634727778367868,"at":1798042014187,"lat":34.6544804,"lon":-83.6349252},"wind":[8.33,95],"cur":{"t":12.3,"feels":12.3,"rh":95,"p":1010.6,"cloud":100,"gust":8.33,"obs":{"src":"KAJR","distMi":11.634727778367868,"ageMin":51.71986666666667,"modelFields":[],"at":1798042014187}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 12 mi · 52 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 11:00 · model run time not provided","stormCount":11748,"version":"StormTracker v8.40"}`
- seconds to data: 35
- tapped suggestion: 17 Lumber Clarkesville, Georgia
- log: [LineMotion] frames (NEXRAD mosaic): 40°/33mph median of 6 x 20-min pairs (41°/37@5417b, 39°/37@5173b, 45°/30@5210b, 43°/31@5206b, 32°/32@5229b, 36°/29@5022b)
- log: [Corfidi] mean 38°/51mph · LLJ 9°/21 · downwind(LINE) 45°/84 · upwind 56°/34
- radar scan finished
- log: [Pirate] next hour: Rain for the hour. · cache hit
- log: [Pirate] minutes in/h: 0.0295 0.0285 0.0275 0.0265 0.0255 0.0246 0.0238 0.0229 0.0221 0.0213 0.0206 0.0226 0.0248 0.0273 0.0299 0.0329 0.0361 0.0396 0.0435 0.0478 0.0525 0.0521 0.0517 0.0513 0.0510 0.0506 0.0502 0.0499 0.0495 0.0492 0.0488 
- log: [ltg] WarPulse (shared): 12 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.6544804,"lon":-83.6349252,"scanRadius":200,"rawScanPts":36095,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":8.33,"dir":95,"gustKmh":8.33,"src":"KAJR","distMi":11.634727778367868,"at":1798042014187,"lat":34.6544804,"lon":-83.6349252},"wind":[8.33,95],"cur":{"t":12.3,"feels":12.3,"rh":95,"p":1010.6,"cloud":100,"gust":8.33,"obs":{"src":"KAJR","distMi":11.634727778367868,"ageMin":51.71986666666667,"modelFields":[],"at":1798042014187}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 12 mi · 52 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 11:00 · model run time not provided","stormCount":11748,"version":"StormTracker v8.40"}
- scan dump a: 36095 pts
- log: [STcmp] {"T":"54.1°","FL":"54.1 °F","RH":"95%","DP":"52.7 °F","W":"5.2 mph","D":"E (95°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 60° 47° N"}
- sonar card text saved (4518 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":42,"inboundN":12,"directN":91,"directMax":42,"windows":"0-2m/25dBZ/1c 18-28m/30dBZ/4c 30-36m/25dBZ/3c 39-89m/35dBZ/20c 91-99m/30dBZ/3c 101-114m/35dBZ/6c 116-127m/30dBZ/3c 131-191m/42dBZ/24c 204-207m/25dBZ/1c 220-223m/25dBZ/1c 235-240m/30dBZ/2c 242-248m/25dBZ/2c 252-255m/25dBZ/1c 281-284m/25dBZ/1c 286-289m/25dBZ/1c 293-300m/25dBZ/2c 303-306m/25dBZ/1c 317-349m/30dBZ/12c 351-358m/35dBZ/2c 361-368m/35dBZ/2c"}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.65,-84.63,35.65,-82.63' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `FAIL net::ERR_ABORTED https://nominatim.openstreetmap.org/search?format=json&q=6725%20Highway%2017%2C%20Clarkesville%2C%20GA%2030523&limit=5&addressdetails=1`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.65,-84.63,35.65,-82.63`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.65,-84.63,35.65,-82.63`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.1349,34.1545,-83.1349,35.1545&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51377065763 · ref claude/storm-tracker-lightning-api-ogdk1k @ e2e7a89b7f5cd863759421f346e93a9242cec7f2
