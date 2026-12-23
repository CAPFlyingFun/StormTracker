# StormTracker play-test

- target: **branch** (http://127.0.0.1:45713/StormTracker/)
- started: 2026-12-23T13:20:31.819Z
- note: v8.40 alerts

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":74502,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🚨 12 inbound","inboundMax":55,"directMax":55,"sfcObs":{"kmh":4.63,"dir":50,"gustKmh":4.63,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798032051665,"lat":34.607286,"lon":-83.506403},"wind":[4.63,50],"cur":{"t":11,"feels":10.999999999999998,"rh":100,"p":1011.9,"cloud":100,"gust":4.63,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":45.69453333333333,"modelFields":[],"at":1798032051665}},"hero":"Rain | Measured · KTOC+KAJR · 12 mi · 46 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 08:00 · model run time not provided","stormCount":12953,"version":"StormTracker v8.40"}`
- seconds to data: 28
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":74502,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KTOC+AWC·KAJR [GFS+HRRR]","pill":"🚨 12 inbound","inboundMax":55,"directMax":55,"sfcObs":{"kmh":4.63,"dir":50,"gustKmh":4.63,"src":"KTOC+KAJR","distMi":11.986143669646149,"at":1798032051665,"lat":34.607286,"lon":-83.506403},"wind":[4.63,50],"cur":{"t":11,"feels":10.999999999999998,"rh":100,"p":1011.9,"cloud":100,"gust":4.63,"obs":{"src":"KTOC+KAJR","distMi":11.986143669646149,"ageMin":45.69453333333333,"modelFields":[],"at":1798032051665}},"hero":"Rain | Measured · KTOC+KAJR · 12 mi · 46 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 08:00 · model run time not provided","stormCount":12953,"version":"StormTracker v8.40"}
- log: [V40b] alerts ["Flood Watch"] hazard=Flood Watch training={"diff":19,"why":"flood alert"}
- log: [V40b] ticker m0 🌊 NWS: Flood Watch — in effect — ends in 28h:38m:49s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 6:00 AM – Tomorrow 6:00 AM (Slight)
- log: [V40b] ticker m0 🌊 NWS: Flood Watch — in effect — ends in 28h:38m:29s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 6:00 AM – Tomorrow 6:00 AM (Slight)
- log: [V40b] ticker m0 🌊 NWS: Flood Watch — in effect — ends in 28h:38m:09s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 6:00 AM – Tomorrow 6:00 AM (Slight)
- log: [V40b] ticker m1 🌊 NWS: Flood Watch — in effect — ends in 28h:37m:49s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 6:00 AM – Tomorrow 6:00 AM (Slight)

**Console errors (7)**
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'http://127.0.0.1:45713' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'http://127.0.0.1:45713' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'http://127.0.0.1:45713' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (5)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_ABORTED https://www.spc.noaa.gov/products/watch/ActiveWW.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-v40b.png](6725-highway-17-clarkesville-ga-30523-phone-v40b.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51342290327 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6dc703b924e992f2bc1ba4582018291051e63f0f
