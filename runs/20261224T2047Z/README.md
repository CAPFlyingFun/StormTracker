# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T20:46:01.582Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.1755c4`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":28240,"maxDbz":51,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":32,"directMax":32,"sfcObs":{"kmh":15.687999999999999,"dir":249.99999999999994,"gustKmh":15.687999999999999,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798145178504,"lat":34.607286,"lon":-83.506403},"wind":[15.687999999999999,249.99999999999994],"cur":{"t":6.3,"feels":3.2686946747117123,"rh":60,"p":1009.2,"cloud":75,"gust":15.687999999999999,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":51.30403333333334,"modelFields":[],"at":1798145178504}},"hero":"Light–moderate rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 51 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 15:00 · model run time not provided","stormCount":7705,"version":"StormTracker v8.57"}`
- seconds to data: 27
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 44°/100mph · LLJ 99°/25 · downwind(LINE) 38°/187 · upwind 31°/88
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0267 0.0269 0.0271 0.0273 0.0275 0.0275 0.0275 0.0275 0.0275 0.0275 0.0275 0.0275 0.0275 0.0275 0.0275 0.0243 0.0215 0.0190 0.0168 0.0149 0.0132 0.0117 0.0103 0.0091 0.0081 0.0083 0.0084 0.0086 0.0088 0.0090 0.0092 
- radar scan finished
- startup screen gone
- log: [LineMotion] rain itself (NEXRAD mosaic): 39°/77mph from 157 blocks, confidence 0.61
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 37°/99mph median of 2 x 20-min pairs (37°/98@3860b, 37°/99@3743b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":28240,"maxDbz":51,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":32,"directMax":32,"sfcObs":{"kmh":15.687999999999999,"dir":249.99999999999994,"gustKmh":15.687999999999999,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798145178504,"lat":34.607286,"lon":-83.506403},"wind":[15.687999999999999,249.99999999999994],"cur":{"t":6.3,"feels":3.2686946747117123,"rh":60,"p":1009.2,"cloud":75,"gust":15.687999999999999,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":51.30403333333334,"modelFields":[],"at":1798145178504}},"hero":"Light–moderate rainLIVE RADAR | Measured · KTOC+KAJR · 12 mi · 51 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 15:00 · model run time not provided","stormCount":7705,"version":"StormTracker v8.57"}
- scan dump a: 28240 pts
- log: [STcmp] {"T":"43.3°","FL":"37.9 °F","RH":"60%","DP":"30.2 °F","W":"9.8 mph","D":"WSW (250°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ Raining now 62° 3"}
- log: [STal] {"AL":[],"BAR":"🌦️ Light precipitation approaching — moderate rain inbound (31 dBZ max). ETA ⏱️0m:26s (~2:47 PM). Nothing severe, but stay dry! 💧 · 🟡 88 near-miss "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":31,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4562 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":32,"inboundN":12,"directN":33,"directMax":32,"windows":"0-29m/30dBZ/12c 65-77m/29dBZ/8c 92-101m/31dBZ/6c 105-109m/32dBZ/2c 114-120m/26dBZ/3c 129-134m/27dBZ/2c"}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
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
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://services9.arcgis.com/RHVPKKiFTONKtxq3/arcgis/rest/services/Active_Hurricanes_v1/FeatureServer/9/query?where=1%3D1&outFields=*&f=geojson&resultRecordCoun`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51664114713 · ref claude/storm-tracker-lightning-api-ogdk1k @ b994f60093e326f97c5cea7a37a0bfb8d5a45ba1
