# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T11:41:06.264Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.126c31`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":23404,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":34,"directMax":34,"sfcObs":{"kmh":8.338000000000001,"dir":50,"gustKmh":8.338000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798371683865,"lat":34.607286,"lon":-83.506403},"wind":[8.338000000000001,50],"cur":{"t":3.6,"feels":1.4136755324928332,"rh":59,"p":1022.1,"cloud":75,"gust":8.338000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":66.36741666666667,"modelFields":[],"at":1798371683865}},"hero":"Mostly Cloudy | Measured · KAJR · 8 mi · 66 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 06:00 · model run time not provided","stormCount":6200,"version":"StormTracker v8.71"}`
- seconds to data: 20
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 38°/56mph · LLJ 9°/31 · downwind(LINE) 48°/86 · upwind 66°/32
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 19 min, returning 11 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0007 0.0020 0.0033 0.0044 0.0058 0.0077 0.0102 0.0136 0.0180 0.0238 0.0180 0.0136 0.0102 0.0077 0.0058 0.0044 0.0033 0.0020 0.0007 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0009 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] rain itself (NEXRAD mosaic): 45°/42mph from 290 blocks, confidence 0.79
- log: [LineMotion] frames (NEXRAD mosaic): 52°/32mph median of 6 x 20-min pairs (67°/35@4661b, 54°/29@4698b, 54°/32@4134b, 53°/40@3914b, 50°/33@3639b, 46°/33@3280b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":23404,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":34,"directMax":34,"sfcObs":{"kmh":8.338000000000001,"dir":50,"gustKmh":8.338000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798371683865,"lat":34.607286,"lon":-83.506403},"wind":[8.338000000000001,50],"cur":{"t":3.6,"feels":1.4136755324928332,"rh":59,"p":1022.1,"cloud":75,"gust":8.338000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":66.36741666666667,"modelFields":[],"at":1798371683865}},"hero":"Mostly Cloudy | Measured · KAJR · 8 mi · 66 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 06:00 · model run time not provided","stormCount":6200,"version":"StormTracker v8.71"}
- scan dump a: 23404 pts
- log: [STcmp] {"T":"38.5°","FL":"34.5 °F","RH":"59%","DP":"25.3 °F","W":"5.2 mph","D":"NE (50°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌨️ 💧100% 42° 31° N"}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"☔ Heads up! Moderate rain/snow moving toward you (up to 34 dBZ). First cell center ETA ⏱️8m:37s (~5:50 AM). Not dangerous, just wet. 🌂 · 🟡 55 near-m"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":18,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4015 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":34,"inboundN":12,"directN":20,"directMax":34,"windows":"7-20m/28dBZ/6c 25-28m/26dBZ/1c 135-160m/34dBZ/12c 210-213m/27dBZ/1c"}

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

**Failed requests (11)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/climo/reports/261227_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52103075035 · ref claude/storm-tracker-lightning-api-ogdk1k @ bf342a787c6d2a485a93ffe80f3e7ae8404e173b
