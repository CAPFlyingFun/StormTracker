# StormTracker play-test

- target: **branch** (http://127.0.0.1:37277/StormTracker/)
- started: 2026-12-13T05:27:54.081Z
- note: v7.97 LINE: NWS warning motion / radar-wind

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.955984`

## Grand Isle, LA · phone

- state: `{"lat":29.2366172,"lon":-89.9872942,"scanRadius":80,"rawScanPts":9268,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGAO+AWC·KGAO [GFS+HRRR]","sfcObs":{"kmh":35.286,"dir":100,"gustKmh":59.264,"src":"KGAO","distMi":21.881155595773002,"at":1797139689167,"lat":29.2366172,"lon":-89.9872942},"wind":[35.286,100],"cur":{"t":18,"feels":18.000000000000004,"rh":100,"p":1012.3,"cloud":75,"gust":59.264,"obs":{"src":"KGAO","distMi":21.881155595773002,"ageMin":53.152766666666665,"modelFields":[],"at":1797139689167}},"hero":"Light–moderate rainLIVE RADAR | Measured · KGAO · 22 mi · 53 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":3341,"version":"StormTracker v7.97"}`
- seconds to data: 17
- tapped suggestion: Grand Isle Jefferson Parish, Louisiana
- radar scan finished
- startup screen gone
- state {"lat":29.2366172,"lon":-89.9872942,"scanRadius":80,"rawScanPts":9268,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KGAO+AWC·KGAO [GFS+HRRR]","sfcObs":{"kmh":35.286,"dir":100,"gustKmh":59.264,"src":"KGAO","distMi":21.881155595773002,"at":1797139689167,"lat":29.2366172,"lon":-89.9872942},"wind":[35.286,100],"cur":{"t":18,"feels":18.000000000000004,"rh":100,"p":1012.3,"cloud":75,"gust":59.264,"obs":{"src":"KGAO","distMi":21.881155595773002,"ageMin":53.152766666666665,"modelFields":[],"at":1797139689167}},"hero":"Light–moderate rainLIVE RADAR | Measured · KGAO · 22 mi · 53 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":3341,"version":"StormTracker v7.97"}
- scan dump a: 9268 pts
- sonar card text saved (3599 chars)

**Console errors (13)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:37277' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:37277' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:37277' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:37277' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:37277' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:37277' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (11)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![grand-isle-la-phone-00-landing.png](grand-isle-la-phone-00-landing.png)
![grand-isle-la-phone-01-suggestions.png](grand-isle-la-phone-01-suggestions.png)
![grand-isle-la-phone-10-weather.png](grand-isle-la-phone-10-weather.png)
![grand-isle-la-phone-20-sonar-80mi.png](grand-isle-la-phone-20-sonar-80mi.png)
![grand-isle-la-phone-21-sonar-card.png](grand-isle-la-phone-21-sonar-card.png)

## Pensacola, FL · phone

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":80,"rawScanPts":20872,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":17.594,"dir":85,"gustKmh":17.594,"src":"KPNS","distMi":4.308727498134383,"at":1797139712156,"lat":30.421309,"lon":-87.2169149},"wind":[17.594,85],"cur":{"t":13.65,"feels":13.649999999999999,"rh":90,"p":1021.8,"cloud":100,"gust":17.594,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":35.533966666666664,"modelFields":[],"at":1797139712156}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 36 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":3928,"version":"StormTracker v7.97"}`
- seconds to data: 16
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":80,"rawScanPts":20872,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","sfcObs":{"kmh":17.594,"dir":85,"gustKmh":17.594,"src":"KPNS","distMi":4.308727498134383,"at":1797139712156,"lat":30.421309,"lon":-87.2169149},"wind":[17.594,85],"cur":{"t":13.65,"feels":13.649999999999999,"rh":90,"p":1021.8,"cloud":100,"gust":17.594,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":35.533966666666664,"modelFields":[],"at":1797139712156}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 36 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":3928,"version":"StormTracker v7.97"}
- scan dump a: 20872 pts
- sonar card text saved (3670 chars)

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:37277' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:37277' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:37277' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:37277' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:37277' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:37277' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (11)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-80mi.png](pensacola-fl-phone-20-sonar-80mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49071717641 · ref claude/storm-tracker-lightning-api-ogdk1k @ c994e55adf037ed6652022f75b255697bb6137b2
