# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-27T12:17:33.524Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.126c31`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":25226,"maxDbz":53,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":31,"directMax":31,"sfcObs":{"kmh":9.336,"dir":40,"gustKmh":9.336,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798373871687,"lat":34.607286,"lon":-83.506403},"wind":[9.336,40],"cur":{"t":3.45,"feels":0.9808545899667188,"rh":73,"p":1021.4,"cloud":100,"gust":9.336,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":22.861433333333334,"modelFields":[],"at":1798373871688}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 23 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 07:00 · model run time not provided","stormCount":6588,"version":"StormTracker v8.71"}`
- seconds to data: 20
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 39°/56mph · LLJ 0°/30 · downwind(LINE) 51°/91 · upwind 68°/38
- log: [LineMotion] rain itself (NEXRAD mosaic): 41°/40mph from 244 blocks, confidence 0.77
- radar scan finished
- log: [Pirate] next hour: Light snow starting in 4 min. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0005 0.0011 0.0019 0.0029 0.0040 0.0045 0.0051 0.0057 0.0064 0.0072 0.0063 0.0065 0.0067 0.0070 0.0073 0.0075 0.0078 0.0081 0.0084 0.0087 0.0080 0.0073 0.0067 0.0061 0.0056 0.0052 0.0047 
- log: [LineMotion] frames (NEXRAD mosaic): 61°/31mph median of 6 x 20-min pairs (59°/28@5272b, 77°/26@5165b, 62°/32@4927b, 60°/33@4760b, 66°/34@4764b, 57°/30@4382b)
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":25226,"maxDbz":53,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":31,"directMax":31,"sfcObs":{"kmh":9.336,"dir":40,"gustKmh":9.336,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798373871687,"lat":34.607286,"lon":-83.506403},"wind":[9.336,40],"cur":{"t":3.45,"feels":0.9808545899667188,"rh":73,"p":1021.4,"cloud":100,"gust":9.336,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":22.861433333333334,"modelFields":[],"at":1798373871688}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 23 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-27 07:00 · model run time not provided","stormCount":6588,"version":"StormTracker v8.71"}
- scan dump a: 25226 pts
- log: [STcmp] {"T":"38.2°","FL":"33.8 °F","RH":"73%","DP":"30.2 °F","W":"5.8 mph","D":"NE (40°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/27 🌨️ 💧100% 42° 31° N"}
- log: [STal] {"AL":["Winter Weather Advisory to 12-27T19:00"],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 34 dBZ). First cell center ETA ⏱️25m:38s (~6:43 AM). Not dangerous, just wet. 🌂 · 🟡 84 near-miss "}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":15,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (3883 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":31,"inboundN":8,"directN":8,"directMax":31,"windows":"24-27m/27dBZ/1c 29-32m/31dBZ/1c 106-112m/28dBZ/2c 117-120m/26dBZ/1c 170-180m/28dBZ/3c"}

**Console errors (18)**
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
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/52107239984 · ref claude/storm-tracker-lightning-api-ogdk1k @ bf342a787c6d2a485a93ffe80f3e7ae8404e173b
