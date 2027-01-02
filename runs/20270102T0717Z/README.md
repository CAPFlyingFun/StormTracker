# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2027-01-02T07:15:57.246Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.54808d`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":551,"maxDbz":41,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":10.182,"dir":249.99999999999994,"gustKmh":10.182,"src":"KAJR","distMi":7.959496767899916,"at":1798874178688,"lat":34.607286,"lon":-83.506403},"wind":[10.182,249.99999999999994],"cur":{"t":9.2,"feels":7.656891043790139,"rh":44,"p":1020.4,"cloud":100,"gust":10.182,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.28803333333333,"modelFields":[],"at":1798874178688}},"hero":"Overcast | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-02 02:00 · model run time not provided","stormCount":197,"version":"StormTracker v8.82"}`
- seconds to data: 20
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 132°/53mph · LLJ 107°/23 · downwind(LINE) 139°/86 · upwind 149°/34
- log: [LineMotion] rain itself (NEXRAD mosaic): not measured (not used)
- radar scan finished
- log: [LineMotion] frames: too little rain to measure (10/78 bins)
- log: [LineMotion] frames: too little rain to measure (28/10 bins)
- startup screen gone
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] frames (NEXRAD mosaic): 110°/29mph median of 4 x 20-min pairs (109°/29@98b, 111°/28@93b, 115°/30@70b, 85°/34@43b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":551,"maxDbz":41,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":10.182,"dir":249.99999999999994,"gustKmh":10.182,"src":"KAJR","distMi":7.959496767899916,"at":1798874178688,"lat":34.607286,"lon":-83.506403},"wind":[10.182,249.99999999999994],"cur":{"t":9.2,"feels":7.656891043790139,"rh":44,"p":1020.4,"cloud":100,"gust":10.182,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.28803333333333,"modelFields":[],"at":1798874178688}},"hero":"Overcast | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2027-01-02 02:00 · model run time not provided","stormCount":197,"version":"StormTracker v8.82"}
- scan dump a: 551 pts
- log: [STcmp] {"T":"48.6°","FL":"45.8 °F","RH":"44%","DP":"27.9 °F","W":"6.3 mph","D":"WSW (250°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 1/2 🌤️ 💧2% 64° 34° NWS S"}
- log: [STal] {"AL":[],"BAR":"📡 No storms on direct course (≤6 mi miss). Tracking 197 cells further out: 🔵 11 tracking (12-48 mi) · ⚪ 186 distant (48+ mi)."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":20,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":10}
- sonar card text saved (3968 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (12)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Failed to load resource: the server responded with a status of 422 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (8)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `422 https://iem.weather.im/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-202701020635/7/34/50.png → Did not get image data back. URL: http://iem-backend.local/cgi-bin/mapserv/mapserv.fcgi?map=/opt/iem/data/wms/nexrad/ridge.map&transparent=true&sector=uscomp&prod=n0q&year=2027&month=01&day=02&time=0635&version=1.1.1&request=GetMap&service=`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/climo/reports/270102_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/53264995500 · ref claude/storm-tracker-lightning-api-ogdk1k @ 159fcc31392062a369dec1341f7f927d02c73f7c
