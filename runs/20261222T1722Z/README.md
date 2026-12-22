# StormTracker play-test

- target: **branch** (http://127.0.0.1:34565/StormTracker/)
- started: 2026-12-22T17:19:13.802Z
- note: v8.36 outlook percentages

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":4163,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟡 4 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":21.292,"dir":90,"gustKmh":21.292,"src":"KPNS","distMi":4.308727498134383,"at":1797959973876,"lat":30.421309,"lon":-87.2169149},"wind":[21.292,90],"cur":{"t":16.35,"feels":16.35,"rh":86,"p":1014.6,"cloud":100,"gust":21.292,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":74.55165,"modelFields":[],"at":1797959973876}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 75 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 12:00 · model run time not provided","stormCount":1388,"version":"StormTracker v8.36"}`
- seconds to data: 17
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- log: [Outlooks] SPC d1 Slight, d2 Slight {"torn":{"pct":5,"sig":false},"wind":{"pct":15,"sig":false},"hail":{"pct":5,"sig":false}} {"torn":{"pct":5,"sig":false},"hail":{"pct":0,"sig":false},"wind":{"pct":15,"sig":false}} · WPC d1 Slight, d2 Slig
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":4163,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟡 4 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":21.292,"dir":90,"gustKmh":21.292,"src":"KPNS","distMi":4.308727498134383,"at":1797959973876,"lat":30.421309,"lon":-87.2169149},"wind":[21.292,90],"cur":{"t":16.35,"feels":16.35,"rh":86,"p":1014.6,"cloud":100,"gust":21.292,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":74.55165,"modelFields":[],"at":1797959973876}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 75 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 12:00 · model run time not provided","stormCount":1388,"version":"StormTracker v8.36"}
- log: [OLprobe] card ["⚠️ OFFICIAL OUTLOOKS ⛈️ Severe storms: 15% chance within 25 mi · Slight, 2 of 5 💨 Wind 15% · 🧊 Hail 5% · 🌪️ Tornado 5% Today 10:30 AM – Tomorrow 6:00 AM · scattered severe storms possible NOAA Storm Prediction Center · D
- log: [OLprobe] ticker 🌊⚠️ NWS: Rip Current Statement — starts in 40m:10s, ends in 54h:40m:10s│🔵 NWS: High Surf Advisory — starts in 3h:40m:10s, ends in 48h:40m:10s│🌊 NWS: Flood Watch — starts in 6h:40m:10s, ends in 36h:40m:10s│⛈️ SPC: 15% sev

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-ol-top.png](pensacola-fl-phone-ol-top.png)
![pensacola-fl-phone-ol-card.png](pensacola-fl-phone-ol-card.png)

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":3,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":6.476,"dir":115,"gustKmh":6.476,"src":"KAJR","distMi":7.959496767899916,"at":1797960063014,"lat":34.607286,"lon":-83.506403},"wind":[6.476,115],"cur":{"t":13.899999999999999,"feels":13.899999999999999,"rh":39,"p":1021.1,"cloud":0,"gust":6.476,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":65.88603333333333,"modelFields":[],"at":1797960063014}},"hero":"Clear | Measured · KAJR · 8 mi · 66 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 12:00 · model run time not provided","stormCount":2,"version":"StormTracker v8.36"}`
- seconds to data: 28
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- startup screen gone
- log: [Outlooks] SPC d2 Marginal {"torn":{"pct":0,"sig":false},"hail":{"pct":0,"sig":false},"wind":{"pct":5,"sig":false}} · WPC d2 Slight · HWO none
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":3,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":6.476,"dir":115,"gustKmh":6.476,"src":"KAJR","distMi":7.959496767899916,"at":1797960063014,"lat":34.607286,"lon":-83.506403},"wind":[6.476,115],"cur":{"t":13.899999999999999,"feels":13.899999999999999,"rh":39,"p":1021.1,"cloud":0,"gust":6.476,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":65.88603333333333,"modelFields":[],"at":1797960063014}},"hero":"Clear | Measured · KAJR · 8 mi · 66 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 12:00 · model run time not provided","stormCount":2,"version":"StormTracker v8.36"}
- log: [OLprobe] card ["⚠️ OFFICIAL OUTLOOKS ⛈️ Severe storms: 5% chance within 25 mi · Marginal, 1 of 5 💨 Wind 5% · 🧊 Hail <5% · 🌪️ Tornado <2% Tomorrow 6:00 AM – Thursday 6:00 AM · isolated severe storms possible NOAA Storm Prediction Center 
- log: [OLprobe] ticker 🌊 NWS: Flood Watch — starts in 12h:38m:41s, ends in 48h:38m:41s│⛈️ SPC: 5% severe-storm chance Tomorrow (Marginal)│🌊 WPC: 15%+ flash-flood chance Tomorrow 6:00 AM – Thursday 6:00 AM (Slight)

**Console errors (15)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:34565' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (14)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-ol-top.png](6725-highway-17-clarkesville-ga-30523-phone-ol-top.png)
![6725-highway-17-clarkesville-ga-30523-phone-ol-card.png](6725-highway-17-clarkesville-ga-30523-phone-ol-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51121055972 · ref claude/storm-tracker-lightning-api-ogdk1k @ 2d6ad8920898aaa297307d56e35b26f5946ac8f8
