# StormTracker play-test

- target: **branch** (http://127.0.0.1:39909/StormTracker/)
- started: 2026-12-21T23:30:45.750Z
- note: v8.35 outlooks card

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.266,"dir":234.99999999999997,"gustKmh":9.266,"src":"KAJR","distMi":7.959496767899916,"at":1797895858107,"lat":34.607286,"lon":-83.506403},"wind":[9.266,234.99999999999997],"cur":{"t":13.1,"feels":13.1,"rh":39,"p":1018.4,"cloud":0,"gust":9.266,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":55.96841666666667,"modelFields":[],"at":1797895858107}},"hero":"Clear | Measured · KAJR · 8 mi · 56 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 18:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.35"}`
- seconds to data: 20
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- startup screen gone
- log: [Outlooks] SPC d3 Marginal · WPC d3 Slight · HWO none
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":0,"maxDbz":0,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"","inboundMax":null,"directMax":null,"sfcObs":{"kmh":9.266,"dir":234.99999999999997,"gustKmh":9.266,"src":"KAJR","distMi":7.959496767899916,"at":1797895858107,"lat":34.607286,"lon":-83.506403},"wind":[9.266,234.99999999999997],"cur":{"t":13.1,"feels":13.1,"rh":39,"p":1018.4,"cloud":0,"gust":9.266,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":55.96841666666667,"modelFields":[],"at":1797895858107}},"hero":"Clear | Measured · KAJR · 8 mi · 56 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-21 18:00 · model run time not provided","stormCount":0,"version":"StormTracker v8.35"}
- log: [OLprobe] mounts ["vis:⚠️ OFFICIAL OUTLOOKS ⛈️ Severe storms: Marginal (1 of 5) Wednesday 6:00 AM – Thursday 6:00 AM · isolated severe storms possible NOAA Storm Prediction Center · Day 3 outlook 🌊 Flash flooding: Slight (2 of 4) Wednesday
- log: [OLprobe] ticker ⛈️ SPC: Marginal severe-storm risk Wednesday│🌊 WPC: Slight flash-flood risk Wednesday 6:00 AM – Thursday 6:00 AM

**Console errors (7)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:39909' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:39909' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:39909' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (48)**
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-21T22:05:55Z&end=2026-12-21T23:30:55Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/813.png?t=1797895855680`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/548/814.png?t=1797895855680`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/549/813.png?t=1797895855680`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/11/549/814.png?t=1797895855680`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/99.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/100.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/101.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/102.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/103.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/66/104.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/99.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/100.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/101.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/102.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/103.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/67/104.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/99.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/100.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/101.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/102.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/103.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/68/104.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/99.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/100.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/101.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/102.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/103.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/69/104.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/99.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/100.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/101.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/102.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/103.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/70/104.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/99.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/100.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/101.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/102.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/103.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/nexrad-n0q-900913/8/71/104.png?t=1797895855701`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-21T22:11:26Z&end=2026-12-21T23:31:26Z`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-ol-top.png](6725-highway-17-clarkesville-ga-30523-phone-ol-top.png)
![6725-highway-17-clarkesville-ga-30523-phone-ol-card.png](6725-highway-17-clarkesville-ga-30523-phone-ol-card.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/50925682139 · ref claude/storm-tracker-lightning-api-ogdk1k @ d155350af4f4b6b31e16b0389089116c7d694638
