# StormTracker play-test

- target: **branch** (http://127.0.0.1:36345/StormTracker/)
- started: 2026-12-13T06:09:31.218Z
- note: v7.98 LINE from RainViewer cores

## London, UK · phone

- state: `{"lat":51.5074456,"lon":-0.1277653,"scanRadius":200,"rawScanPts":384,"maxDbz":31,"radarSource":"rainviewer","wxSource":"AWC·EGLC","sfcObs":{"kmh":18.52,"dir":270,"gustKmh":18.52,"src":"EGLC","distMi":7.862254508283611,"at":1797142178698,"lat":51.5074456,"lon":-0.1277653},"wind":[18.52,270],"cur":{"t":9,"feels":6.282435374049658,"rh":76,"p":1015,"cloud":100,"gust":18.52,"obs":{"src":"EGLC","distMi":7.862254508283611,"ageMin":19.64495,"modelFields":[],"at":1797142178698}},"hero":"Overcast | Measured · EGLC · 13 km · 20 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 01:00 · model run time not provided","stormCount":105,"version":"StormTracker v7.98"}`
- seconds to data: 15
- tapped suggestion: Greater London England, United Kingdom
- radar scan finished
- startup screen gone
- state {"lat":51.5074456,"lon":-0.1277653,"scanRadius":200,"rawScanPts":384,"maxDbz":31,"radarSource":"rainviewer","wxSource":"AWC·EGLC","sfcObs":{"kmh":18.52,"dir":270,"gustKmh":18.52,"src":"EGLC","distMi":7.862254508283611,"at":1797142178698,"lat":51.5074456,"lon":-0.1277653},"wind":[18.52,270],"cur":{"t":9,"feels":6.282435374049658,"rh":76,"p":1015,"cloud":100,"gust":18.52,"obs":{"src":"EGLC","distMi":7.862254508283611,"ageMin":19.64495,"modelFields":[],"at":1797142178698}},"hero":"Overcast | Measured · EGLC · 13 km · 20 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 01:00 · model run time not provided","stormCount":105,"version":"StormTracker v7.98"}
- scan dump a: 384 pts
- sonar card text saved (3648 chars)

**Console errors (6)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:36345' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:36345' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:36345' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (4)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![london-uk-phone-00-landing.png](london-uk-phone-00-landing.png)
![london-uk-phone-01-suggestions.png](london-uk-phone-01-suggestions.png)
![london-uk-phone-10-weather.png](london-uk-phone-10-weather.png)
![london-uk-phone-20-sonar-200mi.png](london-uk-phone-20-sonar-200mi.png)
![london-uk-phone-21-sonar-card.png](london-uk-phone-21-sonar-card.png)

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":58869,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":16.668,"dir":90,"gustKmh":16.668,"src":"KPNS","distMi":4.308727498134383,"at":1797142205958,"lat":30.421309,"lon":-87.2169149},"wind":[16.668,90],"cur":{"t":13.95,"feels":13.95,"rh":94,"p":1021.1,"cloud":100,"gust":16.668,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":17.003983333333334,"modelFields":[],"at":1797142205958}},"hero":"Heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 17 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 01:00 · model run time not provided","stormCount":11706,"version":"StormTracker v7.98"}`
- seconds to data: 21
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":58869,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":16.668,"dir":90,"gustKmh":16.668,"src":"KPNS","distMi":4.308727498134383,"at":1797142205958,"lat":30.421309,"lon":-87.2169149},"wind":[16.668,90],"cur":{"t":13.95,"feels":13.95,"rh":94,"p":1021.1,"cloud":100,"gust":16.668,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":17.003983333333334,"modelFields":[],"at":1797142205958}},"hero":"Heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 17 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 01:00 · model run time not provided","stormCount":11706,"version":"StormTracker v7.98"}
- scan dump a: 58869 pts
- sonar card text saved (3683 chars)

**Console errors (16)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:36345' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:36345' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:36345' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:36345' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:36345' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:36345' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'http://127.0.0.1:36345' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (11)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `404 https://www.spc.noaa.gov/climo/reports/261213_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49075195667 · ref claude/storm-tracker-lightning-api-ogdk1k @ c7395746e449f51b24c4c7ec2e3dda9acc546be0
