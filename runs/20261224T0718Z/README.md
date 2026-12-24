# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T07:17:34.333Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.c7c4cf`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":79295,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟡 2 inbound","inboundMax":40,"directMax":40,"sfcObs":{"kmh":11.136,"dir":205,"gustKmh":11.136,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798096674831,"lat":34.607286,"lon":-83.506403},"wind":[11.136,205],"cur":{"t":16.8,"feels":16.8,"rh":99,"p":1004.5,"cloud":100,"gust":11.136,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":42.9133,"modelFields":[],"at":1798096674831}},"hero":"Light–moderate rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 43 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 02:00 · model run time not provided","stormCount":10518,"version":"StormTracker v8.55"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 48°/83mph · LLJ 54°/31 · downwind(LINE) 47°/135 · upwind 45°/52
- log: [LineMotion] rain itself (NEXRAD mosaic): 41°/74mph from 293 blocks, confidence 0.82
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 22 min. · cache miss
- log: [Pirate] minutes in/h: 0.0178 0.0178 0.0178 0.0190 0.0203 0.0217 0.0231 0.0246 0.0263 0.0281 0.0299 0.0319 0.0341 0.0248 0.0181 0.0132 0.0096 0.0070 0.0051 0.0037 0.0024 0.0009 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [ltg] WarPulse (shared): 6 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 44°/63mph median of 6 x 20-min pairs (43°/64@4629b, 44°/71@4292b, 43°/60@4386b, 44°/68@4446b, 48°/60@4709b, 46°/59@4649b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":79295,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🟡 2 inbound","inboundMax":40,"directMax":40,"sfcObs":{"kmh":11.136,"dir":205,"gustKmh":11.136,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798096674831,"lat":34.607286,"lon":-83.506403},"wind":[11.136,205],"cur":{"t":16.8,"feels":16.8,"rh":99,"p":1004.5,"cloud":100,"gust":11.136,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":42.9133,"modelFields":[],"at":1798096674831}},"hero":"Light–moderate rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 43 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 02:00 · model run time not provided","stormCount":10518,"version":"StormTracker v8.55"}
- scan dump a: 79295 pts
- log: [STcmp] {"T":"62.2°","FL":"62.2 °F","RH":"99%","DP":"61.9 °F","W":"6.9 mph","D":"SSW (205°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌫️ Raining now 62° "}
- log: [STal] {"AL":[],"BAR":"🌧️ 1 storm heading your way from the SW (225°) at 65 mph. Strongest 40 dBZ. ETA ⏱️6m:20s (~1:24 AM). Might want to grab an umbrella! ☂️ · 🟡 209 near"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":9,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4120 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🟡 2 inbound","inboundMax":40,"inboundN":12,"directN":29,"directMax":40,"windows":"0-2m/28dBZ/1c 5-9m/27dBZ/2c 16-19m/25dBZ/1c 105-119m/40dBZ/14c 123-126m/25dBZ/1c 133-151m/40dBZ/11c"}

**Console errors (15)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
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
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51534340838 · ref claude/storm-tracker-lightning-api-ogdk1k @ d51dc65b63334bbe586a621c5dbe8999db58e4d8
