# StormTracker play-test

- target: **branch** (http://127.0.0.1:46503/StormTracker/)
- started: 2026-12-13T05:29:55.716Z
- note: v7.97 LINE: NWS warning motion / radar-wind

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.a1b3b4`

## Grand Isle, LA · phone

- state: `{"lat":29.2366172,"lon":-89.9872942,"scanRadius":80,"rawScanPts":21158,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KGAO [GFS+HRRR]","sfcObs":{"kmh":31.68,"dir":100,"gustKmh":50.04,"src":"KGAO","distMi":21.881155595773002,"at":1797139813346,"lat":29.2366172,"lon":-89.9872942},"wind":[31.68,100],"cur":{"t":18,"feels":18.000000000000004,"rh":100,"p":1013.5,"cloud":75,"gust":50.04,"obs":{"src":"KGAO","distMi":21.881155595773002,"ageMin":55.06356666666667,"modelFields":["presMb"],"at":1797139813346}},"hero":"Heavy rainLIVE RADAR | Measured · KGAO · 22 mi · 55 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":4147,"version":"StormTracker v7.97"}`
- seconds to data: 25
- tapped suggestion: Grand Isle Jefferson Parish, Louisiana
- radar scan finished
- startup screen gone
- state {"lat":29.2366172,"lon":-89.9872942,"scanRadius":80,"rawScanPts":21158,"maxDbz":60,"radarSource":"nexrad","wxSource":"NWS·KGAO [GFS+HRRR]","sfcObs":{"kmh":31.68,"dir":100,"gustKmh":50.04,"src":"KGAO","distMi":21.881155595773002,"at":1797139813346,"lat":29.2366172,"lon":-89.9872942},"wind":[31.68,100],"cur":{"t":18,"feels":18.000000000000004,"rh":100,"p":1013.5,"cloud":75,"gust":50.04,"obs":{"src":"KGAO","distMi":21.881155595773002,"ageMin":55.06356666666667,"modelFields":["presMb"],"at":1797139813346}},"hero":"Heavy rainLIVE RADAR | Measured · KGAO · 22 mi · 55 min ago · model: pressure | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":4147,"version":"StormTracker v7.97"}
- scan dump a: 21158 pts
- sonar card text saved (3667 chars)

**Console errors (19)**
- `Failed to load resource: the server responded with a status of 502 ()`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=28.24,-90.99,30.24,-88.99' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 502 ()`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=28.24,-90.99,30.24,-88.99' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (15)**
- `502 https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=28.24,-90.99,30.24,-88.99`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=28.24,-90.99,30.24,-88.99`
- `502 https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=28.24,-90.99,30.24,-88.99`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=28.24,-90.99,30.24,-88.99`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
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

- state: `{"lat":30.421309,"lon":-87.2169149,"scanRadius":80,"rawScanPts":20756,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS","sfcObs":{"kmh":17.594,"dir":85,"gustKmh":17.594,"src":"KPNS","distMi":4.308727498134383,"at":1797139845205,"lat":30.421309,"lon":-87.2169149},"wind":[17.594,85],"cur":{"t":13.65,"feels":13.649999999999999,"rh":90,"p":1021.8,"cloud":100,"gust":17.594,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":37.6053,"modelFields":[],"at":1797139845206}},"hero":"Heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 38 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":4027,"version":"StormTracker v7.97"}`
- seconds to data: 24
- tapped suggestion: Pensacola Escambia County, Florida
- radar scan finished
- startup screen gone
- state {"lat":30.421309,"lon":-87.2169149,"scanRadius":80,"rawScanPts":20756,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS","sfcObs":{"kmh":17.594,"dir":85,"gustKmh":17.594,"src":"KPNS","distMi":4.308727498134383,"at":1797139845205,"lat":30.421309,"lon":-87.2169149},"wind":[17.594,85],"cur":{"t":13.65,"feels":13.649999999999999,"rh":90,"p":1021.8,"cloud":100,"gust":17.594,"obs":{"src":"KPNS","distMi":4.308727498134383,"ageMin":37.6053,"modelFields":[],"at":1797139845206}},"hero":"Heavy rainLIVE RADAR | Measured · KPNS · 4 mi · 38 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-13 00:00 · model run time not provided","stormCount":4027,"version":"StormTracker v7.97"}
- scan dump a: 20756 pts
- sonar card text saved (3538 chars)

**Console errors (13)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:46503' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7169,29.9213,-86.7169,30.9213&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![pensacola-fl-phone-00-landing.png](pensacola-fl-phone-00-landing.png)
![pensacola-fl-phone-01-suggestions.png](pensacola-fl-phone-01-suggestions.png)
![pensacola-fl-phone-10-weather.png](pensacola-fl-phone-10-weather.png)
![pensacola-fl-phone-20-sonar-80mi.png](pensacola-fl-phone-20-sonar-80mi.png)
![pensacola-fl-phone-21-sonar-card.png](pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/49071879626 · ref claude/storm-tracker-lightning-api-ogdk1k @ 28a706fcc4a53b37af7183026391e1c186c50186
