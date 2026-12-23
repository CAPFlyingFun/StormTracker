# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T13:32:19.155Z
- note: radar archive depth

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":23343,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟡 3 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":4.626,"dir":320,"gustKmh":4.626,"src":"KPNS","distMi":4.308727498134383,"at":1798032755261,"lat":30.421309,"lon":-87.2169149},"wind":[4.626,320],"cur":{"t":20,"feels":20,"rh":96,"p":1005.2,"cloud":100,"gust":4.626,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":32.587633333333336,"modelFields":[],"at":1798032755262}},"hero":"Overcast | Measured · KPNS · 4 mi · 33 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 08:00 · model run time not provided","stormCount":8611,"version":"StormTracker v8.40"}`
- seconds to data: 23
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":23343,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟡 3 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":4.626,"dir":320,"gustKmh":4.626,"src":"KPNS","distMi":4.308727498134383,"at":1798032755261,"lat":30.421309,"lon":-87.2169149},"wind":[4.626,320],"cur":{"t":20,"feels":20,"rh":96,"p":1005.2,"cloud":100,"gust":4.626,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":32.587633333333336,"modelFields":[],"at":1798032755262}},"hero":"Overcast | Measured · KPNS · 4 mi · 33 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 08:00 · model run time not provided","stormCount":8611,"version":"StormTracker v8.40"}
- log: [HIST] 1d 2026-12-22 scans=288 | 06Z z4 200 8400B px2862 243ms ; 06Z z6 200 6184B px2190 232ms ; 18Z z4 200 4198B px1370 214ms ; 18Z z6 200 14765B px7470 215ms
- log: [HIST] 7d 2026-12-16 scans=288 | 06Z z4 200 21779B px10401 408ms ; 06Z z6 200 11675B px5199 389ms ; 18Z z4 200 3824B px1117 218ms ; 18Z z6 200 334B px0 220ms
- log: [HIST] 30d 2026-11-23 scans=288 | 06Z z4 200 7951B px3435 410ms ; 06Z z6 200 776B px99 386ms ; 18Z z4 200 2399B px545 402ms ; 18Z z6 200 3502B px1454 360ms
- log: [HIST] 60d 2026-10-24 scans=288 | 06Z z4 200 5466B px1833 411ms ; 06Z z6 200 801B px98 425ms ; 18Z z4 200 1854B px370 512ms ; 18Z z6 200 410B px10 491ms
- log: [HIST] 90d 2026-09-24 scans=288 | 06Z z4 200 9212B px3587 549ms ; 06Z z6 200 9898B px5342 495ms ; 18Z z4 200 5147B px1734 503ms ; 18Z z6 200 777B px95 500ms
- log: [HIST] 365d 2025-12-23 scans=288 | 06Z z4 200 9896B px4524 2405ms ; 06Z z6 200 862B px115 397ms ; 18Z z4 200 3375B px1141 470ms ; 18Z z6 200 334B px0 405ms
- log: [HIST] done

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-hist.png](pensacola-fl-phone-hist.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51344631705 · ref claude/storm-tracker-lightning-api-ogdk1k @ c26b94696190092bd7c2aa52b1e4702440d2b10d
