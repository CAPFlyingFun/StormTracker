# StormTracker play-test

- target: **branch** (http://127.0.0.1:43753/StormTracker/)
- started: 2026-12-20T17:54:45.229Z
- note: v8.30 check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.0a146b`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":4,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":13.862,"dir":65,"gustKmh":13.862,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797789302237,"lat":30.4056538,"lon":-87.2327284},"wind":[13.862,65],"cur":{"t":11.399999999999999,"feels":11.399999999999999,"rh":53,"p":1023.65,"cloud":0,"gust":13.862,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":62.036833333333334,"modelFields":[],"at":1797789302237}},"hero":"Clear | Measured · KNPA+KPNS · 6 mi · 62 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 12:00 · model run time not provided","stormCount":2,"version":"StormTracker v8.30"}`
- seconds to data: 17
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames (NEXRAD mosaic): 84°/44mph median of 6 x 20-min pairs (81°/37, 82°/42, 85°/55, 86°/54, 83°/38, 85°/46)
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":4,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":13.862,"dir":65,"gustKmh":13.862,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797789302237,"lat":30.4056538,"lon":-87.2327284},"wind":[13.862,65],"cur":{"t":11.399999999999999,"feels":11.399999999999999,"rh":53,"p":1023.65,"cloud":0,"gust":13.862,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":62.036833333333334,"modelFields":[],"at":1797789302237}},"hero":"Clear | Measured · KNPA+KPNS · 6 mi · 62 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 12:00 · model run time not provided","stormCount":2,"version":"StormTracker v8.30"}
- scan dump a: 4 pts
- sonar card text saved (3300 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","obs":true,"sfc":"KNPA+KPNS"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:43753' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:43753' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:43753' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:43753' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:43753' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:43753' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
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
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)
![222-w-main-st-pensacola-fl-phone-10-storms.png](222-w-main-st-pensacola-fl-phone-10-storms.png)

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":3,"maxDbz":30,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.264,"dir":214.99999999999997,"gustKmh":9.264,"src":"KAJR","distMi":7.959496767899916,"at":1797789329610,"lat":34.607286,"lon":-83.506403},"wind":[9.264,214.99999999999997],"cur":{"t":9.95,"feels":8.715123772452671,"rh":34,"p":1020.1,"cloud":0,"gust":9.264,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":40.48721666666667,"modelFields":[],"at":1797789329610}},"hero":"Clear | Measured · KAJR · 8 mi · 40 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 12:00 · model run time not provided","stormCount":1,"version":"StormTracker v8.30"}`
- seconds to data: 18
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- startup screen gone
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (1/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames (NEXRAD mosaic): pairs disagree on direction (agreement 0.21: 15°/1, 282°/5, 210°/1, 37°/0, 96°/5), not measured
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":3,"maxDbz":30,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.264,"dir":214.99999999999997,"gustKmh":9.264,"src":"KAJR","distMi":7.959496767899916,"at":1797789329610,"lat":34.607286,"lon":-83.506403},"wind":[9.264,214.99999999999997],"cur":{"t":9.95,"feels":8.715123772452671,"rh":34,"p":1020.1,"cloud":0,"gust":9.264,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":40.48721666666667,"modelFields":[],"at":1797789329610}},"hero":"Clear | Measured · KAJR · 8 mi · 40 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 12:00 · model run time not provided","stormCount":1,"version":"StormTracker v8.30"}
- scan dump a: 3 pts
- sonar card text saved (2992 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":0,"directN":0,"directMax":null,"windows":""}

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:43753' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:43753' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:43753' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:43753' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:43753' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:43753' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (8)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50659567568 · ref claude/storm-tracker-lightning-api-ogdk1k @ bf879f208d48df4159dce2dfced3820290a3f5d2
