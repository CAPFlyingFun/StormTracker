# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-20T15:27:12.665Z
- note: frame diag

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.7d40d7`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":8,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":10.182,"dir":80,"gustKmh":10.182,"src":"KPNS","distMi":5.698362849591524,"at":1797780452959,"lat":30.4056538,"lon":-87.2327284},"wind":[10.182,80],"cur":{"t":6.85,"feels":4.846802137859878,"rh":66,"p":1023.1,"cloud":0,"gust":10.182,"obs":{"src":"KPNS","distMi":5.698362849591524,"ageMin":34.54926666666667,"modelFields":[],"at":1797780452959}},"hero":"Clear | Measured · KPNS · 6 mi · 35 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 10:00 · model run time not provided","stormCount":3,"version":"StormTracker v8.27"}`
- seconds to data: 27
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":8,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":10.182,"dir":80,"gustKmh":10.182,"src":"KPNS","distMi":5.698362849591524,"at":1797780452959,"lat":30.4056538,"lon":-87.2327284},"wind":[10.182,80],"cur":{"t":6.85,"feels":4.846802137859878,"rh":66,"p":1023.1,"cloud":0,"gust":10.182,"obs":{"src":"KPNS","distMi":5.698362849591524,"ageMin":34.54926666666667,"modelFields":[],"at":1797780452959}},"hero":"Clear | Measured · KPNS · 6 mi · 35 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 10:00 · model run time not provided","stormCount":3,"version":"StormTracker v8.27"}
- scan dump a: 8 pts
- log: [FrameDiag2] 13:20 RV 0 || IEM 1324/30 c30.59,-88.84 box 30.22..31.95N -89.96..-87.20E
- log: [FrameDiag2] 13:30 RV 4/0 c30.67,-88.34 box 30.67..30.68N -88.34..-88.33E || IEM 994/36 c30.58,-88.79 box 29.54..31.95N -90.00..-87.20E
- log: [FrameDiag2] 13:40 RV 0 || IEM 1107/23 c30.58,-88.88 box 30.21..31.95N -90.00..-87.20E
- log: [FrameDiag2] 13:50 RV 1013/357 c30.42,-89.19 box 30.12..30.86N -90.00..-87.75E || IEM 1393/169 c30.59,-88.80 box 29.59..31.95N -89.98..-87.20E
- log: [FrameDiag2] 14:00 RV 0 || IEM 572/19 c30.70,-88.68 box 29.62..31.95N -89.98..-87.20E
- log: [FrameDiag2] 14:10 RV 0 || IEM 300/7 c30.65,-88.66 box 29.63..31.95N -89.99..-87.20E
- log: [FrameDiag2] 14:20 RV 0 || IEM 360/9 c30.95,-89.13 box 29.62..31.95N -90.00..-87.20E
- log: [FrameDiag2] 14:30 RV 0 || IEM 97/1 c30.77,-88.49 box 29.67..31.95N -90.00..-87.21E
- log: [FrameDiag2] 14:40 RV 0 || IEM 132/0 c30.84,-88.69 box 30.33..31.93N -89.99..-87.20E
- log: [FrameDiag2] 14:50 RV 0 || IEM 131/0 c30.66,-88.79 box 30.33..31.92N -89.76..-87.24E
- log: [FrameDiag2] 15:00 RV 0 || IEM 3/0 c31.55,-88.64 box 31.26..31.94N -89.34..-87.30E
- log: [FrameDiag2] 15:10 RV 0 || IEM 1/0 c31.37,-89.14 box 31.37..31.37N -89.14..-89.14E
- log: [FrameDiag2] 15:20 RV 0 || IEM 0
- sonar card text saved (3436 chars)

**Console errors (16)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.41,-88.23,31.41,-86.23' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=29.41,-88.23,31.41,-86.23`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.41,-88.23,31.41,-86.23`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-diag2.png](222-w-main-st-pensacola-fl-phone-diag2.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50643772065 · ref claude/storm-tracker-lightning-api-ogdk1k @ dfc45afa34d052658f7f6b219bb1de7dcf8da4a9
