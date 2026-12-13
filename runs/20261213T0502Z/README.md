# StormTracker play-test

- target: **branch** (http://127.0.0.1:46817/StormTracker/)
- started: 2026-12-13T05:01:34.535Z
- note: v7.96 live current conditions

## API checks

- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`
- **200** `https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=KPNS,EGLC,FAHS,FAKN&format=json&hours=2`
  → `[{"icaoId":"KPNS","receiptTime":"2026-12-13T04:56:52.178Z","obsTime":1797137580,"reportTime":"2026-12-13T05:00:00.000Z","temp":13.3,"dewp":12.2,"wdir":90,"wspd":10,"visib":7,"altim":1021.8,"slp":1021.8,"qcField":6,"wxString":"RA","precip":0.16,"metarType":"METAR","rawOb":"METAR KPNS 130453Z AUTO 090`

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":24060,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS [GFS+HRRR]","sfcObs":{"kmh":14.832,"dir":80,"gustKmh":14.832,"src":"KPNS","distMi":4.308727498134383,"at":1797138113531,"lat":30.421309,"lon":-87.2169149},"wind":[14.832,80],"cur":{"t":12,"feels":12,"rh":94,"p":1020.4,"cloud":100,"gust":14.832,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":41.852916666666665,"modelFields":["presMb"],"at":1797138113531}},"hero":"Light–moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 42 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":8168,"version":"StormTracker v7.97"}`
- seconds to data: 19
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":24060,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS [GFS+HRRR]","sfcObs":{"kmh":14.832,"dir":80,"gustKmh":14.832,"src":"KPNS","distMi":4.308727498134383,"at":1797138113531,"lat":30.421309,"lon":-87.2169149},"wind":[14.832,80],"cur":{"t":12,"feels":12,"rh":94,"p":1020.4,"cloud":100,"gust":14.832,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":41.852916666666665,"modelFields":["presMb"],"at":1797138113531}},"hero":"Light–moderate rainLIVE RADAR | Measured · KPNS · 4 mi · 42 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":8168,"version":"StormTracker v7.97"}
- sonar card text saved (3418 chars)

**Console errors (17)**
- `Failed to load resource: the server responded with a status of 502 ()`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22' from origin 'http://127.0.0.1:46817' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'http://127.0.0.1:46817' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:46817' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:46817' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:46817' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 502 ()`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22' from origin 'http://127.0.0.1:46817' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.spc.noaa.gov/climo/reports/261212_rpts_filtered.csv' from origin 'http://127.0.0.1:46817' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (11)**
- `502 https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `502 https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_FAILED https://www.spc.noaa.gov/climo/reports/261212_rpts_filtered.csv`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49069509266 · ref claude/storm-tracker-lightning-api-ogdk1k @ 01ff132b52cf1d72a67a81dbe6282de1934171ce
