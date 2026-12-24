# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T06:58:57.509Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.b69660`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":36466,"maxDbz":52,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":40,"directMax":40,"sfcObs":{"kmh":12.036000000000001,"dir":184.99999999999997,"gustKmh":12.036000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798095562242,"lat":34.607286,"lon":-83.506403},"wind":[12.036000000000001,184.99999999999997],"cur":{"t":16.25,"feels":16.25,"rh":98,"p":1004.8,"cloud":100,"gust":12.036000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":84.28116666666666,"modelFields":[],"at":1798095562242}},"hero":"Overcast | Measured · KAJR · 8 mi · 84 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 01:00 · model run time not provided","stormCount":9446,"version":"StormTracker v8.55"}`
- seconds to data: 25
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 48°/80mph · LLJ 43°/33 · downwind(LINE) 49°/127 · upwind 51°/47
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 51 min. · cache miss
- log: [Pirate] minutes in/h: 0.0075 0.0070 0.0080 0.0091 0.0103 0.0117 0.0134 0.0152 0.0173 0.0197 0.0224 0.0255 0.0252 0.0248 0.0245 0.0241 0.0238 0.0234 0.0231 0.0228 0.0224 0.0221 0.0213 0.0206 0.0199 0.0192 0.0185 0.0178 0.0172 0.0166 0.0160 
- log: [ltg] WarPulse (shared): 6 live strikes (quota cost ?)
- log: [LineMotion] rain itself (NEXRAD mosaic): 43°/72mph from 312 blocks, confidence 0.79
- log: [LineMotion] frames (NEXRAD mosaic): 44°/62mph median of 6 x 20-min pairs (43°/60@4386b, 44°/68@4446b, 48°/60@4709b, 46°/59@4649b, 44°/61@4669b, 44°/63@4612b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":36466,"maxDbz":52,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":40,"directMax":40,"sfcObs":{"kmh":12.036000000000001,"dir":184.99999999999997,"gustKmh":12.036000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798095562242,"lat":34.607286,"lon":-83.506403},"wind":[12.036000000000001,184.99999999999997],"cur":{"t":16.25,"feels":16.25,"rh":98,"p":1004.8,"cloud":100,"gust":12.036000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":84.28116666666666,"modelFields":[],"at":1798095562242}},"hero":"Overcast | Measured · KAJR · 8 mi · 84 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 01:00 · model run time not provided","stormCount":9446,"version":"StormTracker v8.55"}
- scan dump a: 36466 pts
- log: [STcmp] {"T":"61.3°","FL":"61.3 °F","RH":"98%","DP":"60.8 °F","W":"7.5 mph","D":"S (185°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌫️ 💧50% 61° 31° NW"}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 35 dBZ). First cell center ETA ⏱️4m:20s (~1:04 AM). Not dangerous, just wet. 🌂 · 🟡 110 near-miss "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":1,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3839 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":40,"inboundN":12,"directN":28,"directMax":40,"windows":"3-12m/29dBZ/5c 14-20m/29dBZ/2c 30-37m/29dBZ/3c 143-156m/40dBZ/7c 162-171m/34dBZ/5c 173-176m/28dBZ/1c 178-188m/35dBZ/5c"}

**Console errors (9)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (6)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/climo/reports/261224_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51531440342 · ref claude/storm-tracker-lightning-api-ogdk1k @ d51dc65b63334bbe586a621c5dbe8999db58e4d8
