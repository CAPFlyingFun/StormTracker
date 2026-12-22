# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-22T17:48:56.831Z
- note: overhead rain check

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":11169,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟡 6 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":20.364,"dir":90,"gustKmh":33.336,"src":"KPNS","distMi":4.308727498134383,"at":1797961751017,"lat":30.421309,"lon":-87.2169149},"wind":[20.364,90],"cur":{"t":16.05,"feels":16.049999999999997,"rh":93,"p":1014,"cloud":100,"gust":33.336,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":19.183583333333335,"modelFields":[],"at":1797961751017}},"hero":"Heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 19 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 12:00 · model run time not provided","stormCount":2112,"version":"StormTracker v8.35"}`
- seconds to data: 16
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":11169,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"🟡 6 inbound","inboundMax":42,"directMax":42,"sfcObs":{"kmh":20.364,"dir":90,"gustKmh":33.336,"src":"KPNS","distMi":4.308727498134383,"at":1797961751017,"lat":30.421309,"lon":-87.2169149},"wind":[20.364,90],"cur":{"t":16.05,"feels":16.049999999999997,"rh":93,"p":1014,"cloud":100,"gust":33.336,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":19.183583333333335,"modelFields":[],"at":1797961751017}},"hero":"Heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 19 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 12:00 · model run time not provided","stormCount":2112,"version":"StormTracker v8.35"}
- scan dump a: 11169 pts
- log: [OHprobe] lat=30.421 lon=-87.217 dbzAt={"maxDbz":42,"source":"overhead"} inZone=[{"min":40,"color":"#FCE300","label":"Heavy rain","cls":"heavy","opacity":0.4,"maxDbz":42,"source":"overhead"}] floor=25 src=nexrad cov={"lat":30.421309,"lon":-
- log: [OHprobe] dbzAtLocation src: function dbzAtLocation(lat,lon){ const pts=S._rawScanPts; if(!pts||!pts.length||lat==null||lon==null)return null; // Measure the TRUE distance from this spot to each echo's own lat/lng. We do // NOT trust p.dist
- sonar card text saved (4045 chars)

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

**Failed requests (9)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-oh.png](pensacola-fl-phone-oh.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51127578467 · ref claude/storm-tracker-lightning-api-ogdk1k @ 201a3e8f8642d053aaccb623d375ec62f100b517
