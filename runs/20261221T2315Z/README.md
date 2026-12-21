# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-21T23:14:41.947Z
- note: outlook products at lodge

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.54ff84`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"","inboundMax":null,"directMax":null,"sfcObs":{"kmh":10.184000000000001,"dir":224.99999999999997,"gustKmh":10.184000000000001,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1797894895137,"lat":34.607286,"lon":-83.506403},"wind":[10.184000000000001,224.99999999999997],"cur":{"t":13.1,"feels":13.1,"rh":41,"p":1018,"cloud":0,"gust":10.184000000000001,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":39.87956666666667,"modelFields":[],"at":1797894895138}},"hero":"Clear | Measured · KTOC+KAJR · 12 mi · 40 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 18:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.34"}`
- seconds to data: 20
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"","inboundMax":null,"directMax":null,"sfcObs":{"kmh":10.184000000000001,"dir":224.99999999999997,"gustKmh":10.184000000000001,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1797894895137,"lat":34.607286,"lon":-83.506403},"wind":[10.184000000000001,224.99999999999997],"cur":{"t":13.1,"feels":13.1,"rh":41,"p":1018,"cloud":0,"gust":10.184000000000001,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":39.87956666666667,"modelFields":[],"at":1797894895138}},"hero":"Clear | Measured · KTOC+KAJR · 12 mi · 40 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 18:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.34"}
- scan dump a: 0 pts
- log: [Outlook] HWO err Cannot read properties of undefined (reading '@id')
- log: [Outlook] SPC day1 cat at lodge: none
- log: [Outlook] SPC day2 cat at lodge: none
- log: [Outlook] SPC day3 cat at lodge: Marginal Risk
- log: [Outlook] WPC ERO day1 err Failed to fetch
- log: [Outlook] WPC ERO day2 err Failed to fetch
- log: [Outlook] WPC ERO day3 err Failed to fetch
- sonar card text saved (2773 chars)

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.wpc.ncep.noaa.gov/exper/eromap/geojson/Day1_Latest.geojson' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.wpc.ncep.noaa.gov/exper/eromap/geojson/Day2_Latest.geojson' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.wpc.ncep.noaa.gov/exper/eromap/geojson/Day3_Latest.geojson' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (51)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-21T21:49:52Z&end=2026-12-21T23:14:52Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://www.wpc.ncep.noaa.gov/exper/eromap/geojson/Day1_Latest.geojson`
- `FAIL net::ERR_FAILED https://www.wpc.ncep.noaa.gov/exper/eromap/geojson/Day2_Latest.geojson`
- `FAIL net::ERR_FAILED https://www.wpc.ncep.noaa.gov/exper/eromap/geojson/Day3_Latest.geojson`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/813.png?t=1797894892343`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/814.png?t=1797894892343`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/549/813.png?t=1797894892343`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/549/814.png?t=1797894892343`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/99.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/100.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/101.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/102.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/103.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/104.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/99.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/100.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/101.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/102.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/103.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/104.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/99.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/100.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/101.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/102.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/103.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/104.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/99.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/100.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/101.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/102.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/103.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/104.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/99.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/100.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/101.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/102.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/103.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/104.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/99.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/100.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/101.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/102.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/103.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/104.png?t=1797894892375`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-21T21:55:22Z&end=2026-12-21T23:15:22Z`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-ol.png](6725-highway-17-clarkesville-ga-30523-phone-ol.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50922882683 · ref claude/storm-tracker-lightning-api-ogdk1k @ c550c0ed12f6bd81a7669ec218023408c3fa987d
