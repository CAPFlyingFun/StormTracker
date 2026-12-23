# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T12:18:14.033Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.815afc`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":17303,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":12.046,"dir":85,"gustKmh":27.78,"src":"KAJR","distMi":7.959496767899916,"at":1798028322760,"lat":34.607286,"lon":-83.506403},"wind":[12.046,85],"cur":{"t":11.3,"feels":11.300000000000002,"rh":98,"p":1011.9,"cloud":100,"gust":27.78,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":43.71265,"modelFields":[],"at":1798028322761}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 07:00 · model run time not provided","stormCount":8199,"version":"StormTracker v8.39"}`
- seconds to data: 23
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 26°/49mph · LLJ 354°/53 · downwind(LINE) 53°/60 · upwind 107°/28
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.1093 0.1085 0.1077 0.1158 0.1244 0.1337 0.1437 0.1544 0.1659 0.1783 0.1916 0.2059 0.2212 0.2228 0.2244 0.2261 0.2277 0.2293 0.2310 0.2327 0.2343 0.2360 0.2377 0.2277 0.2181 0.2089 0.2000 0.1916 0.1835 0.1757 0.1683 
- log: [LineMotion] frames (NEXRAD mosaic): 39°/30mph median of 6 x 20-min pairs (38°/27@5993b, 39°/30@6027b, 36°/30@5994b, 38°/36@5885b, 39°/31@5773b, 39°/30@5627b)
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":17303,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":12.046,"dir":85,"gustKmh":27.78,"src":"KAJR","distMi":7.959496767899916,"at":1798028322760,"lat":34.607286,"lon":-83.506403},"wind":[12.046,85],"cur":{"t":11.3,"feels":11.300000000000002,"rh":98,"p":1011.9,"cloud":100,"gust":27.78,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":43.71265,"modelFields":[],"at":1798028322761}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 07:00 · model run time not provided","stormCount":8199,"version":"StormTracker v8.39"}
- scan dump a: 17303 pts
- log: [STcmp] {"T":"52.3°","FL":"52.3 °F","RH":"98%","DP":"51.8 °F","W":"7.5 mph","D":"E (85°)","G":"17.3 mph","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 62° 46° N"}
- sonar card text saved (4149 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":45,"inboundN":12,"directN":146,"directMax":45,"windows":"0-23m/42dBZ/14c 25-31m/25dBZ/2c 33-43m/45dBZ/9c 47-57m/42dBZ/8c 62-88m/42dBZ/19c 92-136m/42dBZ/34c 150-156m/25dBZ/2c 178-181m/25dBZ/1c 207-251m/42dBZ/56c"}

**Console errors (15)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (11)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51330251221 · ref claude/storm-tracker-lightning-api-ogdk1k @ b1b21ecb3db10d9725164d397287dbaf0ad89f42
