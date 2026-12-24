# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T22:16:02.445Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.9dd1a1`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":20931,"maxDbz":53,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":28,"directMax":28,"sfcObs":{"kmh":15.661999999999999,"dir":250,"gustKmh":15.661999999999999,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798150587456,"lat":34.607286,"lon":-83.506403},"wind":[15.661999999999999,250],"cur":{"t":4.95,"feels":1.6027442390416031,"rh":70,"p":1009.2,"cloud":100,"gust":15.661999999999999,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":61.37786666666667,"modelFields":[],"at":1798150587457}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 62 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 17:00 · model run time not provided","stormCount":5594,"version":"StormTracker v8.57"}`
- seconds to data: 40
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/97mph · LLJ 118°/31 · downwind(LINE) 36°/187 · upwind 27°/93
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0097 0.0113 0.0132 0.0153 0.0178 0.0170 0.0161 0.0153 0.0146 0.0139 0.0132 0.0125 0.0119 0.0113 0.0108 0.0102 0.0096 0.0091 0.0086 0.0081 0.0076 0.0072 0.0068 0.0064 0.0061 0.0065 0.0070 0.0075 0.0081 0.0087 0.0093 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] rain itself (RainViewer): 37°/80mph from 106 blocks, confidence 0.62
- log: [LineMotion] frames (RainViewer): 87°/23mph median of 5 x 20-min pairs (85°/15@6635b, 94°/20@7637b, 92°/23@7713b, 34°/98@7765b, 75°/30@7603b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":20931,"maxDbz":53,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":28,"directMax":28,"sfcObs":{"kmh":15.661999999999999,"dir":250,"gustKmh":15.661999999999999,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798150587456,"lat":34.607286,"lon":-83.506403},"wind":[15.661999999999999,250],"cur":{"t":4.95,"feels":1.6027442390416031,"rh":70,"p":1009.2,"cloud":100,"gust":15.661999999999999,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":61.37786666666667,"modelFields":[],"at":1798150587457}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 62 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 17:00 · model run time not provided","stormCount":5594,"version":"StormTracker v8.57"}
- scan dump a: 20931 pts
- log: [STcmp] {"T":"40.9°","FL":"34.9 °F","RH":"70%","DP":"32.0 °F","W":"9.7 mph","D":"WSW (250°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌨️ 💧30% 62° 31° NW"}
- log: [STal] {"AL":[],"BAR":"🌦️ Light precipitation approaching — light rain inbound (29 dBZ max). First cell center ETA ⏱️25m:26s (~4:42 PM). Nothing severe, but stay dry! 💧 · "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":20,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4454 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":28,"inboundN":5,"directN":5,"directMax":28,"windows":"24-31m/27dBZ/2c 44-49m/28dBZ/2c 53-56m/25dBZ/1c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (6)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-24T20:51:21Z&end=2026-12-24T22:16:21Z`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51676681514 · ref claude/storm-tracker-lightning-api-ogdk1k @ b994f60093e326f97c5cea7a37a0bfb8d5a45ba1
