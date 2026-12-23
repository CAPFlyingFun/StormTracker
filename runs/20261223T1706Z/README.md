# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T17:04:59.343Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.008aa3`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":79043,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":12.97,"dir":90,"gustKmh":12.97,"src":"KAJR","distMi":7.959496767899916,"at":1798045573886,"lat":34.607286,"lon":-83.506403},"wind":[12.97,90],"cur":{"t":12.85,"feels":12.849999999999998,"rh":98,"p":1009.6,"cloud":100,"gust":12.97,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":51.04665,"modelFields":[],"at":1798045573886}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 51 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 12:00 · model run time not provided","stormCount":13191,"version":"StormTracker v8.40"}`
- seconds to data: 82
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 28°/48mph · LLJ 7°/24 · downwind(LINE) 35°/73 · upwind 47°/26
- radar scan finished
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0532 0.0560 0.0589 0.0619 0.0651 0.0628 0.0606 0.0584 0.0564 0.0544 0.0525 0.0506 0.0488 0.0471 0.0454 0.0435 0.0417 0.0399 0.0382 0.0366 0.0351 0.0336 0.0322 0.0308 0.0295 0.0301 0.0308 0.0315 0.0322 0.0329 0.0336 
- log: [LineMotion] frames (NEXRAD mosaic): 47°/32mph median of 6 x 20-min pairs (83°/30@5059b, 42°/33@5212b, 45°/27@5079b, 49°/28@5246b, 41°/38@5189b, 39°/39@5362b)
- log: [ltg] WarPulse (shared): 24 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":79043,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":12.97,"dir":90,"gustKmh":12.97,"src":"KAJR","distMi":7.959496767899916,"at":1798045573886,"lat":34.607286,"lon":-83.506403},"wind":[12.97,90],"cur":{"t":12.85,"feels":12.849999999999998,"rh":98,"p":1009.6,"cloud":100,"gust":12.97,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":51.04665,"modelFields":[],"at":1798045573886}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 51 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 12:00 · model run time not provided","stormCount":13191,"version":"StormTracker v8.40"}
- scan dump a: 79043 pts
- log: [STcmp] {"T":"55.1°","FL":"55.1 °F","RH":"98%","DP":"54.5 °F","W":"8.1 mph","D":"E (90°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 58° 46° N"}
- sonar card text saved (4049 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":42,"inboundN":12,"directN":158,"directMax":42,"windows":"0-152m/35dBZ/55c 155-162m/25dBZ/2c 169-172m/25dBZ/1c 174-177m/25dBZ/1c 181-189m/25dBZ/3c 191-194m/25dBZ/1c 196-243m/35dBZ/19c 246-360m/42dBZ/76c"}

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51389578039 · ref claude/storm-tracker-lightning-api-ogdk1k @ e2e7a89b7f5cd863759421f346e93a9242cec7f2
