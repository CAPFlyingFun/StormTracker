# StormTracker play-test

- target: **branch** (http://127.0.0.1:45321/StormTracker/)
- started: 2026-12-21T01:20:04.857Z
- note: v8.32 fronts + share

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.db00d5`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":12,"maxDbz":45,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":0,"dir":0,"gustKmh":0,"src":"KAJR","distMi":7.959496767899916,"at":1797816024812,"lat":34.607286,"lon":-83.506403},"wind":[0,0],"cur":{"t":8.1,"feels":8.1,"rh":44,"p":1019,"cloud":0,"gust":0,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":45.4111,"modelFields":[],"at":1797816024812}},"hero":"Clear | Measured · KAJR · 8 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 20:00 · model run time not provided","stormCount":5,"version":"StormTracker v8.32"}`
- seconds to data: 18
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":12,"maxDbz":45,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":0,"dir":0,"gustKmh":0,"src":"KAJR","distMi":7.959496767899916,"at":1797816024812,"lat":34.607286,"lon":-83.506403},"wind":[0,0],"cur":{"t":8.1,"feels":8.1,"rh":44,"p":1019,"cloud":0,"gust":0,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":45.4111,"modelFields":[],"at":1797816024812}},"hero":"Clear | Measured · KAJR · 8 mi · 45 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 20:00 · model run time not provided","stormCount":5,"version":"StormTracker v8.32"}
- scan dump a: 12 pts
- log: [V832] grid=true src=NWS forecast grid hours=176 events=["weak Mon 5 PM dT24 0 wind 250->320","warm Wed 9 AM dT24 4 wind 80->130","cold Wed 9 PM dT24 -10 wind 170->250","cold Thu 4 AM dT24 -18 wind 220->270","weak Sat 7 PM dT24 3 wind 220->
- log: [V832] labels ["Warm front, then cold frontModel estimate: reaches you Wednesday at 9:30 AM. Afterward, temperatures run about 4°F warmer, winds come from SE (130°) and dew points rise about 6°F. Then a cold front Wednesday at 9:30 PM, abou
- log: [V832] share IMG 778 ok
- sonar card text saved (3161 chars)

**Console errors (17)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:45321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:45321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:45321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:45321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:45321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:45321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Error inlining remote css file SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:45321/StormTracker/js/vendor/html-to-image.js?v=930:2:15293
    at Array.forEach (<anonymous>)
    at http://127.0.0.1:45321/StormTracker/js/vendor/h`
- `Error inlining remote css file SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:45321/StormTracker/js/vendor/html-to-image.js?v=930:2:15293
    at Array.forEach (<anonymous>)
    at http://127.0.0.1:45321/StormTracker/js/vendor/h`
- `Error while reading CSS rules from https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:45321/StormTracker/js/ven`
- `Error while reading CSS rules from https://unpkg.com/leaflet@1.9.4/dist/leaflet.css SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:45321/StormTracker/js/vendor/html-to-image.js?v=930:2:16175
    at Array.forEach (<anonymous>)
 `

**Failed requests (9)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-v832.png](6725-highway-17-clarkesville-ga-30523-phone-v832.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":390,"maxDbz":30,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.309999999999999,"dir":60,"gustKmh":9.309999999999999,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797816102245,"lat":30.4056538,"lon":-87.2327284},"wind":[9.309999999999999,60],"cur":{"t":10.6,"feels":10.6,"rh":63,"p":1021,"cloud":100,"gust":9.309999999999999,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":28.701016666666668,"modelFields":[],"at":1797816102245}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 29 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 20:00 · model run time not provided","stormCount":126,"version":"StormTracker v8.32"}`
- seconds to data: 17
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":390,"maxDbz":30,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.309999999999999,"dir":60,"gustKmh":9.309999999999999,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797816102245,"lat":30.4056538,"lon":-87.2327284},"wind":[9.309999999999999,60],"cur":{"t":10.6,"feels":10.6,"rh":63,"p":1021,"cloud":100,"gust":9.309999999999999,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":28.701016666666668,"modelFields":[],"at":1797816102245}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 29 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 20:00 · model run time not provided","stormCount":126,"version":"StormTracker v8.32"}
- scan dump a: 390 pts
- log: [V832] grid=true src=NWS forecast grid hours=178 events=["cold Wed 9 PM dT24 -19 wind 230->280"]
- log: [V832] labels ["Cold front expectedModel estimate: reaches you Wednesday at 9:30 PM. Afterward, temperatures run about 19°F cooler, winds come from W (280°) at 14 mph and dew points drop about 18°F."]
- log: [V832] share IMG 778 ok
- sonar card text saved (3724 chars)

**Console errors (17)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:45321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:45321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:45321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:45321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:45321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:45321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Error inlining remote css file SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:45321/StormTracker/js/vendor/html-to-image.js?v=930:2:15293
    at Array.forEach (<anonymous>)
    at http://127.0.0.1:45321/StormTracker/js/vendor/h`
- `Error inlining remote css file SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:45321/StormTracker/js/vendor/html-to-image.js?v=930:2:15293
    at Array.forEach (<anonymous>)
    at http://127.0.0.1:45321/StormTracker/js/vendor/h`
- `Error while reading CSS rules from https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:45321/StormTracker/js/ven`
- `Error while reading CSS rules from https://unpkg.com/leaflet@1.9.4/dist/leaflet.css SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:45321/StormTracker/js/vendor/html-to-image.js?v=930:2:16175
    at Array.forEach (<anonymous>)
 `

**Failed requests (9)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-v832.png](222-w-main-st-pensacola-fl-phone-v832.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50702036734 · ref claude/storm-tracker-lightning-api-ogdk1k @ cb962d445e5120825ac6e66da8b737679f14888d
