# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T12:59:06.045Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.719bab`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":17454,"maxDbz":58,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":33,"directMax":33,"sfcObs":{"kmh":15.75,"dir":244.99999999999994,"gustKmh":29.632,"src":"KAJR","distMi":7.959496767899916,"at":1798117164646,"lat":34.607286,"lon":-83.506403},"wind":[15.75,244.99999999999994],"cur":{"t":9.6,"feels":7.343078054327997,"rh":87,"p":1006.9,"cloud":75,"gust":29.632,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":44.3724,"modelFields":[],"at":1798117164647}},"hero":"Mostly Cloudy | Measured · KAJR · 8 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 07:00 · model run time not provided","stormCount":4787,"version":"StormTracker v8.55"}`
- seconds to data: 27
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/87mph · LLJ 60°/32 · downwind(LINE) 43°/142 · upwind 39°/56
- log: [Pirate] next hour: Light rain ending in 21 min, returning 21 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0299 0.0317 0.0299 0.0283 0.0267 0.0252 0.0238 0.0224 0.0212 0.0200 0.0189 0.0178 0.0139 0.0108 0.0084 0.0065 0.0051 0.0039 0.0031 0.0017 0.0006 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- radar scan finished
- startup screen gone
- log: [LineMotion] rain itself (NEXRAD mosaic): 35°/78mph from 153 blocks, confidence 0.83 (not used)
- log: [ltg] WarPulse (shared): 10 live strikes (quota cost ?)
- log: [LineMotion] frames: 0/6 pairs usable
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":17454,"maxDbz":58,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":33,"directMax":33,"sfcObs":{"kmh":15.75,"dir":244.99999999999994,"gustKmh":29.632,"src":"KAJR","distMi":7.959496767899916,"at":1798117164646,"lat":34.607286,"lon":-83.506403},"wind":[15.75,244.99999999999994],"cur":{"t":9.6,"feels":7.343078054327997,"rh":87,"p":1006.9,"cloud":75,"gust":29.632,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":44.3724,"modelFields":[],"at":1798117164647}},"hero":"Mostly Cloudy | Measured · KAJR · 8 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 07:00 · model run time not provided","stormCount":4787,"version":"StormTracker v8.55"}
- scan dump a: 17454 pts
- log: [STcmp] {"T":"49.3°","FL":"45.2 °F","RH":"87%","DP":"45.7 °F","W":"9.8 mph","D":"WSW (245°)","G":"18.4 mph","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌦️ 💧20% 62° 31° NW"}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 33 dBZ). First cell center ETA ⏱️0m:28s (~7:00 AM). Not dangerous, just wet. 🌂 · 🟡 38 near-miss ("}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":6,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4220 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":33,"inboundN":12,"directN":17,"directMax":33,"windows":"0-2m/27dBZ/1c 4-26m/33dBZ/10c 53-66m/32dBZ/6c"}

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
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51589921315 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
