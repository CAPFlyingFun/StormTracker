# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-13T14:56:46.710Z
- note: overnight watch, Pensacola (live site)

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.7e2172`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":78784,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":35.188,"dir":120,"gustKmh":44.448,"src":"KPNS","distMi":4.305943732505094,"at":1797173841062,"lat":30.421309,"lon":-87.2169149},"wind":[35.188,120],"cur":{"t":17.4,"feels":17.4,"rh":92,"p":1018.7,"cloud":100,"gust":44.448,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":37.094566666666665,"modelFields":[],"at":1797173841062}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 37 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 09:00 · model run time not provided","stormCount":14533,"version":"StormTracker v7.98"}`
- seconds to data: 31
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- log: [LineMotion] frames: 64°/17mph median of 4 x 20-min pairs (55°/21, 59°/21, 78°/11, 74°/13)
- startup screen gone
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":200,"rawScanPts":78784,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":35.188,"dir":120,"gustKmh":44.448,"src":"KPNS","distMi":4.305943732505094,"at":1797173841062,"lat":30.421309,"lon":-87.2169149},"wind":[35.188,120],"cur":{"t":17.4,"feels":17.4,"rh":92,"p":1018.7,"cloud":100,"gust":44.448,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":37.094566666666665,"modelFields":[],"at":1797173841062}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 37 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 09:00 · model run time not provided","stormCount":14533,"version":"StormTracker v7.98"}
- scan dump a: 78784 pts
- sonar card text saved (3735 chars)

**Console errors (10)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (8)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=29.42,-88.22,31.42,-86.22`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-200mi.png](pensacola-fl-phone-20-sonar-200mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49124507474 · ref claude/storm-tracker-lightning-api-ogdk1k @ d8bbf839605c446b2af4687e6c56b622717e4671
