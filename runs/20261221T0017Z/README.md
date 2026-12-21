# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-21T00:16:00.208Z
- note: lodge NWS vs Open-Meteo

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.2fc210`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":6,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":5.556,"dir":290,"gustKmh":5.556,"src":"KAJR","distMi":7.959496767899916,"at":1797812180459,"lat":34.607286,"lon":-83.506403},"wind":[5.556,290],"cur":{"t":8.8,"feels":8.23319726350429,"rh":43,"p":1019,"cloud":0,"gust":5.556,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.2912,"modelFields":[],"at":1797812180459}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 19:00 · model run time not provided","stormCount":3,"version":"StormTracker v8.31"}`
- seconds to data: 22
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":6,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":5.556,"dir":290,"gustKmh":5.556,"src":"KAJR","distMi":7.959496767899916,"at":1797812180459,"lat":34.607286,"lon":-83.506403},"wind":[5.556,290],"cur":{"t":8.8,"feels":8.23319726350429,"rh":43,"p":1019,"cloud":0,"gust":5.556,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":61.2912,"modelFields":[],"at":1797812180459}},"hero":"Clear | Measured · KAJR · 8 mi · 61 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 19:00 · model run time not provided","stormCount":3,"version":"StormTracker v8.31"}
- scan dump a: 6 pts
- log: [Cmp] Sun 7 PM N 44/31 WSW5 | O 42/31 242°3 ;; Sun 10 PM N 37/30 W3 | O 38/28 221°1 ;; Mon 1 AM N 34/28 W3 | O 35/26 242°4 ;; Mon 4 AM N 32/28 W5 | O 34/25 258°4 ;; Mon 7 AM N 32/28 WNW5 | O 35/24 291°3 ;; Mon 10 AM N 46/33 W5 | O 45/33 265
- log: [Cmp] Mon 1 PM N 61/34 W5 | O 57/42 273°4 ;; Mon 4 PM N 62/37 WSW3 | O 57/46 232°3 ;; Mon 7 PM N 46/38 W2 | O 46/40 251°3 ;; Mon 10 PM N 39/36 NNW1 | O 41/36 242°3 ;; Tue 1 AM N 36/35 0 | O 39/30 252°1 ;; Tue 4 AM N 35/34 0 | O 38/27 86°1
- log: [Cmp] Tue 7 AM N 34/32 0 | O 37/27 41°1 ;; Tue 10 AM N 48/37 E3 | O 47/41 79°2 ;; Tue 1 PM N 55/38 E6 | O 55/36 94°4 ;; Tue 4 PM N 54/41 E7 | O 55/37 99°4 ;; Tue 7 PM N 49/43 E7 | O 50/38 68°5 ;; Tue 10 PM N 48/45 ENE8 | O 49/38 80°5
- log: [Cmp] Wed 1 AM N 48/48 ENE8 | O 45/42 60°5 ;; Wed 4 AM N 49/49 ENE9 | O 46/45 59°6 ;; Wed 7 AM N 51/51 ENE8 | O 47/47 65°6 ;; Wed 10 AM N 54/54 E7 | O 49/49 21°3 ;; Wed 1 PM N 58/58 E6 | O 51/50 50°4 ;; Wed 4 PM N 61/60 SE5 | O 53/52 55°3
- log: [Cmp] Wed 7 PM N 61/61 SSE5 | O - ;; Wed 10 PM N 60/60 S5 | O - ;; Thu 1 AM N 54/54 SW8 | O -
- log: [CmpFront] grid(216h Open-Meteo hourly forecast): ["weak Sun 7 PM dTh-5.1 dTd-5 dT24 6 wind 242->256","weak Mon 5 PM dTh-14.4 dTd-10 dT24 2 wind 232->251","weak Mon 11 PM dTh-3.9 dTd-7 dT24 2 wind 234->252","warm Tue 9 AM dTh10.3 dTd14 dT24
- log: [CmpFront] meteogram(84h): ["weak Sun 7 PM dTh-5.1 dTd-5 dT24 -7 wind 242->256","weak Mon 5 PM dTh-14.4 dTd-10 dT24 2 wind 232->251","weak Mon 11 PM dTh-3.9 dTd-7 dT24 2 wind 234->252","warm Tue 9 AM dTh10.3 dTd14 dT24 4 wind 86->125"]
- log: [CmpFront] NWS hourly: ["weak Sun 7 PM dTh-6.6 dTd-3 dT24 null wind 247->270","weak Mon 6 PM dTh-13.2 dTd-1 dT24 0 wind 247->270","warm Wed 10 AM dTh9.3 dTd6 dT24 4 wind 90->135","cold Wed 10 PM dTh-14.1 dTd-11 dT24 -10 wind 180->270","cold
- log: [CmpFront] timeline label: Now🌙↑67p🌙↑58p🌙↑49p🌙↑310p🌙↑211p🌙↑5Mon12a🌙↑51a🌙↑62a🌙↑53a🌙↑74a🌙↑65a🌙↑66a🌙↑57a🌙↑48a☀️↑69a☀️↑410a☀️↑611a☀️↑512p☀️↑71p☀️↑72p☀️↑63p☀️↑64p☀️↑55p☀️↑56p🌙↑57p🌙↑48p🌙↑49p🌙↑510p🌙↑411p🌙↑2Tue12a🌙↑41a🌙↑22a🌙↑
- sonar card text saved (2998 chars)

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (5)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-cmp.png](6725-highway-17-clarkesville-ga-30523-phone-cmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50699652790 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6dee26034b4d787cc303e54cf9b52a8bfcfde8a8
