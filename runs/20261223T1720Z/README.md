# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T17:19:07.330Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.b7efed`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":33737,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 12 inbound","inboundMax":55,"directMax":55,"sfcObs":{"kmh":12.97,"dir":90,"gustKmh":12.97,"src":"KAJR","distMi":7.959496767899916,"at":1798046368340,"lat":34.607286,"lon":-83.506403},"wind":[12.97,90],"cur":{"t":12.85,"feels":12.849999999999998,"rh":98,"p":1009.6,"cloud":100,"gust":12.97,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":64.40571666666666,"modelFields":[],"at":1798046368340}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 65 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 12:00 · model run time not provided","stormCount":11040,"version":"StormTracker v8.41"}`
- seconds to data: 45
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 28°/48mph · LLJ 7°/24 · downwind(LINE) 35°/73 · upwind 47°/26
- log: [Pirate] next hour: Rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0324 0.0341 0.0366 0.0393 0.0423 0.0454 0.0488 0.0525 0.0564 0.0606 0.0651 0.0700 0.0710 0.0720 0.0730 0.0741 0.0752 0.0763 0.0774 0.0785 0.0796 0.0808 0.0831 0.0856 0.0881 0.0906 0.0933 0.0960 0.0988 0.1017 0.1047 
- log: [LineMotion] frames: NEXRAD list failed (signal timed out), using RainViewer
- log: [LineMotion] frames (RainViewer): 40°/36mph median of 6 x 20-min pairs (42°/34@6413b, 38°/38@6566b, 38°/36@6620b, 44°/30@6792b, 41°/35@6659b, 39°/38@7082b)
- radar scan finished
- startup screen gone
- log: [ltg] WarPulse (shared): 35 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":33737,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 12 inbound","inboundMax":55,"directMax":55,"sfcObs":{"kmh":12.97,"dir":90,"gustKmh":12.97,"src":"KAJR","distMi":7.959496767899916,"at":1798046368340,"lat":34.607286,"lon":-83.506403},"wind":[12.97,90],"cur":{"t":12.85,"feels":12.849999999999998,"rh":98,"p":1009.6,"cloud":100,"gust":12.97,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":64.40571666666666,"modelFields":[],"at":1798046368340}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 65 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 12:00 · model run time not provided","stormCount":11040,"version":"StormTracker v8.41"}
- scan dump a: 33737 pts
- log: [STcmp] {"T":"55.1°","FL":"55.1 °F","RH":"98%","DP":"54.5 °F","W":"8.1 mph","D":"E (90°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 58° 46° N"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"🌊 NWS: Flood Watch — in effect — ends in 24h:39m:46s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 10:00 AM –"}
- sonar card text saved (4468 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🚨 12 inbound","inboundMax":55,"inboundN":12,"directN":147,"directMax":55,"windows":"0-155m/42dBZ/59c 162-173m/30dBZ/3c 176-180m/25dBZ/2c 187-268m/35dBZ/31c 270-358m/55dBZ/51c"}

**Console errors (8)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`

**Failed requests (7)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://mesonet.agron.iastate.edu/json/radar.py?operation=list&radar=USCOMP&product=N0Q&start=2026-12-23T15:54:23Z&end=2026-12-23T17:19:23Z`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51392571131 · ref claude/storm-tracker-lightning-api-ogdk1k @ 67990181070ea2947a4019107ae08e2ade63d107
