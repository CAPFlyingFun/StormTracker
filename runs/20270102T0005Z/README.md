# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2027-01-02T00:04:16.534Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.a5be4e`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":395,"maxDbz":39,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":8.338000000000001,"dir":220,"gustKmh":8.338000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798848269192,"lat":34.607286,"lon":-83.506403},"wind":[8.338000000000001,220],"cur":{"t":8.25,"feels":6.890047323989247,"rh":47,"p":1023.1,"cloud":100,"gust":8.338000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":49.45558333333334,"modelFields":[],"at":1798848269192}},"hero":"Overcast | Measured · KAJR · 8 mi · 49 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-01 19:00 · model run time not provided","stormCount":111,"version":"StormTracker v8.82"}`
- seconds to data: 20
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 135°/53mph · LLJ 95°/18 · downwind(LINE) 142°/93 · upwind 152°/41
- log: [LineMotion] rain itself (NEXRAD mosaic): 126°/32mph from 20 blocks, confidence 0.9
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 124°/35mph median of 5 x 20-min pairs (123°/36@34b, 124°/35@76b, 125°/36@113b, 119°/33@131b, 119°/32@154b)
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":395,"maxDbz":39,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":8.338000000000001,"dir":220,"gustKmh":8.338000000000001,"src":"KAJR","distMi":7.959496767899916,"at":1798848269192,"lat":34.607286,"lon":-83.506403},"wind":[8.338000000000001,220],"cur":{"t":8.25,"feels":6.890047323989247,"rh":47,"p":1023.1,"cloud":100,"gust":8.338000000000001,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":49.45558333333334,"modelFields":[],"at":1798848269192}},"hero":"Overcast | Measured · KAJR · 8 mi · 49 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-01 19:00 · model run time not provided","stormCount":111,"version":"StormTracker v8.82"}
- scan dump a: 395 pts
- log: [STcmp] {"T":"46.9°","FL":"44.4 °F","RH":"47%","DP":"27.5 °F","W":"5.2 mph","D":"SW (220°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 1/1 ⛅ 💧5% 51° 38° NWS Sat"}
- log: [STal] {"AL":[],"BAR":"🌦️ Light precipitation approaching — light rain inbound (25 dBZ max). Possible ETA ~6:56 PM (may shift). Nothing severe, but stay dry! 💧 · 🔵 22 tra"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":30,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4030 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (8)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/53220318422 · ref claude/storm-tracker-lightning-api-ogdk1k @ 159fcc31392062a369dec1341f7f927d02c73f7c
