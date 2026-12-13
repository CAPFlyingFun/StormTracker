# StormTracker play-test

- target: **branch** (http://127.0.0.1:33215/StormTracker/)
- started: 2026-12-13T17:58:49.787Z
- note: overnight watch, Pensacola (live site)

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.f96e97`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":59169,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":40.744,"dir":130,"gustKmh":53.708000000000006,"src":"KPNS","distMi":4.305943732505094,"at":1797184753107,"lat":30.421309,"lon":-87.2169149},"wind":[40.744,130],"cur":{"t":17.1,"feels":17.1,"rh":93,"p":1016.7,"cloud":100,"gust":53.708000000000006,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":39.107683333333334,"modelFields":[],"at":1797184753107}},"hero":"Overcast | Measured · KPNS · 4 mi · 39 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 12:00 · model run time not provided","stormCount":10746,"version":"StormTracker v8.00"}`
- seconds to data: 23
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- log: [LineMotion] frames: 37°/16mph median of 6 x 20-min pairs (32°/12, 31°/15, 35°/15, 41°/16, 38°/18, 38°/17)
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":59169,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":40.744,"dir":130,"gustKmh":53.708000000000006,"src":"KPNS","distMi":4.305943732505094,"at":1797184753107,"lat":30.421309,"lon":-87.2169149},"wind":[40.744,130],"cur":{"t":17.1,"feels":17.1,"rh":93,"p":1016.7,"cloud":100,"gust":53.708000000000006,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":39.107683333333334,"modelFields":[],"at":1797184753107}},"hero":"Overcast | Measured · KPNS · 4 mi · 39 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 12:00 · model run time not provided","stormCount":10746,"version":"StormTracker v8.00"}
- scan dump a: 59169 pts
- sonar card text saved (3958 chars)

**Console errors (7)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:33215' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:33215' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:33215' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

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

## London, UK · phone

- state: `{"lat":51.5074456,"lon":-0.1277653,"scanRadius":200,"rawScanPts":1,"maxDbz":25,"radarSource":"rainviewer","wxSource":"AWC·EGLC","sfcObs":{"kmh":14.816,"dir":250,"gustKmh":14.816,"src":"EGLC","distMi":7.862254508283611,"at":1797184783820,"lat":51.5074456,"lon":-0.1277653},"wind":[14.816,250],"cur":{"t":9,"feels":6.718665604333529,"rh":76,"p":1020,"cloud":100,"gust":14.816,"obs":{"src":"EGLC","distMi":7.862254508283611,"ageMin":9.730333333333334,"modelFields":[],"at":1797184783820}},"hero":"Overcast | Measured · EGLC · 13 km · 10 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 12:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.00"}`
- seconds to data: 18
- tapped suggestion: Greater London England, United Kingdom
- radar scan finished
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (2/0 bins)
- log: [LineMotion] frames: too little rain to measure (1/0 bins)
- log: [LineMotion] frames: too little rain to measure (1/2 bins)
- log: [LineMotion] frames: too little rain to measure (1/1 bins)
- log: [LineMotion] frames: too little rain to measure (0/1 bins)
- log: [LineMotion] frames: too little rain to measure (11/3 bins)
- log: [LineMotion] frames: too little rain to measure (11/3 bins)
- log: [LineMotion] frames: too little rain to measure (7/11 bins)
- log: [LineMotion] frames: too little rain to measure (7/11 bins)
- log: [LineMotion] frames: too little rain to measure (6/7 bins)
- log: [LineMotion] frames: too little rain to measure (6/7 bins)
- log: [LineMotion] frames: 0/6 pairs usable
- startup screen gone
- state {"lat":51.5074456,"lon":-0.1277653,"scanRadius":200,"rawScanPts":1,"maxDbz":25,"radarSource":"rainviewer","wxSource":"AWC·EGLC","sfcObs":{"kmh":14.816,"dir":250,"gustKmh":14.816,"src":"EGLC","distMi":7.862254508283611,"at":1797184783820,"lat":51.5074456,"lon":-0.1277653},"wind":[14.816,250],"cur":{"t":9,"feels":6.718665604333529,"rh":76,"p":1020,"cloud":100,"gust":14.816,"obs":{"src":"EGLC","distMi":7.862254508283611,"ageMin":9.730333333333334,"modelFields":[],"at":1797184783820}},"hero":"Overcast | Measured · EGLC · 13 km · 10 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 12:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.00"}
- scan dump a: 1 pts
- sonar card text saved (2822 chars)

**Console errors (8)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:33215' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:33215' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:33215' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'http://127.0.0.1:33215' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (4)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![london-uk-phone-00-landing.png](london-uk-phone-00-landing.png)
![london-uk-phone-01-suggestions.png](london-uk-phone-01-suggestions.png)
![london-uk-phone-10-weather.png](london-uk-phone-10-weather.png)
![london-uk-phone-20-sonar-200mi.png](london-uk-phone-20-sonar-200mi.png)
![london-uk-phone-21-sonar-card.png](london-uk-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49143800422 · ref claude/storm-tracker-lightning-api-ogdk1k @ 5b99b4ac3024fce834158b09e831e6974d26ba8e
