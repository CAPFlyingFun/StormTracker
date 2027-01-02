# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2027-01-02T00:44:27.272Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.f4bae3`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":402,"maxDbz":37,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":10.184000000000001,"dir":224.99999999999997,"gustKmh":10.184000000000001,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798850678852,"lat":34.607286,"lon":-83.506403},"wind":[10.184000000000001,224.99999999999997],"cur":{"t":9.05,"feels":7.477169385517992,"rh":46,"p":1022.8,"cloud":100,"gust":10.184000000000001,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":49.636183333333335,"modelFields":[],"at":1798850678852}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 50 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-01 19:00 · model run time not provided","stormCount":103,"version":"StormTracker v8.82"}`
- seconds to data: 19
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 135°/53mph · LLJ 99°/20 · downwind(LINE) 143°/90 · upwind 153°/39
- radar scan finished
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] rain itself (NEXRAD mosaic): not measured (not used)
- log: [LineMotion] frames: too little rain to measure (15/31 bins)
- log: [LineMotion] frames: too little rain to measure (34/15 bins)
- startup screen gone
- log: [Pirate] next hour: Drizzle ending in 16 min. · cache miss
- log: [Pirate] minutes in/h: 0.0097 0.0081 0.0067 0.0056 0.0046 0.0038 0.0032 0.0029 0.0024 0.0019 0.0015 0.0012 0.0009 0.0006 0.0004 0.0002 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] frames (NEXRAD mosaic): 127°/34mph median of 5 x 20-min pairs (124°/30@440b, 127°/34@375b, 127°/34@451b, 125°/35@482b, 124°/36@515b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":402,"maxDbz":37,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":10.184000000000001,"dir":224.99999999999997,"gustKmh":10.184000000000001,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798850678852,"lat":34.607286,"lon":-83.506403},"wind":[10.184000000000001,224.99999999999997],"cur":{"t":9.05,"feels":7.477169385517992,"rh":46,"p":1022.8,"cloud":100,"gust":10.184000000000001,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":49.636183333333335,"modelFields":[],"at":1798850678852}},"hero":"Overcast | Measured · KTOC+KAJR · 12 mi · 50 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-01 19:00 · model run time not provided","stormCount":103,"version":"StormTracker v8.82"}
- scan dump a: 402 pts
- log: [STcmp] {"T":"48.3°","FL":"45.5 °F","RH":"46%","DP":"28.4 °F","W":"6.3 mph","D":"SW (225°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 1/1 ⛅ 💧3% 51° 38° NWS Sat"}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 30 dBZ). ETA ⏱️NOW (~6:44 PM). Not dangerous, just wet. 🌂 · 🔵 7 tracking (12-48 mi) · ⚪ 63 distan"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":11,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":10}
- sonar card text saved (4036 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KTOC+KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (17)**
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
- `Failed to load resource: the server responded with a status of 422 ()`

**Failed requests (15)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `422 https://iem.weather.im/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202701020020/7/34/51.png → Did not get image data back. URL: http://iem-backend.local/cgi-bin/mapserv/mapserv.fcgi?map=/opt/iem/data/wms/nexrad/ridge.map&transparent=true&sector=uscomp&prod=n0q&year=2027&month=01&day=02&time=0020&version=1.1.1&request=GetMap&service=`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `422 https://iem.weather.im/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202701020020/7/34/51.png → Did not get image data back. URL: http://iem-backend.local/cgi-bin/mapserv/mapserv.fcgi?map=/opt/iem/data/wms/nexrad/ridge.map&transparent=true&sector=uscomp&prod=n0q&year=2027&month=01&day=02&time=0020&version=1.1.1&request=GetMap&service=`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `422 https://iem.weather.im/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202701012330/7/33/50.png → Did not get image data back. URL: http://iem-backend.local/cgi-bin/mapserv/mapserv.fcgi?map=/opt/iem/data/wms/nexrad/ridge.map&transparent=true&sector=uscomp&prod=n0q&year=2027&month=01&day=01&time=2330&version=1.1.1&request=GetMap&service=`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://services9.arcgis.com/RHVPKKiFTONKtxq3/arcgis/rest/services/Active_Hurricanes_v1/FeatureServer/4/query?where=1%3D1&outFields=*&f=geojson&resultRecordCoun`
- `FAIL net::ERR_ABORTED https://services9.arcgis.com/RHVPKKiFTONKtxq3/arcgis/rest/services/Active_Hurricanes_v1/FeatureServer/4/query?where=1%3D1&outFields=*&f=geojson&resultRecordCoun`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/53224745747 · ref claude/storm-tracker-lightning-api-ogdk1k @ 159fcc31392062a369dec1341f7f927d02c73f7c
