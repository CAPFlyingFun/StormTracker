# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2027-01-02T02:45:24.370Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.ae3e0f`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":141,"maxDbz":35,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":28,"directMax":28,"sfcObs":{"kmh":7.404,"dir":254.99999999999997,"gustKmh":7.404,"src":"KAJR","distMi":7.959496767899916,"at":1798857935595,"lat":34.607286,"lon":-83.506403},"wind":[7.404,254.99999999999997],"cur":{"t":8.45,"feels":7.33746775599208,"rh":46,"p":1022.4,"cloud":100,"gust":7.404,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":70.59036666666667,"modelFields":[],"at":1798857935595}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 71 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-01 21:00 · model run time not provided","stormCount":54,"version":"StormTracker v8.82"}`
- seconds to data: 18
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 136°/51mph · LLJ 119°/18 · downwind(LINE) 139°/84 · upwind 145°/34
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] rain itself (NEXRAD mosaic): 129°/24mph from 6 blocks, confidence 0.5
- log: [LineMotion] frames: too little rain to measure (14/30 bins)
- log: [LineMotion] frames: too little rain to measure (10/19 bins)
- log: [LineMotion] frames: too little rain to measure (9/14 bins)
- log: [LineMotion] frames: too little rain to measure (7/10 bins)
- log: [LineMotion] frames: too little rain to measure (6/9 bins)
- log: [Pirate] next hour: Light rain ending in 25 min. · cache miss
- log: [Pirate] minutes in/h: 0.0246 0.0263 0.0281 0.0299 0.0319 0.0341 0.0304 0.0271 0.0241 0.0215 0.0192 0.0171 0.0152 0.0136 0.0121 0.0108 0.0088 0.0072 0.0059 0.0048 0.0039 0.0032 0.0022 0.0012 0.0005 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] frames: too little rain to measure (8/7 bins)
- log: [LineMotion] frames (NEXRAD mosaic): 129°/30mph median of 5 x 20-min pairs (129°/30@284b, 129°/29@320b, 132°/33@294b, 133°/31@290b, 127°/29@292b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":141,"maxDbz":35,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":28,"directMax":28,"sfcObs":{"kmh":7.404,"dir":254.99999999999997,"gustKmh":7.404,"src":"KAJR","distMi":7.959496767899916,"at":1798857935595,"lat":34.607286,"lon":-83.506403},"wind":[7.404,254.99999999999997],"cur":{"t":8.45,"feels":7.33746775599208,"rh":46,"p":1022.4,"cloud":100,"gust":7.404,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":70.59036666666667,"modelFields":[],"at":1798857935595}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 71 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-01 21:00 · model run time not provided","stormCount":54,"version":"StormTracker v8.82"}
- scan dump a: 141 pts
- log: [STcmp] {"T":"47.2°","FL":"45.2 °F","RH":"46%","DP":"27.5 °F","W":"4.6 mph","D":"WSW (255°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 1/1 ⛅ Raining now 51° 38° "}
- log: [STal] {"AL":[],"BAR":"🌧️ Moderate rain heading your way from the NW (309°) at 33 mph. Strongest 32 dBZ. ETA ⏱️NOW (~8:45 PM). Might want to grab an umbrella! ☂️ · 🔵 2 tra"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":7,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":10}
- sonar card text saved (3989 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":28,"inboundN":2,"directN":2,"directMax":28,"windows":"0-10m/28dBZ/2c"}

**Console errors (17)**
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
- `Failed to load resource: the server responded with a status of 422 ()`
- `Failed to load resource: the server responded with a status of 422 ()`
- `Failed to load resource: the server responded with a status of 422 ()`

**Failed requests (12)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `422 https://iem.weather.im/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202701020240/5/8/13.png → Did not get image data back. URL: http://iem-backend.local/cgi-bin/mapserv/mapserv.fcgi?map=/opt/iem/data/wms/nexrad/ridge.map&transparent=true&sector=uscomp&prod=n0q&year=2027&month=01&day=02&time=0240&version=1.1.1&request=GetMap&service=`
- `422 https://iem.weather.im/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202701020240/7/33/50.png → Did not get image data back. URL: http://iem-backend.local/cgi-bin/mapserv/mapserv.fcgi?map=/opt/iem/data/wms/nexrad/ridge.map&transparent=true&sector=uscomp&prod=n0q&year=2027&month=01&day=02&time=0240&version=1.1.1&request=GetMap&service=`
- `422 https://iem.weather.im/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202701020240/7/33/50.png → Did not get image data back. URL: http://iem-backend.local/cgi-bin/mapserv/mapserv.fcgi?map=/opt/iem/data/wms/nexrad/ridge.map&transparent=true&sector=uscomp&prod=n0q&year=2027&month=01&day=02&time=0240&version=1.1.1&request=GetMap&service=`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/53237632378 · ref claude/storm-tracker-lightning-api-ogdk1k @ 159fcc31392062a369dec1341f7f927d02c73f7c
