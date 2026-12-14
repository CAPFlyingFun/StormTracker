# StormTracker play-test

- target: **branch** (http://127.0.0.1:41423/StormTracker/)
- started: 2026-12-14T03:20:27.884Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.56202d`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":76699,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"sfcObs":{"kmh":13.886,"dir":70,"gustKmh":13.886,"src":"KPNS","distMi":4.308727498134383,"at":1797218436207,"lat":30.421309,"lon":-87.2169149},"wind":[13.886,70],"cur":{"t":18.15,"feels":18.150000000000002,"rh":93,"p":1010.2,"cloud":100,"gust":13.886,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":20.6022,"modelFields":[],"at":1797218436207}},"hero":"Light–moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 21 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 22:00 · model run time not provided","stormCount":13237,"version":"StormTracker v8.02"}`
- seconds to data: 23
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- log: [LineMotion] frames: 61°/27mph median of 6 x 20-min pairs (62°/28, 58°/26, 58°/20, 65°/27, 62°/28, 59°/27)
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":76699,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"sfcObs":{"kmh":13.886,"dir":70,"gustKmh":13.886,"src":"KPNS","distMi":4.308727498134383,"at":1797218436207,"lat":30.421309,"lon":-87.2169149},"wind":[13.886,70],"cur":{"t":18.15,"feels":18.150000000000002,"rh":93,"p":1010.2,"cloud":100,"gust":13.886,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":20.6022,"modelFields":[],"at":1797218436207}},"hero":"Light–moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 21 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 22:00 · model run time not provided","stormCount":13237,"version":"StormTracker v8.02"}
- scan dump a: 76699 pts
- sonar card text saved (4310 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}

**Console errors (7)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:41423' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:41423' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:41423' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (5)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)
![pensacola-fl-phone-10-storms.png](pensacola-fl-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49204610136 · ref claude/storm-tracker-lightning-api-ogdk1k @ 39cc21301bb6a507f70ecf59148512760c0e6c21
