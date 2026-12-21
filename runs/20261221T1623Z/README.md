# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-21T16:19:53.109Z
- note: IEM vs RV tiles

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.b12d27`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"","inboundMax":null,"directMax":null,"sfcObs":{"kmh":11.161999999999999,"dir":75,"gustKmh":11.161999999999999,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797870018706,"lat":30.4056538,"lon":-87.2327284},"wind":[11.161999999999999,75],"cur":{"t":13.9,"feels":13.900000000000002,"rh":69,"p":1021.65,"cloud":100,"gust":11.161999999999999,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":84.18586666666667,"modelFields":[],"at":1797870018706}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 84 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 11:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.32"}`
- seconds to data: 25
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"nexrad","wxSource":"NWS·KNPA+AWC·KPNS [GFS+HRRR]","pill":"","inboundMax":null,"directMax":null,"sfcObs":{"kmh":11.161999999999999,"dir":75,"gustKmh":11.161999999999999,"src":"KNPA+KPNS","distMi":6.379674113739771,"at":1797870018706,"lat":30.4056538,"lon":-87.2327284},"wind":[11.161999999999999,75],"cur":{"t":13.9,"feels":13.900000000000002,"rh":69,"p":1021.65,"cloud":100,"gust":11.161999999999999,"obs":{"src":"KNPA+KPNS","distMi":6.379674113739771,"ageMin":84.18586666666667,"modelFields":[],"at":1797870018706}},"hero":"Overcast | Measured · KNPA+KPNS · 6 mi · 84 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 11:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.32"}
- scan dump a: 0 pts
- log: [IEMchk] tile 32/52 IEM ERR signal timed out || RV(16:20) H200 1480B op798 ge25:0 132ms
- log: [IEMchk] tile 33/52 IEM ERR signal timed out || RV(16:20) H200 1394B op975 ge25:0 134ms
- log: [IEMchk] tile 32/53 IEM ERR signal timed out || RV(16:20) H200 2577B op1806 ge25:0 131ms
- log: [IEMchk] tile 33/53 IEM ERR signal timed out || RV(16:20) H200 6956B op10190 ge25:312 136ms
- log: [IEMchk] radar.py ERR signal timed out
- sonar card text saved (2933 chars)

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (52)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-21T14:55:10Z&end=2026-12-21T16:20:10Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/527/841.png?t=1797870010692`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/527/842.png?t=1797870010692`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/528/841.png?t=1797870010692`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/528/842.png?t=1797870010692`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/63/102.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/63/103.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/63/104.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/63/105.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/63/106.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/63/107.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/64/102.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/64/103.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/64/104.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/64/105.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/64/106.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/64/107.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/65/102.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/65/103.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/65/104.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/65/105.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/65/106.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/65/107.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/102.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/103.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/104.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/105.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/106.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/107.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/102.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/103.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/104.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/105.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/106.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/107.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/102.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/103.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/104.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/105.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/106.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/107.png?t=1797870010901`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/32/52.png?t=1797870034526`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-21T15:00:41Z&end=2026-12-21T16:20:41Z`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/33/52.png?t=1797870049659`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/32/53.png?t=1797870064793`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/7/33/53.png?t=1797870079924`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=available&lat=30.4&lon=-87.2`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-iem.png](222-w-main-st-pensacola-fl-phone-iem.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50844507219 · ref claude/storm-tracker-lightning-api-ogdk1k @ aa5ec11719697f795cc0e4ebc68e30726ce92cc5
