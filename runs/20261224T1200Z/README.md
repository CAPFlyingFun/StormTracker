# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T11:59:07.864Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.ea3d20`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":43284,"maxDbz":57,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":33,"directMax":33,"sfcObs":{"kmh":15.75,"dir":245,"gustKmh":15.75,"src":"KAJR","distMi":7.959496767899916,"at":1798113560575,"lat":34.607286,"lon":-83.506403},"wind":[15.75,245],"cur":{"t":10.3,"feels":10.299999999999999,"rh":89,"p":1006.9,"cloud":100,"gust":15.75,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":44.3143,"modelFields":[],"at":1798113560575}},"hero":"Overcast | Measured · KAJR · 8 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 06:00 · model run time not provided","stormCount":6049,"version":"StormTracker v8.55"}`
- seconds to data: 20
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/90mph · LLJ 58°/33 · downwind(LINE) 43°/148 · upwind 39°/58
- log: [LineMotion] rain itself (NEXRAD mosaic): 37°/75mph from 150 blocks, confidence 0.82
- radar scan finished
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0100 0.0100 0.0110 0.0121 0.0133 0.0146 0.0160 0.0176 0.0193 0.0212 0.0233 0.0255 0.0250 0.0245 0.0239 0.0234 0.0229 0.0224 0.0220 0.0215 0.0210 0.0206 0.0210 0.0215 0.0220 0.0224 0.0229 0.0234 0.0239 0.0245 0.0250 
- startup screen gone
- log: [ltg] WarPulse (shared): 11 live strikes (quota cost ?)
- log: [LineMotion] frames: 1/6 pairs usable
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":43284,"maxDbz":57,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":33,"directMax":33,"sfcObs":{"kmh":15.75,"dir":245,"gustKmh":15.75,"src":"KAJR","distMi":7.959496767899916,"at":1798113560575,"lat":34.607286,"lon":-83.506403},"wind":[15.75,245],"cur":{"t":10.3,"feels":10.299999999999999,"rh":89,"p":1006.9,"cloud":100,"gust":15.75,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":44.3143,"modelFields":[],"at":1798113560575}},"hero":"Overcast | Measured · KAJR · 8 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 06:00 · model run time not provided","stormCount":6049,"version":"StormTracker v8.55"}
- scan dump a: 43284 pts
- log: [STcmp] {"T":"50.5°","FL":"50.5 °F","RH":"89%","DP":"47.3 °F","W":"9.8 mph","D":"WSW (245°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌦️ 💧30% 62° 31° NW"}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 33 dBZ). First cell center ETA ⏱️10m:28s (~6:10 AM). Not dangerous, just wet. 🌂 · 🟡 93 near-miss "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":25,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4461 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":33,"inboundN":12,"directN":23,"directMax":33,"windows":"9-28m/33dBZ/13c 47-52m/26dBZ/2c 145-151m/29dBZ/4c 153-160m/28dBZ/4c"}

**Console errors (17)**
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
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/climo/reports/261224_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51580266540 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
