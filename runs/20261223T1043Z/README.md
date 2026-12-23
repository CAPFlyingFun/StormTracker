# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T10:42:38.779Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.131256`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":24300,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":8.41,"dir":70,"gustKmh":8.41,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798022578029,"lat":34.607286,"lon":-83.506403},"wind":[8.41,70],"cur":{"t":9.8,"feels":8.701047285224229,"rh":100,"p":1013,"cloud":100,"gust":8.41,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":47.93155,"modelFields":[],"at":1798022578030}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 48 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 05:00 · model run time not provided","stormCount":8186,"version":"StormTracker v8.39"}`
- seconds to data: 41
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 15°/48mph · LLJ 332°/50 · downwind(LINE) 46°/69 · upwind 87°/36
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.2555 0.2464 0.2377 0.2293 0.2212 0.2134 0.2059 0.1986 0.1916 0.1888 0.1861 0.1835 0.1809 0.1783 0.1757 0.1732 0.1707 0.1683 0.1659 0.1612 0.1566 0.1522 0.1479 0.1437 0.1396 0.1356 0.1318 0.1280 0.1244 0.1318 0.1396 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] frames (RainViewer): 27°/41mph median of 6 x 20-min pairs (30°/38@6960b, 27°/41@6491b, 25°/41@6153b, 27°/41@5944b, 28°/44@5815b, 27°/41@5660b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 5 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":24300,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":8.41,"dir":70,"gustKmh":8.41,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798022578029,"lat":34.607286,"lon":-83.506403},"wind":[8.41,70],"cur":{"t":9.8,"feels":8.701047285224229,"rh":100,"p":1013,"cloud":100,"gust":8.41,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":47.93155,"modelFields":[],"at":1798022578030}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 48 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 05:00 · model run time not provided","stormCount":8186,"version":"StormTracker v8.39"}
- scan dump a: 24300 pts
- log: [STcmp] {"T":"49.6°","FL":"47.7 °F","RH":"100%","DP":"49.6 °F","W":"5.2 mph","D":"ENE (70°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 63° 46° N"}
- sonar card text saved (3810 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":42,"inboundN":12,"directN":68,"directMax":42,"windows":"0-110m/42dBZ/54c 202-214m/30dBZ/7c 227-231m/35dBZ/2c 235-238m/25dBZ/1c 241-244m/25dBZ/1c 246-251m/35dBZ/3c"}

**Console errors (9)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (8)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/climo/reports/261223_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-23T09:17:55Z&end=2026-12-23T10:42:55Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51312179553 · ref claude/storm-tracker-lightning-api-ogdk1k @ b1b21ecb3db10d9725164d397287dbaf0ad89f42
