# StormTracker play-test

- target: **branch** (http://127.0.0.1:46219/StormTracker/)
- started: 2026-12-21T00:48:05.499Z
- note: v8.32 fronts + share

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.db00d5`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":3,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":2.772,"dir":300,"gustKmh":2.772,"src":"KAJR","distMi":7.959496767899916,"at":1797814104678,"lat":34.607286,"lon":-83.506403},"wind":[2.772,300],"cur":{"t":8.45,"feels":8.450000000000001,"rh":43,"p":1019,"cloud":0,"gust":2.772,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":33.40595,"modelFields":[],"at":1797814104678}},"hero":"Clear | Measured · KAJR · 8 mi · 33 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 19:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.32"}`
- seconds to data: 18
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":3,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":2.772,"dir":300,"gustKmh":2.772,"src":"KAJR","distMi":7.959496767899916,"at":1797814104678,"lat":34.607286,"lon":-83.506403},"wind":[2.772,300],"cur":{"t":8.45,"feels":8.450000000000001,"rh":43,"p":1019,"cloud":0,"gust":2.772,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":33.40595,"modelFields":[],"at":1797814104678}},"hero":"Clear | Measured · KAJR · 8 mi · 33 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 19:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.32"}
- scan dump a: 3 pts
- log: [V832] grid=true src=NWS forecast grid hours=176 events=["weak Mon 5 PM dT24 0 wind 250->320","warm Wed 9 AM dT24 4 wind 80->130","cold Wed 9 PM dT24 -10 wind 170->250","cold Thu 4 AM dT24 -18 wind 220->270","weak Sat 7 PM dT24 3 wind 220->
- log: [V832] labels ["Warm front, then cold frontModel estimate: reaches you Wednesday at 9:30 AM. Afterward, temperatures run about 4°F warmer, winds come from SE (130°) and dew points rise about 6°F. Then a cold front Wednesday at 9:30 PM, abou
- log: [V832] share IMG 778 ok
- sonar card text saved (2840 chars)

**Console errors (17)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:46219' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:46219' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:46219' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:46219' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:46219' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:46219' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Error inlining remote css file SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:46219/StormTracker/js/vendor/html-to-image.js?v=930:2:15293
    at Array.forEach (<anonymous>)
    at http://127.0.0.1:46219/StormTracker/js/vendor/h`
- `Error inlining remote css file SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:46219/StormTracker/js/vendor/html-to-image.js?v=930:2:15293
    at Array.forEach (<anonymous>)
    at http://127.0.0.1:46219/StormTracker/js/vendor/h`
- `Error while reading CSS rules from https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:46219/StormTracker/js/ven`
- `Error while reading CSS rules from https://unpkg.com/leaflet@1.9.4/dist/leaflet.css SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:46219/StormTracker/js/vendor/html-to-image.js?v=930:2:16175
    at Array.forEach (<anonymous>)
 `

**Failed requests (12)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-v832.png](6725-highway-17-clarkesville-ga-30523-phone-v832.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":1002,"maxDbz":35,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":8.41,"dir":55,"gustKmh":8.41,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797814182272,"lat":30.4056538,"lon":-87.2327284},"wind":[8.41,55],"cur":{"t":10.85,"feels":10.850000000000001,"rh":67,"p":1021.3499999999999,"cloud":100,"gust":8.41,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":56.69916666666666,"modelFields":[],"at":1797814182272}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 57 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 19:00 · model run time not provided","stormCount":224,"version":"StormTracker v8.32"}`
- seconds to data: 17
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":1002,"maxDbz":35,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":8.41,"dir":55,"gustKmh":8.41,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797814182272,"lat":30.4056538,"lon":-87.2327284},"wind":[8.41,55],"cur":{"t":10.85,"feels":10.850000000000001,"rh":67,"p":1021.3499999999999,"cloud":100,"gust":8.41,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":56.69916666666666,"modelFields":[],"at":1797814182272}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 57 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 19:00 · model run time not provided","stormCount":224,"version":"StormTracker v8.32"}
- scan dump a: 1002 pts
- log: [V832] grid=true src=NWS forecast grid hours=178 events=["cold Wed 10 PM dT24 -20 wind 230->280"]
- log: [V832] labels ["Cold front expectedModel estimate: reaches you Wednesday at 10:30 PM. Afterward, temperatures run about 20°F cooler, winds come from W (280°) at 14 mph and dew points drop about 18°F."]
- log: [V832] share IMG 778 ok
- sonar card text saved (3238 chars)

**Console errors (17)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:46219' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:46219' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:46219' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:46219' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:46219' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:46219' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Error inlining remote css file SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:46219/StormTracker/js/vendor/html-to-image.js?v=930:2:15293
    at Array.forEach (<anonymous>)
    at http://127.0.0.1:46219/StormTracker/js/vendor/h`
- `Error inlining remote css file SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:46219/StormTracker/js/vendor/html-to-image.js?v=930:2:15293
    at Array.forEach (<anonymous>)
    at http://127.0.0.1:46219/StormTracker/js/vendor/h`
- `Error while reading CSS rules from https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:46219/StormTracker/js/ven`
- `Error while reading CSS rules from https://unpkg.com/leaflet@1.9.4/dist/leaflet.css SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at http://127.0.0.1:46219/StormTracker/js/vendor/html-to-image.js?v=930:2:16175
    at Array.forEach (<anonymous>)
 `

**Failed requests (13)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=volcanoes`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-87.7327,29.9057,-86.7327,30.9057&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://www.gdacs.org/gdacsapi/api/events/geteventlist/MAP?eventtypes=TC&eventtype=TC`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-v832.png](222-w-main-st-pensacola-fl-phone-v832.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50703193368 · ref claude/storm-tracker-lightning-api-ogdk1k @ cb962d445e5120825ac6e66da8b737679f14888d
