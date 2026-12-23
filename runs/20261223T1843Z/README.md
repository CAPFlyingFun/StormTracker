# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T18:42:14.928Z
- note: SPC sources

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":19376,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🟢 10 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":26.85,"dir":199.99999999999997,"gustKmh":50.004000000000005,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1798051353095,"lat":30.4056538,"lon":-87.2327284},"wind":[26.85,199.99999999999997],"cur":{"t":23.6,"feels":23.600000000000005,"rh":92,"p":1002.9,"cloud":100,"gust":50.004000000000005,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":49.491216666666666,"modelFields":[],"at":1798051353095}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 49 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":7742,"version":"StormTracker v8.41"}`
- seconds to data: 41
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- log: [SPC] Mesoscale discussions: 3
- log: [SPC] Watch fetch error: HTTP 404
- radar scan finished
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":19376,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🟢 10 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":26.85,"dir":199.99999999999997,"gustKmh":50.004000000000005,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1798051353095,"lat":30.4056538,"lon":-87.2327284},"wind":[26.85,199.99999999999997],"cur":{"t":23.6,"feels":23.600000000000005,"rh":92,"p":1002.9,"cloud":100,"gust":50.004000000000005,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":49.491216666666666,"modelFields":[],"at":1798051353095}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 49 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 13:00 · model run time not provided","stormCount":7742,"version":"StormTracker v8.41"}
- log: [SW] md 200 len 20246 <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <!-- Google tag (gtag.js) --> <script as
- log: [SW] nws 200 len 110997 19 [["KOHX.TO.A.0742.","2026-12-23T20:00:00-06:00"],["KMEG.TO.A.0742.","2026-12-23T20:00:00-06:00"],["KPAH.TO.A.0742.","2026-12-23T20:00:00-06:00"],["KHUN.TO.A.0742.","2026-
- log: [SW] activeww 404 len 13796 <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not
- log: [SW] iem ERR TimeoutError signal timed out
- log: [SW] iem-md ERR TimeoutError signal timed out
- log: [SW] app watches 0 md 3 reports 10

**Console errors (9)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-23T17:17:28Z&end=2026-12-23T18:42:28Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/spcwatch.py`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/spcmcd.py?lat=30.42&lon=-87.21`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-sw.png](222-w-main-st-pensacola-fl-phone-sw.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51409685043 · ref claude/storm-tracker-lightning-api-ogdk1k @ ee75d36e2e6f40e4d98bbb9e9165cf234415bac3
