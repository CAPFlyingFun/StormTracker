# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2027-01-01T22:15:59.605Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.5854f2`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":522,"maxDbz":42,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.256,"dir":214.99999999999997,"gustKmh":9.256,"src":"KAJR","distMi":7.959496767899916,"at":1798841782606,"lat":34.607286,"lon":-83.506403},"wind":[9.256,214.99999999999997],"cur":{"t":11.3,"feels":11.300000000000002,"rh":36,"p":1022.1,"cloud":0,"gust":9.256,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.295183333333334,"modelFields":[],"at":1798841782607}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-01 17:00 · model run time not provided","stormCount":171,"version":"StormTracker v8.82"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] rain itself (NEXRAD mosaic): 117°/34mph from 11 blocks, confidence 0.69 · winds not loaded yet
- log: [Corfidi] mean 133°/49mph · LLJ 91°/17 · downwind(LINE) 140°/87 · upwind 150°/38
- log: [LineMotion] frames: rain jumped 22→98 bins, pair skipped
- log: [LineMotion] frames: too little rain to measure (3/56 bins)
- log: [LineMotion] pairs disagree (198°/17, 124°/28, 118°/32, 73°/23); kept 124°/28, 118°/32 to match the rain itself
- log: [LineMotion] frames (NEXRAD mosaic): 121°/30mph median of 2 x 20-min pairs (124°/28@156b, 118°/32@129b)
- radar scan finished
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":522,"maxDbz":42,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.256,"dir":214.99999999999997,"gustKmh":9.256,"src":"KAJR","distMi":7.959496767899916,"at":1798841782606,"lat":34.607286,"lon":-83.506403},"wind":[9.256,214.99999999999997],"cur":{"t":11.3,"feels":11.300000000000002,"rh":36,"p":1022.1,"cloud":0,"gust":9.256,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.295183333333334,"modelFields":[],"at":1798841782607}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-01 17:00 · model run time not provided","stormCount":171,"version":"StormTracker v8.82"}
- scan dump a: 522 pts
- log: [STcmp] {"T":"52.3°","FL":"52.3 °F","RH":"36%","DP":"26.4 °F","W":"5.8 mph","D":"SW (215°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 1/1 🌤️ 💧5% 54° 38° NWS S"}
- log: [STal] {"AL":[],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 171 cells further out: 🔵 100 tracking (12-48 mi) · ⚪ 71 distant (48+ mi)."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":24,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":10}
- sonar card text saved (3589 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 422 ()`
- `Failed to load resource: the server responded with a status of 422 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (13)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `422 https://iem.weather.im/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202701012215/7/33/51.png → Did not get image data back. URL: http://iem-backend.local/cgi-bin/mapserv/mapserv.fcgi?map=/opt/iem/data/wms/nexrad/ridge.map&transparent=true&sector=uscomp&prod=n0q&year=2027&month=01&day=01&time=2215&version=1.1.1&request=GetMap&service=`
- `422 https://iem.weather.im/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202701012215/7/33/51.png → Did not get image data back. URL: http://iem-backend.local/cgi-bin/mapserv/mapserv.fcgi?map=/opt/iem/data/wms/nexrad/ridge.map&transparent=true&sector=uscomp&prod=n0q&year=2027&month=01&day=01&time=2215&version=1.1.1&request=GetMap&service=`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/53207923101 · ref claude/storm-tracker-lightning-api-ogdk1k @ 159fcc31392062a369dec1341f7f927d02c73f7c
