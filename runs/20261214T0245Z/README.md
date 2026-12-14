# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-14T02:44:17.110Z
- note: v8.01 check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.2fcfc6`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":33265,"maxDbz":60,"radarSource":"nexrad","wxSource":"AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":22.224,"dir":90,"gustKmh":38.892,"src":"KPNS","distMi":4.305943732505094,"at":1797216277389,"lat":30.421309,"lon":-87.2169149},"wind":[22.224,90],"cur":{"t":17.2,"feels":17.199999999999996,"rh":93,"p":1010.9,"cloud":100,"gust":38.892,"obs":{"src":"KPNS","distMi":4.305943732505094,"ageMin":51.51801666666667,"modelFields":[],"at":1797216277389}},"hero":"Light–moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 52 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 21:00 · model run time not provided","stormCount":10699,"version":"StormTracker v8.00"}`
- seconds to data: 23
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- log: [LineMotion] frames: 63°/27mph median of 6 x 20-min pairs (65°/27, 62°/28, 59°/27, 68°/26, 62°/24, 52°/22)
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":33265,"maxDbz":60,"radarSource":"nexrad","wxSource":"AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":22.224,"dir":90,"gustKmh":38.892,"src":"KPNS","distMi":4.305943732505094,"at":1797216277389,"lat":30.421309,"lon":-87.2169149},"wind":[22.224,90],"cur":{"t":17.2,"feels":17.199999999999996,"rh":93,"p":1010.9,"cloud":100,"gust":38.892,"obs":{"src":"KPNS","distMi":4.305943732505094,"ageMin":51.51801666666667,"modelFields":[],"at":1797216277389}},"hero":"Light–moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 52 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 21:00 · model run time not provided","stormCount":10699,"version":"StormTracker v8.00"}
- scan dump a: 33265 pts
- sonar card text saved (3666 chars)

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (8)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49200413841 · ref claude/storm-tracker-lightning-api-ogdk1k @ fdcf7cc0a039bc5e02709cd65362fd677a2affab
