# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-31T19:15:58.260Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.15de81`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":3.708,"dir":45,"gustKmh":3.708,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798744569580,"lat":34.607286,"lon":-83.506403},"wind":[3.708,45],"cur":{"t":7.85,"feels":7.849999999999998,"rh":34,"p":1022.8,"cloud":0,"gust":3.708,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":41.15891666666667,"modelFields":[],"at":1798744569581}},"hero":"Clear | Measured · KGVL+KAJR · 30 mi · 41 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-31 14:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.80"}`
- seconds to data: 19
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [LineMotion] frames: NEXRAD list failed (Failed to fetch), using RainViewer
- log: [Corfidi] mean 116°/23mph · LLJ 162°/13 · downwind(LINE) 102°/37 · upwind 81°/16
- radar scan finished
- startup screen gone
- log: [LineMotion] rain itself (RainViewer): not measured (not used)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [Pirate] next hour: No precipitation for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: too little rain to measure (0/0 bins)
- log: [LineMotion] frames: 0/6 pairs usable
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌪️ 0","inboundMax":null,"directMax":null,"sfcObs":{"kmh":3.708,"dir":45,"gustKmh":3.708,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798744569580,"lat":34.607286,"lon":-83.506403},"wind":[3.708,45],"cur":{"t":7.85,"feels":7.849999999999998,"rh":34,"p":1022.8,"cloud":0,"gust":3.708,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":41.15891666666667,"modelFields":[],"at":1798744569581}},"hero":"Clear | Measured · KGVL+KAJR · 30 mi · 41 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-31 14:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.80"}
- scan dump a: 0 pts
- log: [STcmp] {"T":"46.1°","FL":"46.1 °F","RH":"34%","DP":"19.4 °F","W":"2.3 mph","D":"NE (45°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/31 ☀️ 💧0% 48° 26° NWS "}
- log: [STal] {"AL":[],"BAR":"📊 Barometric pressure 30.20 inHg — high pressure, typically fair weather."}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":11,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":15}
- sonar card text saved (2749 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KGVL+KAJR"}
- storms tab: {"pill":"🌪️ 0","inboundMax":null,"inboundN":null,"directN":null,"directMax":null,"windows":""}

**Console errors (98)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-31T17:51:08Z&end=2026-12-31T19:16:08Z' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the req`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/813.png?t=1798744568891' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/814.png?t=1798744568891' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/549/813.png?t=1798744568891' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/549/814.png?t=1798744568891' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/99.png?t=1798744568925' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/100.png?t=1798744568925' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/101.png?t=1798744568925' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/102.png?t=1798744568925' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/104.png?t=1798744568925' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/103.png?t=1798744568925' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to image at 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/99.png?t=1798744568925' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`

**Failed requests (54)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-31T17:51:08Z&end=2026-12-31T19:16:08Z`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/813.png?t=1798744568891`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/814.png?t=1798744568891`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/549/813.png?t=1798744568891`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/549/814.png?t=1798744568891`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/99.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/100.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/101.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/102.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/104.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/103.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/99.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/101.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/100.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/103.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/104.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/102.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/99.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/100.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/101.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/103.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/104.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/102.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/99.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/101.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/102.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/103.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/100.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/99.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/104.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/100.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/103.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/104.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/99.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/102.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/101.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/100.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/102.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/104.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/101.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/103.png?t=1798744568925`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-31T17:56:10Z&end=2026-12-31T19:16:10Z`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=34.607286&longitude=-83.506403&daily=precipitation_sum&past_days=30&forecast_days=0&timezone=auto`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/elevation?latitude=34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.2573,34.3448,34.3448,34.3448,34.3448,34.3448`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.open-meteo.com/v1/forecast?latitude=44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,44.507,`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/53023701577 · ref claude/storm-tracker-lightning-api-ogdk1k @ 186f31dc5c6bef3187b39ce40e90755c44a2a637
