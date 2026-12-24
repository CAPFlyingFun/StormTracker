# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T03:39:01.723Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.ce9692`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":36224,"maxDbz":57,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🚨 1 inbound","inboundMax":40,"directMax":40,"sfcObs":{"kmh":4.63,"dir":70,"gustKmh":4.63,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798083558098,"lat":34.607286,"lon":-83.506403},"wind":[4.63,70],"cur":{"t":14.75,"feels":14.75,"rh":100,"p":1004.8,"cloud":100,"gust":4.63,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":44.30145,"modelFields":[],"at":1798083558099}},"hero":"Rain and Fog | Measured · KTOC+KAJR · 12 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 22:00 · model run time not provided","stormCount":10349,"version":"StormTracker v8.53"}`
- seconds to data: 25
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 47°/74mph · LLJ 15°/28 · downwind(LINE) 54°/126 · upwind 63°/53
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 21 min. · cache miss
- log: [Pirate] minutes in/h: 0.0124 0.0124 0.0133 0.0142 0.0151 0.0161 0.0172 0.0183 0.0196 0.0209 0.0223 0.0238 0.0180 0.0136 0.0102 0.0077 0.0058 0.0044 0.0033 0.0020 0.0007 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [ltg] WarPulse (shared): 22 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 83°/17mph median of 6 x 20-min pairs (82°/14@4649b, 82°/16@4635b, 88°/16@4499b, 84°/17@4940b, 69°/23@5079b, 74°/20@5343b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":36224,"maxDbz":57,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🚨 1 inbound","inboundMax":40,"directMax":40,"sfcObs":{"kmh":4.63,"dir":70,"gustKmh":4.63,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798083558098,"lat":34.607286,"lon":-83.506403},"wind":[4.63,70],"cur":{"t":14.75,"feels":14.75,"rh":100,"p":1004.8,"cloud":100,"gust":4.63,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":44.30145,"modelFields":[],"at":1798083558099}},"hero":"Rain and Fog | Measured · KTOC+KAJR · 12 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 22:00 · model run time not provided","stormCount":10349,"version":"StormTracker v8.53"}
- scan dump a: 36224 pts
- log: [STcmp] {"T":"58.5°","FL":"58.5 °F","RH":"100%","DP":"58.5 °F","W":"2.9 mph","D":"ENE (70°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧60% 59° 46° NW"}
- log: [STal] {"AL":[],"BAR":"⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 7:00 PM – Tomorrow 6:00 AM (Slight)"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":4,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4034 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🚨 1 inbound","inboundMax":40,"inboundN":12,"directN":23,"directMax":40,"windows":"4-7m/25dBZ/1c 98-106m/29dBZ/3c 171-177m/29dBZ/2c 182-212m/40dBZ/17c"}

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

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51502167743 · ref claude/storm-tracker-lightning-api-ogdk1k @ a232dd81c550153f2761d8ac59155566d76d1d24
