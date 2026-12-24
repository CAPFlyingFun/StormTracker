# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T08:38:53.758Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.f29f2a`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":64382,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🚨 4 inbound","inboundMax":46,"directMax":46,"sfcObs":{"kmh":12.062000000000001,"dir":214.99999999999997,"gustKmh":12.062000000000001,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798101544805,"lat":34.607286,"lon":-83.506403},"wind":[12.062000000000001,214.99999999999997],"cur":{"t":16.7,"feels":16.7,"rh":97,"p":1004.8,"cloud":100,"gust":12.062000000000001,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":64.07878333333333,"modelFields":[],"at":1798101544805}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 64 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 03:00 · model run time not provided","stormCount":8611,"version":"StormTracker v8.55"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 47°/84mph · LLJ 50°/31 · downwind(LINE) 46°/137 · upwind 45°/53
- radar scan finished
- startup screen gone
- log: [LineMotion] rain itself (NEXRAD mosaic): 41°/80mph from 241 blocks, confidence 0.81 (not used)
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0073 0.0087 0.0094 0.0102 0.0110 0.0119 0.0129 0.0140 0.0151 0.0164 0.0177 0.0192 0.0231 0.0279 0.0336 0.0405 0.0488 0.0589 0.0710 0.0856 0.1032 0.1244 0.1024 0.0844 0.0695 0.0572 0.0471 0.0388 0.0319 0.0263 0.0217 
- log: [ltg] WarPulse (shared): 1 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 42°/74mph median of 5 x 20-min pairs (43°/72@4210b, 42°/74@4343b, 44°/73@4376b, 42°/74@4386b, 41°/72@4341b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":64382,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🚨 4 inbound","inboundMax":46,"directMax":46,"sfcObs":{"kmh":12.062000000000001,"dir":214.99999999999997,"gustKmh":12.062000000000001,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798101544805,"lat":34.607286,"lon":-83.506403},"wind":[12.062000000000001,214.99999999999997],"cur":{"t":16.7,"feels":16.7,"rh":97,"p":1004.8,"cloud":100,"gust":12.062000000000001,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":64.07878333333333,"modelFields":[],"at":1798101544805}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 64 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 03:00 · model run time not provided","stormCount":8611,"version":"StormTracker v8.55"}
- scan dump a: 64382 pts
- log: [STcmp] {"T":"62.1°","FL":"62.1 °F","RH":"97%","DP":"61.2 °F","W":"7.5 mph","D":"SW (215°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌦️ 💧20% 62° 31° NW"}
- log: [STal] {"AL":[],"BAR":"🌧️ 1 storm heading your way from the SW (223°) at 65 mph. Strongest 40 dBZ. First cell center ETA ⏱️19m:17s (~2:59 AM). Might want to grab an umbrell"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":21,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4280 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🚨 4 inbound","inboundMax":46,"inboundN":12,"directN":80,"directMax":46,"windows":"17-40m/42dBZ/20c 63-74m/34dBZ/6c 107-123m/41dBZ/14c 127-180m/46dBZ/40c"}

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

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/climo/reports/261224_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51547368234 · ref claude/storm-tracker-lightning-api-ogdk1k @ d51dc65b63334bbe586a621c5dbe8999db58e4d8
