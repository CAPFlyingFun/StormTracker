# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T03:17:21.361Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.544a61`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":2678,"maxDbz":42,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":33,"directMax":33,"sfcObs":{"kmh":4.68,"dir":5,"gustKmh":4.68,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798341452951,"lat":34.607286,"lon":-83.506403},"wind":[4.68,5],"cur":{"t":3.95,"feels":3.9499999999999997,"rh":60,"p":1027.2,"cloud":0,"gust":4.68,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":42.54915,"modelFields":[],"at":1798341452951}},"hero":"Clear | Measured · KTOC+KAJR · 12 mi · 43 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-26 22:00 · model run time not provided","stormCount":432,"version":"StormTracker v8.71"}`
- seconds to data: 22
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 51°/42mph · LLJ 355°/12 · downwind(LINE) 58°/78 · upwind 66°/37
- log: [Pirate] next hour: Light snow starting in 14 min. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0008 0.0019 0.0034 0.0045 0.0054 0.0064 0.0076 0.0091 0.0108 0.0128 0.0121 0.0114 0.0108 0.0102 0.0096 0.0091 0.0085 
- log: [LineMotion] rain itself (NEXRAD mosaic): 54°/51mph from 55 blocks, confidence 0.9
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 56°/53mph median of 3 x 20-min pairs (53°/55@143b, 56°/51@128b, 57°/55@62b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":2678,"maxDbz":42,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":33,"directMax":33,"sfcObs":{"kmh":4.68,"dir":5,"gustKmh":4.68,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798341452951,"lat":34.607286,"lon":-83.506403},"wind":[4.68,5],"cur":{"t":3.95,"feels":3.9499999999999997,"rh":60,"p":1027.2,"cloud":0,"gust":4.68,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":42.54915,"modelFields":[],"at":1798341452951}},"hero":"Clear | Measured · KTOC+KAJR · 12 mi · 43 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-26 22:00 · model run time not provided","stormCount":432,"version":"StormTracker v8.71"}
- scan dump a: 2678 pts
- log: [STcmp] {"T":"39.1°","FL":"39.1 °F","RH":"60%","DP":"26.6 °F","W":"2.9 mph","D":"N (5°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/26 ☁️ 💧9% 50° 29° NWS "}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"☔ Heads up! Moderate rain/snow moving toward you (up to 32 dBZ). First cell center ETA ⏱️1h:09m:41s (~10:27 PM). Not dangerous, just wet. 🌂 · 🟡 94 n"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":28,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4206 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":33,"inboundN":12,"directN":25,"directMax":33,"windows":"68-71m/26dBZ/1c 75-78m/26dBZ/1c 153-156m/27dBZ/1c 180-187m/29dBZ/2c 190-193m/27dBZ/1c 201-206m/25dBZ/2c 208-211m/28dBZ/2c 233-243m/31dBZ/4c 245-250m/32dBZ/1c 253-256m/26dBZ/1c 269-272m/28dBZ/1c 276-279m/26dBZ/1c 283-297m/33dBZ/4c 353-356m/27dBZ/1c 358-361m/29dBZ/1c 363-366m/27dBZ/1c"}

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

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52049509138 · ref claude/storm-tracker-lightning-api-ogdk1k @ ccce115515d92d0d252cf94d257486a3ba2f44bd
