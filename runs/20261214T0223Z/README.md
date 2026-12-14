# StormTracker play-test

- target: **branch** (http://127.0.0.1:33509/StormTracker/)
- started: 2026-12-14T02:21:50.312Z
- note: v8.01 check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.a05fb5`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":31585,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":22.218,"dir":85,"gustKmh":38.892,"src":"KPNS","distMi":4.308727498134383,"at":1797214925933,"lat":30.421309,"lon":-87.2169149},"wind":[22.218,85],"cur":{"t":17.6,"feels":17.6,"rh":90,"p":1010.9,"cloud":100,"gust":38.892,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":42.095483333333334,"modelFields":[],"at":1797214925933}},"hero":"Overcast | Measured · KPNS · 4 mi · 42 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 21:00 · model run time not provided","stormCount":10158,"version":"StormTracker v8.01"}`
- seconds to data: 17
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- log: [LineMotion] stationary line(s): 84 mi 260°, 28 mi long
- log: [LineMotion] frames: 57°/23mph median of 6 x 20-min pairs (59°/27, 68°/26, 62°/24, 52°/22, 55°/22, 49°/20)
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":31585,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":22.218,"dir":85,"gustKmh":38.892,"src":"KPNS","distMi":4.308727498134383,"at":1797214925933,"lat":30.421309,"lon":-87.2169149},"wind":[22.218,85],"cur":{"t":17.6,"feels":17.6,"rh":90,"p":1010.9,"cloud":100,"gust":38.892,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":42.095483333333334,"modelFields":[],"at":1797214925933}},"hero":"Overcast | Measured · KPNS · 4 mi · 42 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 21:00 · model run time not provided","stormCount":10158,"version":"StormTracker v8.01"}
- scan dump a: 31585 pts
- sonar card text saved (4217 chars)

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:33509' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:33509' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:33509' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:33509' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:33509' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:33509' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (11)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)

## London, UK · phone

- state: `{"lat":51.5074456,"lon":-0.1277653,"scanRadius":200,"rawScanPts":1077,"maxDbz":35,"radarSource":"rainviewer","wxSource":"AWC·EGLC","sfcObs":{"kmh":14.816,"dir":240,"gustKmh":14.816,"src":"EGLC","distMi":7.862254508283611,"at":1797214963020,"lat":51.5074456,"lon":-0.1277653},"wind":[14.816,240],"cur":{"t":9,"feels":6.718665604333529,"rh":76,"p":1021,"cloud":44,"gust":14.816,"obs":{"src":"EGLC","distMi":7.862254508283611,"ageMin":32.57966666666667,"modelFields":[],"at":1797214963020}},"hero":"Partly Cloudy | Measured · EGLC · 13 km · 33 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 21:00 · model run time not provided","stormCount":245,"version":"StormTracker v8.01"}`
- seconds to data: 25
- tapped suggestion: Greater London England, United Kingdom
- radar scan finished
- log: [LineMotion] frames: too little rain to measure (25/4 bins)
- log: [LineMotion] frames: too little rain to measure (29/11 bins)
- log: [LineMotion] frames: too little rain to measure (8/29 bins)
- log: [LineMotion] frames: too little rain to measure (9/22 bins)
- log: [LineMotion] frames: too little rain to measure (21/8 bins)
- log: [LineMotion] frames: 126°/22mph median of 6 x 20-min pairs (94°/22, 104°/10, 133°/21, 125°/20, 131°/26, 138°/30)
- startup screen gone
- state {"lat":51.5074456,"lon":-0.1277653,"scanRadius":200,"rawScanPts":1077,"maxDbz":35,"radarSource":"rainviewer","wxSource":"AWC·EGLC","sfcObs":{"kmh":14.816,"dir":240,"gustKmh":14.816,"src":"EGLC","distMi":7.862254508283611,"at":1797214963020,"lat":51.5074456,"lon":-0.1277653},"wind":[14.816,240],"cur":{"t":9,"feels":6.718665604333529,"rh":76,"p":1021,"cloud":44,"gust":14.816,"obs":{"src":"EGLC","distMi":7.862254508283611,"ageMin":32.57966666666667,"modelFields":[],"at":1797214963020}},"hero":"Partly Cloudy | Measured · EGLC · 13 km · 33 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 21:00 · model run time not provided","stormCount":245,"version":"StormTracker v8.01"}
- scan dump a: 1077 pts
- sonar card text saved (3608 chars)

**Console errors (6)**
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:33509' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:33509' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:33509' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (5)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![london-uk-phone-00-landing.png](london-uk-phone-00-landing.png)
![london-uk-phone-01-suggestions.png](london-uk-phone-01-suggestions.png)
![london-uk-phone-10-weather.png](london-uk-phone-10-weather.png)
![london-uk-phone-20-sonar-200mi.png](london-uk-phone-20-sonar-200mi.png)
![london-uk-phone-21-sonar-card.png](london-uk-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49197864979 · ref claude/storm-tracker-lightning-api-ogdk1k @ fdcf7cc0a039bc5e02709cd65362fd677a2affab
