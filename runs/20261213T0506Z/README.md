# StormTracker play-test

- target: **branch** (http://127.0.0.1:35275/StormTracker/)
- started: 2026-12-13T05:06:12.861Z
- note: v7.97 fronts with temperature check

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":52662,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":16.676000000000002,"dir":85,"gustKmh":16.676000000000002,"src":"KPNS","distMi":4.308727498134383,"at":1797138381237,"lat":30.421309,"lon":-87.2169149},"wind":[16.676000000000002,85],"cur":{"t":12.65,"feels":12.650000000000002,"rh":90,"p":1021.8,"cloud":100,"gust":16.676000000000002,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":46.35328333333333,"modelFields":[],"at":1797138381237}},"hero":"Heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 46 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":9935,"version":"StormTracker v7.97"}`
- seconds to data: 20
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":52662,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":16.676000000000002,"dir":85,"gustKmh":16.676000000000002,"src":"KPNS","distMi":4.308727498134383,"at":1797138381237,"lat":30.421309,"lon":-87.2169149},"wind":[16.676000000000002,85],"cur":{"t":12.65,"feels":12.650000000000002,"rh":90,"p":1021.8,"cloud":100,"gust":16.676000000000002,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":46.35328333333333,"modelFields":[],"at":1797138381237}},"hero":"Heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 46 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":9935,"version":"StormTracker v7.97"}
- meteogram dumped: 84 h
- sonar card text saved (4204 chars)

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:35275' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:35275' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:35275' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:35275' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:35275' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:35275' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49069905188 · ref claude/storm-tracker-lightning-api-ogdk1k @ 1493139b111b49393480f354b75c0d42d65cf675
