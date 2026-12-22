# StormTracker play-test

- target: **branch** (http://127.0.0.1:34343/StormTracker/)
- started: 2026-12-22T17:10:41.498Z
- note: v8.36 outlook percentages

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":8452,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟡 9 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":19.439999999999998,"dir":90,"gustKmh":19.439999999999998,"src":"KPNS","distMi":4.308727498134383,"at":1797959449620,"lat":30.421309,"lon":-87.2169149},"wind":[19.439999999999998,90],"cur":{"t":16.35,"feels":16.35,"rh":86,"p":1015,"cloud":100,"gust":19.439999999999998,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":65.82615,"modelFields":[],"at":1797959449620}},"hero":"Moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 66 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 12:00 · model run time not provided","stormCount":1571,"version":"StormTracker v8.36"}`
- seconds to data: 16
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- log: [Outlooks] SPC d1 Slight, d2 Slight {"hail":{"pct":5,"sig":false},"wind":{"pct":15,"sig":false},"torn":{"pct":5,"sig":false}} {"torn":{"pct":5,"sig":false},"wind":{"pct":15,"sig":false},"hail":{"pct":0,"sig":false}} · WPC d1 Slight, d2 Slig
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":8452,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟡 9 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":19.439999999999998,"dir":90,"gustKmh":19.439999999999998,"src":"KPNS","distMi":4.308727498134383,"at":1797959449620,"lat":30.421309,"lon":-87.2169149},"wind":[19.439999999999998,90],"cur":{"t":16.35,"feels":16.35,"rh":86,"p":1015,"cloud":100,"gust":19.439999999999998,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":65.82615,"modelFields":[],"at":1797959449620}},"hero":"Moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 66 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 12:00 · model run time not provided","stormCount":1571,"version":"StormTracker v8.36"}
- log: [OLprobe] card ["⚠️ OFFICIAL OUTLOOKS ⛈️ Severe storms: 15% chance within 25 mi · Slight, 2 of 5 💨 Wind 15% · 🧊 Hail 5% · 🌪️ Tornado 5% Today 10:30 AM – Tomorrow 6:00 AM · scattered severe storms possible NOAA Storm Prediction Center · D
- log: [OLprobe] ticker 🌊⚠️ NWS: Rip Current Statement — starts in 48m:54s, ends in 54h:48m:54s│🔵 NWS: High Surf Advisory — starts in 3h:48m:54s, ends in 48h:48m:54s│🌊 NWS: Flood Watch — starts in 6h:48m:54s, ends in 36h:48m:54s│⛈️ SPC: 15% sev

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:34343' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:34343' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:34343' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:34343' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:34343' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:34343' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-ol-top.png](pensacola-fl-phone-ol-top.png)
![pensacola-fl-phone-ol-card.png](pensacola-fl-phone-ol-card.png)

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":4,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":6.476,"dir":130,"gustKmh":6.476,"src":"KAJR","distMi":7.959496767899916,"at":1797959537055,"lat":34.607286,"lon":-83.506403},"wind":[6.476,130],"cur":{"t":13.8,"feels":13.800000000000002,"rh":39,"p":1021.4,"cloud":0,"gust":6.476,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":57.139116666666666,"modelFields":[],"at":1797959537055}},"hero":"Clear | Measured · KAJR · 8 mi · 57 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 12:00 · model run time not provided","stormCount":2,"version":"StormTracker v8.36"}`
- seconds to data: 26
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- log: [Outlooks] SPC d2 Marginal {"torn":{"pct":0,"sig":false},"wind":{"pct":5,"sig":false},"hail":{"pct":0,"sig":false}} · WPC d2 Slight · HWO none
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":4,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":6.476,"dir":130,"gustKmh":6.476,"src":"KAJR","distMi":7.959496767899916,"at":1797959537055,"lat":34.607286,"lon":-83.506403},"wind":[6.476,130],"cur":{"t":13.8,"feels":13.800000000000002,"rh":39,"p":1021.4,"cloud":0,"gust":6.476,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":57.139116666666666,"modelFields":[],"at":1797959537055}},"hero":"Clear | Measured · KAJR · 8 mi · 57 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 12:00 · model run time not provided","stormCount":2,"version":"StormTracker v8.36"}
- log: [OLprobe] card ["⚠️ OFFICIAL OUTLOOKS ⛈️ Severe storms: 5% chance within 25 mi · Marginal, 1 of 5 💨 Wind 5% · 🧊 Hail 0% · 🌪️ Tornado 0% Tomorrow 6:00 AM – Thursday 6:00 AM · isolated severe storms possible NOAA Storm Prediction Center · 
- log: [OLprobe] ticker 🌊 NWS: Flood Watch — starts in 12h:47m:27s, ends in 48h:47m:27s│⛈️ SPC: 5% severe-storm chance Tomorrow (Marginal)│🌊 WPC: 15%+ flash-flood chance Tomorrow 6:00 AM – Thursday 6:00 AM (Slight)

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:34343' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:34343' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:34343' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:34343' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:34343' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:34343' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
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
![6725-highway-17-clarkesville-ga-30523-phone-ol-top.png](6725-highway-17-clarkesville-ga-30523-phone-ol-top.png)
![6725-highway-17-clarkesville-ga-30523-phone-ol-card.png](6725-highway-17-clarkesville-ga-30523-phone-ol-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51119191742 · ref claude/storm-tracker-lightning-api-ogdk1k @ d101b2483fddae645777bd2164a9dd08f33a7f2f
