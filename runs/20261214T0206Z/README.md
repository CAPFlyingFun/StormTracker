# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-14T02:05:21.685Z
- note: overnight watch, Pensacola (live site)

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.3f3222`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":32009,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":22.218,"dir":85,"gustKmh":38.892,"src":"KPNS","distMi":4.308727498134383,"at":1797213941464,"lat":30.421309,"lon":-87.2169149},"wind":[22.218,85],"cur":{"t":17.6,"feels":17.6,"rh":90,"p":1010.9,"cloud":100,"gust":38.892,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":25.69105,"modelFields":[],"at":1797213941464}},"hero":"Moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 26 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 21:00 · model run time not provided","stormCount":10346,"version":"StormTracker v8.00"}`
- seconds to data: 21
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- log: [LineMotion] frames: 52°/21mph median of 6 x 20-min pairs (62°/24, 52°/22, 55°/22, 49°/20, 49°/18, 42°/19)
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":32009,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":22.218,"dir":85,"gustKmh":38.892,"src":"KPNS","distMi":4.308727498134383,"at":1797213941464,"lat":30.421309,"lon":-87.2169149},"wind":[22.218,85],"cur":{"t":17.6,"feels":17.6,"rh":90,"p":1010.9,"cloud":100,"gust":38.892,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":25.69105,"modelFields":[],"at":1797213941464}},"hero":"Moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 26 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 21:00 · model run time not provided","stormCount":10346,"version":"StormTracker v8.00"}
- scan dump a: 32009 pts
- sonar card text saved (3656 chars)

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (4)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49195981287 · ref claude/storm-tracker-lightning-api-ogdk1k @ 16947905cd86850c7b2d1ab2a4e4f8a0375d3928
