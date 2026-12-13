# StormTracker play-test

- target: **branch** (http://127.0.0.1:43839/StormTracker/)
- started: 2026-12-13T05:19:01.904Z
- note: compare with NWS SMW 0503Z MOT 306DEG 29KT near Grand Isle

## Grand Isle, LA · phone

- state: `{"lat":29.2366172,"lon":-89.9872942,"scanRadius":80,"rawScanPts":9246,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGAO+AWC·KGAO [GFS+HRRR]","sfcObs":{"kmh":38.99,"dir":105,"gustKmh":57.412000000000006,"src":"KGAO","distMi":21.881155595773002,"at":1797139156709,"lat":29.2366172,"lon":-89.9872942},"wind":[38.99,105],"cur":{"t":18,"feels":18.000000000000004,"rh":100,"p":1013.6,"cloud":75,"gust":57.412000000000006,"obs":{"src":"KGAO","distMi":21.881155595773002,"ageMin":44.27846666666667,"modelFields":[],"at":1797139156709}},"hero":"Light–moderate rainLIVE RADAR | Measured · KGAO · 22 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":3440,"version":"StormTracker v7.97"}`
- seconds to data: 17
- tapped suggestion: Grand Isle Jefferson Parish, Louisiana
- radar scan finished
- startup screen gone
- state {"lat":29.2366172,"lon":-89.9872942,"scanRadius":80,"rawScanPts":9246,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGAO+AWC·KGAO [GFS+HRRR]","sfcObs":{"kmh":38.99,"dir":105,"gustKmh":57.412000000000006,"src":"KGAO","distMi":21.881155595773002,"at":1797139156709,"lat":29.2366172,"lon":-89.9872942},"wind":[38.99,105],"cur":{"t":18,"feels":18.000000000000004,"rh":100,"p":1013.6,"cloud":75,"gust":57.412000000000006,"obs":{"src":"KGAO","distMi":21.881155595773002,"ageMin":44.27846666666667,"modelFields":[],"at":1797139156709}},"hero":"Light–moderate rainLIVE RADAR | Measured · KGAO · 22 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":3440,"version":"StormTracker v7.97"}
- scan dump a: 9246 pts
- sonar card text saved (2921 chars)

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:43839' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:43839' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:43839' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:43839' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:43839' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:43839' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (11)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![grand-isle-la-phone-00-landing.png](grand-isle-la-phone-00-landing.png)
![grand-isle-la-phone-01-suggestions.png](grand-isle-la-phone-01-suggestions.png)
![grand-isle-la-phone-10-weather.png](grand-isle-la-phone-10-weather.png)
![grand-isle-la-phone-20-sonar-80mi.png](grand-isle-la-phone-20-sonar-80mi.png)
![grand-isle-la-phone-21-sonar-card.png](grand-isle-la-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49070978951 · ref claude/storm-tracker-lightning-api-ogdk1k @ aad3072ada2da024ac1a7c43f463227eab15d0dd
