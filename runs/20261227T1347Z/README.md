# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T13:46:18.917Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.e1657e`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":26463,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":39,"directMax":39,"sfcObs":{"kmh":3.78,"dir":0,"gustKmh":3.78,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798379196182,"lat":34.607286,"lon":-83.506403},"wind":[3.78,0],"cur":{"t":3.55,"feels":3.5500000000000003,"rh":67,"p":1020.7,"cloud":100,"gust":3.78,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":71.603,"modelFields":[],"at":1798379196183}},"hero":"Light Rain | Measured · KTOC+KAJR · 12 mi · 72 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 08:00 · model run time not provided","stormCount":7137,"version":"StormTracker v8.72"}`
- seconds to data: 29
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 35°/54mph · LLJ 6°/25 · downwind(LINE) 43°/87 · upwind 56°/35
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0109 0.0128 0.0150 0.0176 0.0206 0.0248 0.0299 0.0361 0.0435 0.0525 0.0633 0.0763 0.0920 0.1109 0.1337 0.1318 0.1299 0.1280 0.1262 0.1244 0.1226 0.1209 0.1192 0.1174 0.1158 0.1109 0.1062 0.1017 0.0974 0.0933 0.0894 
- radar scan finished
- startup screen gone
- log: [LineMotion] rain itself (NEXRAD mosaic): 41°/40mph from 207 blocks, confidence 0.65
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 83°/25mph median of 6 x 20-min pairs (87°/27@5243b, 88°/22@5312b, 80°/24@5355b, 77°/28@5479b, 85°/24@5662b, 70°/27@5690b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":26463,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":39,"directMax":39,"sfcObs":{"kmh":3.78,"dir":0,"gustKmh":3.78,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798379196182,"lat":34.607286,"lon":-83.506403},"wind":[3.78,0],"cur":{"t":3.55,"feels":3.5500000000000003,"rh":67,"p":1020.7,"cloud":100,"gust":3.78,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":71.603,"modelFields":[],"at":1798379196183}},"hero":"Light Rain | Measured · KTOC+KAJR · 12 mi · 72 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 08:00 · model run time not provided","stormCount":7137,"version":"StormTracker v8.72"}
- scan dump a: 26463 pts
- log: [STcmp] {"T":"38.4°","FL":"38.4 °F","RH":"67%","DP":"28.4 °F","W":"2.3 mph","D":"N (0°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌫️ 💧100% 42° 31° N"}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"🌨️ NWS: Winter Weather Advisory — in effect — ends in 10h:12m:51s"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":12,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4831 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":39,"inboundN":12,"directN":47,"directMax":39,"windows":"12-15m/28dBZ/1c 17-86m/39dBZ/37c 113-123m/29dBZ/5c 128-131m/26dBZ/1c 142-149m/32dBZ/3c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (5)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52117723833 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6d7c446f32cf34e7016c1494923d6ed96f9d787f
