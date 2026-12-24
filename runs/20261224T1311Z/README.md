# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T13:09:54.444Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.3b89a5`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":17585,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":29,"directMax":29,"sfcObs":{"kmh":15.75,"dir":254.99999999999997,"gustKmh":15.75,"src":"KAJR","distMi":7.959496767899916,"at":1798117816054,"lat":34.607286,"lon":-83.506403},"wind":[15.75,254.99999999999997],"cur":{"t":9.45,"feels":7.157483585590474,"rh":88,"p":1006.9,"cloud":75,"gust":15.75,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":55.26753333333333,"modelFields":[],"at":1798117816055}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 55 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 08:00 · model run time not provided","stormCount":4837,"version":"StormTracker v8.56"}`
- seconds to data: 21
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 45°/85mph · LLJ 58°/32 · downwind(LINE) 42°/140 · upwind 38°/55
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain ending in 20 min, returning 1 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0221 0.0194 0.0171 0.0150 0.0132 0.0116 0.0102 0.0089 0.0078 0.0069 0.0061 0.0052 0.0045 0.0039 0.0034 0.0030 0.0020 0.0013 0.0008 0.0003 0.0000 0.0006 0.0015 0.0028 0.0036 0.0045 0.0057 0.0072 0.0091 0.0114 0.0144 
- log: [ltg] WarPulse (shared): 15 live strikes (quota cost ?)
- log: [LineMotion] rain itself (NEXRAD mosaic): 35°/78mph from 148 blocks, confidence 0.81
- log: [LineMotion] frames (NEXRAD mosaic): 35°/84mph median of 6 x 20-min pairs (36°/86@2349b, 35°/83@2224b, 35°/86@2159b, 34°/75@2234b, 34°/81@2053b, 35°/90@2026b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":17585,"maxDbz":56,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":29,"directMax":29,"sfcObs":{"kmh":15.75,"dir":254.99999999999997,"gustKmh":15.75,"src":"KAJR","distMi":7.959496767899916,"at":1798117816054,"lat":34.607286,"lon":-83.506403},"wind":[15.75,254.99999999999997],"cur":{"t":9.45,"feels":7.157483585590474,"rh":88,"p":1006.9,"cloud":75,"gust":15.75,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":55.26753333333333,"modelFields":[],"at":1798117816055}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 55 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 08:00 · model run time not provided","stormCount":4837,"version":"StormTracker v8.56"}
- scan dump a: 17585 pts
- log: [STcmp] {"T":"49.0°","FL":"44.9 °F","RH":"88%","DP":"45.7 °F","W":"9.8 mph","D":"WSW (255°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 ☁️ Raining now 62° 3"}
- log: [STal] {"AL":[],"BAR":"🌦️ Light precipitation approaching — light rain inbound (26 dBZ max). Possible ETA ~7:50 AM (may shift). Nothing severe, but stay dry! 💧 · 🟡 16 nea"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":21,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4491 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":29,"inboundN":2,"directN":2,"directMax":29,"windows":"0-2m/27dBZ/1c"}

**Console errors (18)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/0/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=*&returnGeometry=false&f=json' from origin 'https://capflyin`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/4/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=*&returnGeometry=false&f=json' from origin 'https://capflyin`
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
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/0/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPo`
- `FAIL net::ERR_FAILED https://mapservices.weather.noaa.gov/vector/rest/services/hazards/wpc_precip_hazards/MapServer/4/query?geometry=-83.506403,34.607286&geometryType=esriGeometryPo`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51591700171 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
