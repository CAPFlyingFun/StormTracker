# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T21:46:24.381Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.db11dd`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":23466,"maxDbz":58,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":29,"directMax":29,"sfcObs":{"kmh":11.11,"dir":249.99999999999994,"gustKmh":11.11,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798148804852,"lat":34.607286,"lon":-83.506403},"wind":[11.11,249.99999999999994],"cur":{"t":5.55,"feels":3.105599622221149,"rh":63,"p":1009.6,"cloud":100,"gust":11.11,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":51.74745,"modelFields":[],"at":1798148804852}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 52 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 16:00 · model run time not provided","stormCount":6494,"version":"StormTracker v8.57"}`
- seconds to data: 21
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 45°/100mph · LLJ 104°/25 · downwind(LINE) 38°/188 · upwind 31°/90
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Drizzle for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0083 0.0077 0.0071 0.0066 0.0061 0.0067 0.0073 0.0080 0.0088 0.0097 0.0106 0.0117 0.0128 0.0141 0.0154 0.0152 0.0150 0.0148 0.0146 0.0144 0.0142 0.0140 0.0138 0.0136 0.0134 0.0130 0.0126 0.0123 0.0119 0.0116 0.0112 
- log: [LineMotion] rain itself (NEXRAD mosaic): 39°/77mph from 117 blocks, confidence 0.59
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 38°/99mph median of 3 x 20-min pairs (38°/99@2286b, 38°/100@2684b, 35°/96@3014b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":23466,"maxDbz":58,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":29,"directMax":29,"sfcObs":{"kmh":11.11,"dir":249.99999999999994,"gustKmh":11.11,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798148804852,"lat":34.607286,"lon":-83.506403},"wind":[11.11,249.99999999999994],"cur":{"t":5.55,"feels":3.105599622221149,"rh":63,"p":1009.6,"cloud":100,"gust":11.11,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":51.74745,"modelFields":[],"at":1798148804852}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 52 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 16:00 · model run time not provided","stormCount":6494,"version":"StormTracker v8.57"}
- scan dump a: 23466 pts
- log: [STcmp] {"T":"42.0°","FL":"37.6 °F","RH":"63%","DP":"30.2 °F","W":"6.9 mph","D":"WSW (250°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌨️ 💧30% 62° 31° NW"}
- log: [STal] {"AL":[],"BAR":"🌦️ Light precipitation approaching — light rain inbound (28 dBZ max). First cell center ETA ⏱️15m:30s (~4:02 PM). Nothing severe, but stay dry! 💧 · "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":20,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4655 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":29,"inboundN":12,"directN":26,"directMax":29,"windows":"14-22m/26dBZ/5c 24-32m/27dBZ/4c 36-44m/27dBZ/4c 49-63m/28dBZ/5c 67-72m/29dBZ/3c 76-79m/26dBZ/1c 91-100m/27dBZ/4c"}

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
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

**Failed requests (9)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51672573556 · ref claude/storm-tracker-lightning-api-ogdk1k @ b994f60093e326f97c5cea7a37a0bfb8d5a45ba1
