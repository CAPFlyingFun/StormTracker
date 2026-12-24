# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T05:59:45.414Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.1802ef`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":37501,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":34,"directMax":34,"sfcObs":{"kmh":5.556,"dir":280,"gustKmh":5.556,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798092011649,"lat":34.607286,"lon":-83.506403},"wind":[5.556,280],"cur":{"t":15.7,"feels":15.699999999999998,"rh":100,"p":1004.8,"cloud":100,"gust":5.556,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":45.194116666666666,"modelFields":[],"at":1798092011649}},"hero":"Heavy Drizzle | Measured · KTOC+KAJR · 12 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 01:00 · model run time not provided","stormCount":10004,"version":"StormTracker v8.55"}`
- seconds to data: 28
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] rain itself (NEXRAD mosaic): 43°/66mph from 243 blocks, confidence 0.77
- log: [Corfidi] mean 47°/78mph · LLJ 37°/36 · downwind(LINE) 50°/120 · upwind 55°/43
- radar scan finished
- log: [Pirate] next hour: Light rain starting in 1 min. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0004 0.0008 0.0014 0.0022 0.0031 0.0036 0.0041 0.0048 0.0056 0.0065 0.0075 0.0086 0.0098 0.0112 0.0129 0.0148 0.0170 0.0194 0.0223 0.0255 0.0261 0.0267 0.0273 0.0279 0.0285 0.0291 0.0297 0.0304 0.0310 0.0317 
- log: [LineMotion] frames (NEXRAD mosaic): 43°/61mph median of 6 x 20-min pairs (42°/61@4554b, 43°/63@4649b, 43°/65@4631b, 43°/60@4770b, 45°/58@4789b, 46°/52@4762b)
- log: [ltg] WarPulse (shared): 11 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":37501,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":34,"directMax":34,"sfcObs":{"kmh":5.556,"dir":280,"gustKmh":5.556,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798092011649,"lat":34.607286,"lon":-83.506403},"wind":[5.556,280],"cur":{"t":15.7,"feels":15.699999999999998,"rh":100,"p":1004.8,"cloud":100,"gust":5.556,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":45.194116666666666,"modelFields":[],"at":1798092011649}},"hero":"Heavy Drizzle | Measured · KTOC+KAJR · 12 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 01:00 · model run time not provided","stormCount":10004,"version":"StormTracker v8.55"}
- scan dump a: 37501 pts
- log: [STcmp] {"T":"60.3°","FL":"60.3 °F","RH":"100%","DP":"60.3 °F","W":"3.5 mph","D":"W (280°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌦️ 💧60% 60° 31° NW"}
- log: [STal] {"AL":[],"BAR":"⛈️ SPC: 5% severe-storm chance Wednesday (Marginal)│🌊 WPC: 15%+ flash-flood chance Wednesday 7:00 PM – Today 6:00 AM (Slight)"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":21,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4305 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":34,"inboundN":12,"directN":36,"directMax":34,"windows":"10-16m/27dBZ/2c 18-32m/28dBZ/8c 35-62m/31dBZ/15c 87-105m/34dBZ/11c"}

**Console errors (15)**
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
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/climo/reports/261224_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51522433493 · ref claude/storm-tracker-lightning-api-ogdk1k @ d51dc65b63334bbe586a621c5dbe8999db58e4d8
