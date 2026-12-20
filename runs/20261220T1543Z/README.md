# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-20T15:42:18.815Z
- note: frame diag

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.7d40d7`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":2,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":11.136,"dir":60,"gustKmh":11.136,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797781354603,"lat":30.4056538,"lon":-87.2327284},"wind":[11.136,60],"cur":{"t":7.25,"feels":5.147481706772344,"rh":73,"p":1023.25,"cloud":0,"gust":11.136,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":49.5767,"modelFields":[],"at":1797781354604}},"hero":"Clear | Measured · KNPA+KPNS · 6 mi · 50 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 10:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.27"}`
- seconds to data: 18
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":2,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":11.136,"dir":60,"gustKmh":11.136,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797781354603,"lat":30.4056538,"lon":-87.2327284},"wind":[11.136,60],"cur":{"t":7.25,"feels":5.147481706772344,"rh":73,"p":1023.25,"cloud":0,"gust":11.136,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":49.5767,"modelFields":[],"at":1797781354604}},"hero":"Clear | Measured · KNPA+KPNS · 6 mi · 50 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 10:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.27"}
- scan dump a: 2 pts
- log: [FrameDiag3] host ? frames 13 paths /v2/radar/f660825ea86e /v2/radar/6e5db9b84a90 /v2/radar/c0f5b63a3281
- log: [FrameDiag3] 13:40 HTTP200 1691B 256x256 opaque=1096 hist={"5":614,"10":482}
- log: [FrameDiag3] 13:50 HTTP200 6390B 256x256 opaque=5149 hist={"5":1107,"10":2493,"15":536,"20":208,"25":448,"30":137,"35":220}
- log: [FrameDiag3] 14:00 HTTP200 2225B 256x256 opaque=1973 hist={"5":814,"10":1159}
- log: [FrameDiag3] 14:10 HTTP200 2633B 256x256 opaque=2334 hist={"5":828,"10":1506}
- log: [FrameDiag3] 14:20 HTTP200 2557B 256x256 opaque=2400 hist={"5":878,"10":1522}
- log: [FrameDiag3] 14:30 HTTP200 2326B 256x256 opaque=1944 hist={"5":601,"10":1343}
- log: [FrameDiag3] 14:40 HTTP200 1981B 256x256 opaque=1936 hist={"5":530,"10":1406}
- log: [FrameDiag3] 14:50 HTTP200 2804B 256x256 opaque=2874 hist={"5":1078,"10":1796}
- log: [FrameDiag3] alt /256/6/16/26/2/1_1.png HTTP200 1154B opaque=391
- log: [FrameDiag3] alt /256/7/32/52/4/1_1.png HTTP200 1691B opaque=1096
- log: [FrameDiag3] alt /512/7/32/52/2/1_1.png HTTP200 5986B opaque=5075
- sonar card text saved (3222 chars)

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-diag3.png](222-w-main-st-pensacola-fl-phone-diag3.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50644147525 · ref claude/storm-tracker-lightning-api-ogdk1k @ 7520cbbae335722b43e9a6c025e6a3a72f1596aa
