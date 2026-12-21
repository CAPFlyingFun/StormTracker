# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-21T00:12:49.600Z
- note: lodge warm front + share

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.2fc210`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":14,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":5.556,"dir":290,"gustKmh":5.556,"src":"KAJR","distMi":7.959496767899916,"at":1797811989928,"lat":34.607286,"lon":-83.506403},"wind":[5.556,290],"cur":{"t":8.8,"feels":8.23319726350429,"rh":43,"p":1019,"cloud":0,"gust":5.556,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":58.160583333333335,"modelFields":[],"at":1797811989928}},"hero":"Clear | Measured · KAJR · 8 mi · 58 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 19:00 · model run time not provided","stormCount":6,"version":"StormTracker v8.31"}`
- seconds to data: 18
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- log: [Fronts] meteogram 84 h
- startup screen gone
- log: [Fronts] pressure grid 19x19 · 36 h · MISS · data under 1m old · via api.open-meteo.com
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":14,"maxDbz":25,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":5.556,"dir":290,"gustKmh":5.556,"src":"KAJR","distMi":7.959496767899916,"at":1797811989928,"lat":34.607286,"lon":-83.506403},"wind":[5.556,290],"cur":{"t":8.8,"feels":8.23319726350429,"rh":43,"p":1019,"cloud":0,"gust":5.556,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":58.160583333333335,"modelFields":[],"at":1797811989928}},"hero":"Clear | Measured · KAJR · 8 mi · 58 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-20 19:00 · model run time not provided","stormCount":6,"version":"StormTracker v8.31"}
- scan dump a: 14 pts
- log: [Front] src=Open-Meteo regional pressure grid hours=36 events=[{"type":"cold","when":"Mon 5 PM","dTheta":-6.9,"dTd":-4,"dT24":null,"wind":"249->250"}]
- log: [FrontSeries] Sun 7 PM T45 Td26 W270/8 P1018 | Sun 10 PM T43 Td26 W283/7 P1019 | Mon 1 AM T41 Td26 W287/10 P1018 | Mon 4 AM T40 Td26 W294/9 P1018 | Mon 7 AM T42 Td23 W314/12 P1018 | Mon 10 AM T48 Td30 W303/11 P1019 | Mon 1 PM T57 Td41 W268/
- log: [FrontNWS] Tonight: Clear, with a low around 32. West wind around 5 mph.
- log: [FrontNWS] Monday: Sunny, with a high near 63. West wind around 5 mph.
- log: [FrontNWS] Monday Night: Clear, with a low around 34. Northwest wind around 2 mph.
- log: [FrontNWS] Tuesday: A chance of rain after 1pm. Mostly sunny, with a high near 55. East northeast wind 0 to 7 mph. Chance of precipitation is 40%.
- log: [FrontNWS] Tuesday Night: Rain. Cloudy, with a low around 47. East northeast wind around 9 mph, with gusts as high as 20 mph. Chance of precipitation is 100%.
- log: [FrontNWS] Wednesday: Rain before 7am, then rain and a chance of thunderstorms. Cloudy, with a high near 62. Chance of precipitation is 100%.
- log: [FrontAFD] GSP issued 2026-12-20T23:39:00+00:00 :: 
- log: [Share] weather · 🌡️ Now 580 ms
- log: [Share] weather · 📡 Rain & Storms 480 ms
- log: [Share] weather · 📈 Forecast 837 ms
- log: [Share] weather · 🌀 Tropics 111 ms
- log: [Share] lib=true preview=IMG 778 text=ok
- sonar card text saved (2916 chars)

**Console errors (12)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Error inlining remote css file SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at https://capflyingfun.github.io/StormTracker/js/vendor/html-to-image.js?v=929:2:15293
    at Array.forEach (<anonymous>)
    at https://capflyingfun.github.io/StormTra`
- `Error inlining remote css file SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at https://capflyingfun.github.io/StormTracker/js/vendor/html-to-image.js?v=929:2:15293
    at Array.forEach (<anonymous>)
    at https://capflyingfun.github.io/StormTra`
- `Error while reading CSS rules from https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at https://capflyingfun.github.io/StormTracke`
- `Error while reading CSS rules from https://unpkg.com/leaflet@1.9.4/dist/leaflet.css SecurityError: Failed to read the 'cssRules' property from 'CSSStyleSheet': Cannot access rules
    at https://capflyingfun.github.io/StormTracker/js/vendor/html-to-image.js?v=929:2:16175
    at Array.forEach (<anony`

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
![6725-highway-17-clarkesville-ga-30523-phone-front.png](6725-highway-17-clarkesville-ga-30523-phone-front.png)
![6725-highway-17-clarkesville-ga-30523-phone-share.png](6725-highway-17-clarkesville-ga-30523-phone-share.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50699260544 · ref claude/storm-tracker-lightning-api-ogdk1k @ 66ddd2594afbb5352c56b664f613268f5f1ab914
