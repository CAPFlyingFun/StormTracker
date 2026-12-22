# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-22T20:17:51.035Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.90b65f`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":5190,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":11.16,"dir":150,"gustKmh":11.16,"src":"KTOC","distMi":11.986143669646149,"at":1797970708074,"lat":34.607286,"lon":-83.506403},"wind":[11.16,150],"cur":{"t":17,"feels":17,"rh":29,"p":1017.1,"cloud":0,"gust":11.16,"obs":{"src":"KTOC","distMi":11.986143669646149,"ageMin":43.18686666666667,"modelFields":["presMb"],"at":1797970708074}},"hero":"Clear | Measured · KTOC · 12 mi · 43 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-22 15:00 · model run time not provided","stormCount":886,"version":"StormTracker v8.37"}`
- seconds to data: 33
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 25°/30mph median of 5 x 20-min pairs (92°/53@260b, 27°/28@205b, 23°/29@163b, 20°/32@161b, 25°/33@129b)
- log: [Corfidi] mean 22°/30mph · LLJ 8°/21 · downwind(LINE) 29°/41 · upwind 48°/12
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":5190,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":11.16,"dir":150,"gustKmh":11.16,"src":"KTOC","distMi":11.986143669646149,"at":1797970708074,"lat":34.607286,"lon":-83.506403},"wind":[11.16,150],"cur":{"t":17,"feels":17,"rh":29,"p":1017.1,"cloud":0,"gust":11.16,"obs":{"src":"KTOC","distMi":11.986143669646149,"ageMin":43.18686666666667,"modelFields":["presMb"],"at":1797970708074}},"hero":"Clear | Measured · KTOC · 12 mi · 43 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-22 15:00 · model run time not provided","stormCount":886,"version":"StormTracker v8.37"}
- scan dump a: 5190 pts
- log: [STcmp] {"T":"62.6°","FL":"62.6 °F","RH":"29%","DP":"30.2 °F","W":"6.9 mph","D":"SSE (150°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/22 ☀️ 💧100% 56° 31° NW"}
- sonar card text saved (3987 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC [GFS+HRRR]","obs":true,"sfc":"KTOC"}
- storms tab: {"pill":"🟢 12 inbound","inboundMax":35,"inboundN":12,"directN":20,"directMax":35,"windows":"340-379m/35dBZ/16c 382-395m/25dBZ/4c"}

**Console errors (12)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51159586273 · ref claude/storm-tracker-lightning-api-ogdk1k @ 202586917791cdec7be52e74a1b30002629ded23
