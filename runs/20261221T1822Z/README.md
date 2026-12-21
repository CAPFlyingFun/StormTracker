# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-21T18:19:52.264Z
- note: coverage diag

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.0611d3`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 222 W Main St, Pensacola, FL · phone

- state: `{"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"","inboundMax":null,"directMax":null,"sfcObs":{"kmh":12.962,"dir":120,"gustKmh":12.962,"src":"KPNS","distMi":5.698362849591524,"at":1797877211425,"lat":30.4056538,"lon":-87.2327284},"wind":[12.962,120],"cur":{"t":16.85,"feels":16.849999999999998,"rh":42,"p":1020.7,"cloud":0,"gust":12.962,"obs":{"src":"KPNS","distMi":5.698362849591524,"ageMin":27.18585,"modelFields":[],"at":1797877211425}},"hero":"Clear | Measured · KPNS · 6 mi · 27 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 13:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.33"}`
- seconds to data: 20
- tapped suggestion: West Main Street Sanders Beach, Pensacola
- radar scan finished
- startup screen gone
- state {"lat":30.4056538,"lon":-87.2327284,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"nexrad","wxSource":"NWS·KPNS+AWC·KPNS [GFS+HRRR]","pill":"","inboundMax":null,"directMax":null,"sfcObs":{"kmh":12.962,"dir":120,"gustKmh":12.962,"src":"KPNS","distMi":5.698362849591524,"at":1797877211425,"lat":30.4056538,"lon":-87.2327284},"wind":[12.962,120],"cur":{"t":16.85,"feels":16.849999999999998,"rh":42,"p":1020.7,"cloud":0,"gust":12.962,"obs":{"src":"KPNS","distMi":5.698362849591524,"ageMin":27.18585,"modelFields":[],"at":1797877211425}},"hero":"Clear | Measured · KPNS · 6 mi · 27 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 13:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.33"}
- scan dump a: 0 pts
- log: [CovDiag] t0 src=nexrad cov=undefined raw=0 scanAgeS=none unavail=false radarReady=false partial=false full=true
- log: [SCAN] 4/4 tiles failed to load
- log: [SCAN] NEXRAD unusable (4/4 tiles) — falling back to RainViewer
- log: [SCAN] 36/36 tiles failed to load
- log: [SCAN] NEXRAD unusable (36/36 tiles) — falling back to RainViewer
- log: [SCAN] src=rainviewer zoom=7 rawPoints=0
- log: [SCAN] after spacingFilter: 0 storms
- log: [SCAN] 2/2 tiles failed to load
- log: [OverheadPoll] RainViewer newPts= 0 maxDbz= none
- log: [SCAN] every tile failed; refusing to commit empty radar
- log: [SCAN] src=rainviewer zoom=7 rawPoints=0
- log: [SCAN] after spacingFilter: 0 storms
- log: [CovDiag] t20 src=rainviewer cov={"failed":0,"total":12,"ageS":5,"same":true} raw=0 scanAgeS=5 unavail=false radarReady=true partial=false full=false
- log: [CovDiag] t45 src=rainviewer cov={"failed":0,"total":12,"ageS":30,"same":true} raw=0 scanAgeS=30 unavail=false radarReady=true partial=false full=false
- log: [SCAN] 2/2 tiles failed to load
- log: [OverheadPoll] RV newPts= 0 maxDbz= none
- log: [SCAN] every tile failed; refusing to commit empty radar
- sonar card text saved (2819 chars)

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (47)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-21T16:55:09Z&end=2026-12-21T18:20:09Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/527/841.png?t=1797877209101`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/527/842.png?t=1797877209101`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/528/841.png?t=1797877209101`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/528/842.png?t=1797877209101`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/63/102.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/63/103.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/63/104.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/63/105.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/63/106.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/63/107.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/64/102.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/64/103.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/64/104.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/64/105.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/64/106.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/64/107.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/65/102.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/65/103.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/65/104.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/65/105.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/65/106.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/65/107.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/102.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/103.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/104.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/105.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/106.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/107.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/102.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/103.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/104.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/105.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/106.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/107.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/102.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/103.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/104.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/105.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/106.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/107.png?t=1797877209168`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-21T17:00:39Z&end=2026-12-21T18:20:39Z`

![222-w-main-st-pensacola-fl-phone-00-landing.png](222-w-main-st-pensacola-fl-phone-00-landing.png)
![222-w-main-st-pensacola-fl-phone-01-suggestions.png](222-w-main-st-pensacola-fl-phone-01-suggestions.png)
![222-w-main-st-pensacola-fl-phone-10-weather.png](222-w-main-st-pensacola-fl-phone-10-weather.png)
![222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png](222-w-main-st-pensacola-fl-phone-20-sonar-200mi.png)
![222-w-main-st-pensacola-fl-phone-cov.png](222-w-main-st-pensacola-fl-phone-cov.png)
![222-w-main-st-pensacola-fl-phone-21-sonar-card.png](222-w-main-st-pensacola-fl-phone-21-sonar-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50867827539 · ref claude/storm-tracker-lightning-api-ogdk1k @ 586e44182ed3126dd311c6a7b78fda594d1a03cb
