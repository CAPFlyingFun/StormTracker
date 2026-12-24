# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T09:38:09.244Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.78767d`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":54624,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"⚠️ 3 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":16.692,"dir":214.99999999999997,"gustKmh":35.188,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798105102835,"lat":34.607286,"lon":-83.506403},"wind":[16.692,214.99999999999997],"cur":{"t":15.95,"feels":15.949999999999996,"rh":89,"p":1004.8,"cloud":100,"gust":35.188,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":63.33225,"modelFields":[],"at":1798105102835}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 04:00 · model run time not provided","stormCount":7338,"version":"StormTracker v8.55"}`
- seconds to data: 22
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 47°/88mph · LLJ 51°/33 · downwind(LINE) 46°/142 · upwind 44°/54
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 22 min, returning 11 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0043 0.0049 0.0056 0.0067 0.0078 0.0093 0.0109 0.0129 0.0152 0.0180 0.0212 0.0250 0.0295 0.0218 0.0161 0.0119 0.0088 0.0065 0.0048 0.0036 0.0022 0.0008 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] rain itself (NEXRAD mosaic): 41°/80mph from 212 blocks, confidence 0.86 (not used)
- log: [ltg] WarPulse (shared): 47 live strikes (quota cost ?)
- log: [LineMotion] frames: 0/6 pairs usable
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":54624,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"⚠️ 3 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":16.692,"dir":214.99999999999997,"gustKmh":35.188,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798105102835,"lat":34.607286,"lon":-83.506403},"wind":[16.692,214.99999999999997],"cur":{"t":15.95,"feels":15.949999999999996,"rh":89,"p":1004.8,"cloud":100,"gust":35.188,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":63.33225,"modelFields":[],"at":1798105102835}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 04:00 · model run time not provided","stormCount":7338,"version":"StormTracker v8.55"}
- scan dump a: 54624 pts
- log: [STcmp] {"T":"60.7°","FL":"60.7 °F","RH":"89%","DP":"57.6 °F","W":"10.4 mph","D":"SW (215°)","G":"21.9 mph","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌦️ 💧30% 62° 31° NW"}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 40 dBZ). First cell center ETA ⏱️27m:23s (~4:06 AM). Not dangerous, just wet. 🌂 · 🟡 174 near-miss"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":31,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3385 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"⚠️ 3 inbound","inboundMax":42,"inboundN":12,"directN":48,"directMax":42,"windows":"26-29m/26dBZ/1c 54-86m/42dBZ/28c 91-119m/41dBZ/19c"}

**Console errors (15)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51557281891 · ref claude/storm-tracker-lightning-api-ogdk1k @ d51dc65b63334bbe586a621c5dbe8999db58e4d8
