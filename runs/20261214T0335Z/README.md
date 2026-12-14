# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-14T03:34:20.074Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.550d51`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":33444,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":42,"sfcObs":{"kmh":12.088000000000001,"dir":70,"gustKmh":12.088000000000001,"src":"KPNS","distMi":4.308727498134383,"at":1797219274932,"lat":30.421309,"lon":-87.2169149},"wind":[12.088000000000001,70],"cur":{"t":18.05,"feels":18.050000000000004,"rh":95,"p":1010.2,"cloud":100,"gust":12.088000000000001,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":24.48518333333333,"modelFields":[],"at":1797219274932}},"hero":"Light–moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 24 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 22:00 · model run time not provided","stormCount":10797,"version":"StormTracker v8.01"}`
- seconds to data: 22
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- log: [LineMotion] frames: 60°/27mph median of 6 x 20-min pairs (55°/37, 55°/26, 62°/28, 58°/26, 58°/20, 65°/27)
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":33444,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":42,"sfcObs":{"kmh":12.088000000000001,"dir":70,"gustKmh":12.088000000000001,"src":"KPNS","distMi":4.308727498134383,"at":1797219274932,"lat":30.421309,"lon":-87.2169149},"wind":[12.088000000000001,70],"cur":{"t":18.05,"feels":18.050000000000004,"rh":95,"p":1010.2,"cloud":100,"gust":12.088000000000001,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":24.48518333333333,"modelFields":[],"at":1797219274932}},"hero":"Light–moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 24 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 22:00 · model run time not provided","stormCount":10797,"version":"StormTracker v8.01"}
- scan dump a: 33444 pts
- sonar card text saved (3645 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- storms tab: {"pill":"🟢 12 inbound","inboundMax":35,"inboundN":12,"directN":104,"directMax":42}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (5)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)
![pensacola-fl-phone-10-storms.png](pensacola-fl-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49206218716 · ref claude/storm-tracker-lightning-api-ogdk1k @ 94c32ddcd8a9e09b33508c25ede363e7d771c988
