# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T08:59:50.856Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.5e05e1`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":59538,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 5 inbound","inboundMax":49,"directMax":49,"sfcObs":{"kmh":13.888000000000002,"dir":224.99999999999997,"gustKmh":13.888000000000002,"src":"KAJR","distMi":7.959496767899916,"at":1798102805378,"lat":34.607286,"lon":-83.506403},"wind":[13.888000000000002,224.99999999999997],"cur":{"t":16.299999999999997,"feels":16.299999999999997,"rh":99,"p":1005.2,"cloud":100,"gust":13.888000000000002,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":45.08796666666667,"modelFields":[],"at":1798102805379}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 04:00 · model run time not provided","stormCount":7897,"version":"StormTracker v8.55"}`
- seconds to data: 23
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 47°/84mph · LLJ 50°/31 · downwind(LINE) 46°/137 · upwind 45°/53
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Rain ending in 20 min, returning 1 min later. · cache miss
- log: [Pirate] minutes in/h: 0.3661 0.2555 0.1783 0.1244 0.0868 0.0606 0.0423 0.0295 0.0206 0.0144 0.0100 0.0083 0.0068 0.0056 0.0046 0.0038 0.0031 0.0021 0.0011 0.0005 0.0000 0.0005 0.0013 0.0023 0.0033 0.0041 0.0050 0.0062 0.0076 0.0094 0.0116 
- log: [ltg] WarPulse (shared): 2 live strikes (quota cost ?)
- log: [LineMotion] rain itself (NEXRAD mosaic): 39°/77mph from 234 blocks, confidence 0.8 (not used)
- log: [LineMotion] frames (NEXRAD mosaic): 42°/73mph median of 4 x 20-min pairs (40°/74@3881b, 43°/72@4210b, 42°/74@4343b, 44°/73@4376b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":59538,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 5 inbound","inboundMax":49,"directMax":49,"sfcObs":{"kmh":13.888000000000002,"dir":224.99999999999997,"gustKmh":13.888000000000002,"src":"KAJR","distMi":7.959496767899916,"at":1798102805378,"lat":34.607286,"lon":-83.506403},"wind":[13.888000000000002,224.99999999999997],"cur":{"t":16.299999999999997,"feels":16.299999999999997,"rh":99,"p":1005.2,"cloud":100,"gust":13.888000000000002,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":45.08796666666667,"modelFields":[],"at":1798102805379}},"hero":"Moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 04:00 · model run time not provided","stormCount":7897,"version":"StormTracker v8.55"}
- scan dump a: 59538 pts
- log: [STcmp] {"T":"61.3°","FL":"61.3 °F","RH":"99%","DP":"61.2 °F","W":"8.6 mph","D":"SW (225°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌦️ Raining now 62° "}
- log: [STal] {"AL":[],"BAR":"⚠️ Strong storm (49 dBZ) approaching from the SW (223°) at 65 mph. ETA ⏱️3m:18s (3:04 AM). Use caution and be prepared. ⚠️│⚠️ Strong storm (48 dBZ) ap"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":17,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4683 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🚨 5 inbound","inboundMax":49,"inboundN":12,"directN":112,"directMax":49,"windows":"0-15m/49dBZ/24c 29-38m/33dBZ/3c 50-53m/27dBZ/1c 81-178m/46dBZ/84c"}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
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
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/climo/reports/261224_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `404 https://www.spc.noaa.gov/climo/reports/261224_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51550754019 · ref claude/storm-tracker-lightning-api-ogdk1k @ d51dc65b63334bbe586a621c5dbe8999db58e4d8
