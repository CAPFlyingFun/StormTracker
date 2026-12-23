# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T22:04:18.210Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.16196e`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":14624,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":12.036000000000001,"dir":60,"gustKmh":12.036000000000001,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798063476333,"lat":34.607286,"lon":-83.506403},"wind":[12.036000000000001,60],"cur":{"t":14.85,"feels":14.850000000000003,"rh":95,"p":1005.5,"cloud":100,"gust":12.036000000000001,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":49.6055,"modelFields":[],"at":1798063476333}},"hero":"Fog | Measured · KGVL+KAJR · 30 mi · 50 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 17:00 · model run time not provided","stormCount":7985,"version":"StormTracker v8.46"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 49°/61mph · LLJ 2°/21 · downwind(LINE) 58°/110 · upwind 68°/50
- log: [Pirate] next hour: Rain ending in 16 min, returning 1 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0034 0.0042 0.0052 0.0065 0.0081 0.0100 0.0124 0.0100 0.0081 0.0065 0.0052 0.0042 0.0034 0.0025 0.0013 0.0005 0.0000 0.0009 0.0024 0.0037 0.0051 0.0070 0.0096 0.0132 0.0181 0.0248 0.0341 0.0341 0.0341 0.0341 0.0341 
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 104 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 60°/47mph median of 6 x 20-min pairs (60°/46@4367b, 57°/50@4536b, 61°/48@4231b, 67°/37@4291b, 82°/37@4435b, 58°/52@4358b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":14624,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":12.036000000000001,"dir":60,"gustKmh":12.036000000000001,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798063476333,"lat":34.607286,"lon":-83.506403},"wind":[12.036000000000001,60],"cur":{"t":14.85,"feels":14.850000000000003,"rh":95,"p":1005.5,"cloud":100,"gust":12.036000000000001,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":49.6055,"modelFields":[],"at":1798063476333}},"hero":"Fog | Measured · KGVL+KAJR · 30 mi · 50 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 17:00 · model run time not provided","stormCount":7985,"version":"StormTracker v8.46"}
- scan dump a: 14624 pts
- log: [STcmp] {"T":"58.7°","FL":"58.7 °F","RH":"95%","DP":"57.2 °F","W":"7.5 mph","D":"ENE (60°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 59° 46° N"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"🌊 NWS: Flood Watch — in effect — ends in 19h:55m:02s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 10:00 AM –"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":2,"lastNewAlert":"2026-12-23T21:34:56.777Z","scanEveryMin":5}
- sonar card text saved (4014 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KGVL+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":42,"inboundN":12,"directN":84,"directMax":42,"windows":"46-49m/25dBZ/1c 54-57m/25dBZ/1c 66-69m/25dBZ/1c 71-77m/25dBZ/2c 80-134m/42dBZ/44c 136-139m/25dBZ/1c 141-158m/35dBZ/6c 160-163m/25dBZ/1c 173-182m/30dBZ/3c 184-187m/25dBZ/1c 190-193m/25dBZ/1c 203-208m/30dBZ/2c 211-240m/35dBZ/17c 250-256m/25dBZ/3c"}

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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51448859564 · ref claude/storm-tracker-lightning-api-ogdk1k @ 811fdf3cecd4133e266fc2ac1a97d32e78575bad
