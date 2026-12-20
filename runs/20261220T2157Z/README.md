# StormTracker play-test

- target: **branch** (http://127.0.0.1:34323/StormTracker/)
- started: 2026-12-20T21:51:58.950Z
- note: line motion bins survey v2

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.d4f92f`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":992,"maxDbz":35,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.284,"dir":80,"gustKmh":9.284,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797803540318,"lat":30.4056538,"lon":-87.2327284},"wind":[9.284,80],"cur":{"t":12.5,"feels":12.5,"rh":60,"p":1020.6,"cloud":100,"gust":9.284,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":59.33861666666667,"modelFields":[],"at":1797803540318}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 59 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 16:00 · model run time not provided","stormCount":367,"version":"StormTracker v8.31"}`
- seconds to data: 23
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":992,"maxDbz":35,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.284,"dir":80,"gustKmh":9.284,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797803540318,"lat":30.4056538,"lon":-87.2327284},"wind":[9.284,80],"cur":{"t":12.5,"feels":12.5,"rh":60,"p":1020.6,"cloud":100,"gust":9.284,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":59.33861666666667,"modelFields":[],"at":1797803540318}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 59 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 16:00 · model run time not provided","stormCount":367,"version":"StormTracker v8.31"}
- scan dump a: 992 pts
- log: [Bins2] PNS => none | frames (NEXRAD mosaic): pairs disagree on direction (agreement 0.48: 169°/6@1907b, 137°/5@1975b, 103°/6@1927b, 30°/9@1471b, 4°/12@1338b), not measured | coreTooLittle 19/50 5/57 3/19 15/42 7/24
- log: [Bins2] LODGE => none | frames: 1/6 pairs usable | coreTooLittle 0/0 0/0 0/0 0/0 0/0 0/0 12/17 17/12 18/23 20/17 18/18
- log: [Bins2] SEA => none | frames (NEXRAD mosaic): pairs disagree on direction (agreement 0.3: 105°/7@1447b, 106°/12@1303b, 86°/6@1237b, 266°/14@1152b), not measured | coreTooLittle 
- log: [Bins2] PDX => 98°/10mph | frames (NEXRAD mosaic): 98°/10mph median of 3 x 20-min pairs (100°/8@2155b, 106°/10@2077b, 82°/11@2100b) | coreTooLittle 
- log: [Bins2] SFO => none | frames (NEXRAD mosaic): no clear movement (106°/23@416b, 54°/3@258b, 14°/1@187b, 328°/3@181b, 302°/3@204b), not measured | coreTooLittle 
- log: [Bins2] LAX => none | frames (NEXRAD mosaic): no clear movement (209°/1@23b, 133°/1@27b, 352°/1@44b, 313°/1@55b), not measured | coreTooLittle 
- log: [Bins2] CHI => none | frames (NEXRAD mosaic): no clear movement (328°/0@106b, 44°/1@114b, 162°/1@131b, 108°/1@151b, 337°/0@189b, 74°/0@237b), not measured | coreTooLittle 4/5 4/5 5/4 7/4 5/5 3/7
- log: [Bins2] BOS => none | frames (NEXRAD mosaic): no clear movement (118°/0@291b, 90°/1@380b), not measured | coreTooLittle 3/2 8/4 2/3 2/8 3/2 4/2
- log: [Bins2] MIA => none | frames: 0/6 pairs usable | coreTooLittle 0/0 0/0 0/0 0/0 0/0 0/0 0/0 0/0 0/0 1/0 1/0 0/1
- log: [Bins2] TPA => none | frames: 0/6 pairs usable | coreTooLittle 0/0 0/0 0/0 0/0 0/0 0/0
- log: [Bins2] DFW => none | frames: 0/6 pairs usable | coreTooLittle 0/0 0/0 0/0 0/0 0/0 0/0 4/10 9/7 13/4 10/9 2/13 2/10
- log: [Bins2] HOU => 52°/27mph | frames (NEXRAD mosaic): 52°/27mph median of 5 x 20-min pairs (56°/29@2340b, 49°/28@2246b, 46°/29@2242b, 59°/31@2323b, 56°/25@2394b) | coreTooLittle 
- log: [Bins2] DEN => none | frames (NEXRAD mosaic): no clear movement (148°/2@130b, 273°/6@102b, 44°/1@117b, 182°/1@83b, 117°/0@123b, 45°/1@116b), not measured | coreTooLittle 15/21 11/14 18/15 18/11 15/18 20/18
- log: [Bins2] MSP => none | frames: 0/6 pairs usable | coreTooLittle 0/0 0/0 0/0 0/0 0/0 0/0 4/2 10/11 14/4 11/10 3/14 1/11
- log: [Bins2] ATL => none | frames: 1/6 pairs usable | coreTooLittle 0/0 0/0 0/0 0/0 0/0 0/0 12/19 17/12 19/23 16/17 16/19
- log: [Bins2] NYC => none | frames (NEXRAD mosaic): no clear movement (168°/1@155b, 40°/0@116b, 27°/0@153b, 90°/1@160b, 295°/1@132b, 261°/1@78b), not measured | coreTooLittle 4/3 6/5 5/4 5/6 2/5 4/5
- log: [Bins2] DTW => 100°/30mph | frames (NEXRAD mosaic): 100°/30mph median of 5 x 20-min pairs (102°/35@4312b, 108°/28@4519b, 104°/21@4852b, 99°/30@5033b, 99°/33@5426b) | coreTooLittle 8/20 10/13 18/8 25/10 16/44
- log: [Bins2] STL => none | frames: 0/6 pairs usable | coreTooLittle 4/5 5/5 5/4 7/5 5/5 3/7 18/16 11/16 12/18 16/11 12/12 12/16
- log: [Bins2] BUF => none | frames (NEXRAD mosaic): no clear movement (22°/1@2394b, 342°/1@2471b, 127°/1@2519b, 134°/0@2531b, 285°/1@2482b, 33°/0@2337b), not measured | coreTooLittle 19/21 16/21 19/19 18/16 17/19 14/18
- sonar card text saved (3230 chars)

**Console errors (16)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:34323' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:34323' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:34323' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 503 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:34323' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:34323' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:34323' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.41,-88.23,31.41,-86.23' from origin 'http://127.0.0.1:34323' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (13)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `503 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=29.41,-88.23,31.41,-86.23`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.41,-88.23,31.41,-86.23`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-bins.png](222-w-main-st-pensacola-fl-phone-bins.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50684745674 · ref claude/storm-tracker-lightning-api-ogdk1k @ d7d20ff8f1bdc451f2096e23e88de6a72839c6d2
