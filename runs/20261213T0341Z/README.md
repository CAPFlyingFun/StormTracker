# StormTracker play-test

- target: **branch** (http://127.0.0.1:43983/StormTracker/)
- started: 2026-12-13T03:39:39.637Z
- note: v7.96 live current conditions

## API checks

- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`
- **200** `https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=KPNS,EGLC,FAHS,FAKN&format=json&hours=2`
  → `[{"icaoId":"EGLC","receiptTime":"2026-12-13T03:25:12.302Z","obsTime":1797132000,"reportTime":"2026-12-13T03:20:00.000Z","temp":11,"dewp":9,"wdir":280,"wspd":8,"visib":"6+","altim":1014,"qcField":2,"metarType":"METAR","rawOb":"METAR EGLC 130320Z AUTO 28008KT 250V320 9999 BKN016 BKN023 11/09 Q1014","l`

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":45576,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":12.044,"dir":40,"gustKmh":12.044,"src":"KPNS","distMi":4.308727498134383,"at":1797133196938,"lat":30.421309,"lon":-87.2169149},"wind":[12.044,40],"cur":{"t":12.9,"feels":12.899999999999999,"rh":83,"p":1022.1,"cloud":100,"gust":12.044,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":46.94895,"modelFields":[],"at":1797133196938}},"hero":"Light–moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 47 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-12 22:00 · model run time not provided","stormCount":8020,"version":"StormTracker v7.96"}`
- seconds to data: 19
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":45576,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":12.044,"dir":40,"gustKmh":12.044,"src":"KPNS","distMi":4.308727498134383,"at":1797133196938,"lat":30.421309,"lon":-87.2169149},"wind":[12.044,40],"cur":{"t":12.9,"feels":12.899999999999999,"rh":83,"p":1022.1,"cloud":100,"gust":12.044,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":46.94895,"modelFields":[],"at":1797133196938}},"hero":"Light–moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 47 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-12 22:00 · model run time not provided","stormCount":8020,"version":"StormTracker v7.96"}
- sonar card text saved (3613 chars)

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)

## London, UK · phone

- state: `{"lat":51.5074456,"lon":-0.1277653,"scanRadius":200,"rawScanPts":11224,"maxDbz":52,"radarSource":"rainviewer","wxSource":"AWC·EGLC","sfcObs":{"kmh":14.816,"dir":280,"gustKmh":14.816,"src":"EGLC","distMi":7.862254508283611,"at":1797133224908,"lat":51.5074456,"lon":-0.1277653},"wind":[14.816,280],"cur":{"t":11,"feels":10.999999999999998,"rh":87,"p":1014,"cloud":50,"gust":14.816,"obs":{"src":"EGLC","distMi":7.862254508283611,"ageMin":20.415116666666666,"modelFields":[],"at":1797133224908}},"hero":"Partly Cloudy | Measured · EGLC · 13 km · 20 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-12 22:00 · model run time not provided","stormCount":3297,"version":"StormTracker v7.96"}`
- seconds to data: 15
- tapped suggestion: Greater London England, United Kingdom
- radar scan finished
- startup screen gone
- state {"lat":51.5074456,"lon":-0.1277653,"scanRadius":200,"rawScanPts":11224,"maxDbz":52,"radarSource":"rainviewer","wxSource":"AWC·EGLC","sfcObs":{"kmh":14.816,"dir":280,"gustKmh":14.816,"src":"EGLC","distMi":7.862254508283611,"at":1797133224908,"lat":51.5074456,"lon":-0.1277653},"wind":[14.816,280],"cur":{"t":11,"feels":10.999999999999998,"rh":87,"p":1014,"cloud":50,"gust":14.816,"obs":{"src":"EGLC","distMi":7.862254508283611,"ageMin":20.415116666666666,"modelFields":[],"at":1797133224908}},"hero":"Partly Cloudy | Measured · EGLC · 13 km · 20 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-12 22:00 · model run time not provided","stormCount":3297,"version":"StormTracker v7.96"}
- sonar card text saved (3273 chars)

**Console errors (6)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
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

## Kruger National Park · phone

- state: `{"lat":-23.9357763,"lon":31.5083741,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"rainviewer","wxSource":"Open-Meteo","sfcObs":null,"wind":[7.3,123],"cur":{"t":22,"feels":22.9,"rh":68,"p":1009.1,"cloud":11,"gust":13,"obs":null},"hero":"Mostly Clear | Model estimate · Open-Meteo · no station within 48 km | Open-Meteo · downloaded under 1m · valid from 2026-12-12 22:00 · model run time not provided","stormCount":0,"version":"StormTracker v7.96"}`
- seconds to data: 15
- tapped suggestion: Kruger National Park Limpopo, 1350
- radar scan finished
- startup screen gone
- state {"lat":-23.9357763,"lon":31.5083741,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"rainviewer","wxSource":"Open-Meteo","sfcObs":null,"wind":[7.3,123],"cur":{"t":22,"feels":22.9,"rh":68,"p":1009.1,"cloud":11,"gust":13,"obs":null},"hero":"Mostly Clear | Model estimate · Open-Meteo · no station within 48 km | Open-Meteo · downloaded under 1m · valid from 2026-12-12 22:00 · model run time not provided","stormCount":0,"version":"StormTracker v7.96"}
- sonar card text saved (2634 chars)

**Console errors (8)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'http://127.0.0.1:43983' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (4)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![kruger-national-park-phone-00-landing.png](kruger-national-park-phone-00-landing.png)
![kruger-national-park-phone-01-suggestions.png](kruger-national-park-phone-01-suggestions.png)
![kruger-national-park-phone-10-weather.png](kruger-national-park-phone-10-weather.png)
![kruger-national-park-phone-20-sonar-200mi.png](kruger-national-park-phone-20-sonar-200mi.png)
![kruger-national-park-phone-21-sonar-card.png](kruger-national-park-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49062616278 · ref claude/storm-tracker-lightning-api-ogdk1k @ 2cfa78af51e19091c31b4ff0915e206db4836b79
