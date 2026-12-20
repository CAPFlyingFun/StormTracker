# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-20T22:00:00.800Z
- note: line motion bins survey

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.d4f92f`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":527,"maxDbz":35,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":5.58,"dir":35,"gustKmh":5.58,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797804024310,"lat":30.4056538,"lon":-87.2327284},"wind":[5.58,35],"cur":{"t":12.25,"feels":12.249999999999998,"rh":61,"p":1020.6,"cloud":100,"gust":5.58,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":64.39968333333333,"modelFields":[],"at":1797804024310}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 64 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 17:00 · model run time not provided","stormCount":296,"version":"StormTracker v8.31"}`
- seconds to data: 23
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":527,"maxDbz":35,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":5.58,"dir":35,"gustKmh":5.58,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797804024310,"lat":30.4056538,"lon":-87.2327284},"wind":[5.58,35],"cur":{"t":12.25,"feels":12.249999999999998,"rh":61,"p":1020.6,"cloud":100,"gust":5.58,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":64.39968333333333,"modelFields":[],"at":1797804024310}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 64 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 17:00 · model run time not provided","stormCount":296,"version":"StormTracker v8.31"}
- scan dump a: 527 pts
- log: [Bins] PNS RESULT 185°/28 agree= NEXRAD mosaic cores ≥30 dBZ | pairs  | tooLittle 10/54 14/112 0/10 17/14 | [LineMotion] frames (NEXRAD mosaic): 185°/28mph median of 2 x 20-min pairs (185°/48, 185°/7)
- log: [Bins] LODGE RESULT none | pairs  | tooLittle  | 
- log: [Bins] SEA RESULT none | pairs  | tooLittle  | 
- log: [Bins] PDX RESULT none | pairs  | tooLittle  | 
- log: [Bins] SFO RESULT none | pairs  | tooLittle  | 
- log: [Bins] CHI RESULT none | pairs  | tooLittle  | 
- log: [Bins] BOS RESULT none | pairs  | tooLittle  | 
- log: [Bins] MIA RESULT none | pairs  | tooLittle  | 
- log: [Bins] DFW RESULT none | pairs  | tooLittle  | 
- log: [Bins] DEN RESULT none | pairs  | tooLittle  | 
- log: [Bins] MSP RESULT none | pairs  | tooLittle  | 
- log: [Bins] ATL RESULT none | pairs  | tooLittle  | 
- log: [Bins] NYC RESULT none | pairs  | tooLittle  | 
- log: [Bins] DTW RESULT none | pairs  | tooLittle  | 
- sonar card text saved (3319 chars)

**Console errors (15)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 503 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (14)**
- `503 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.weather.gov/products/15aa59dc-1e5c-4fa5-a13a-927ba37abd22`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-bins.png](222-w-main-st-pensacola-fl-phone-bins.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50681901610 · ref claude/storm-tracker-lightning-api-ogdk1k @ 1d1d542eb581920b2cf16e5f6151128bcacfd2fb
