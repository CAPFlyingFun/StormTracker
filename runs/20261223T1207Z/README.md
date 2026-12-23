# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T12:06:24.059Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.85e0eb`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.6544804,"lon":-83.6349252,"scanRadius":200,"rawScanPts":69726,"maxDbz":55,"radarSource":"nexrad","wxSource":"AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":9.26,"dir":80,"gustKmh":27.78,"src":"KAJR","distMi":11.634727778367868,"at":1798027613709,"lat":34.6544804,"lon":-83.6349252},"wind":[9.26,80],"cur":{"t":11.3,"feels":11.300000000000002,"rh":98,"p":1011.9,"cloud":100,"gust":27.78,"obs":{"src":"KAJR","distMi":11.634727778367868,"ageMin":11.884716666666666,"modelFields":[],"at":1798027613709}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KAJR · 12 mi · 12 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 07:00 · model run time not provided","stormCount":11491,"version":"StormTracker v8.39"}`
- seconds to data: 36
- tapped suggestion: 17 Lumber Clarkesville, Georgia
- log: [Corfidi] mean 21°/51mph · LLJ 350°/54 · downwind(LINE) 49°/61 · upwind 103°/28
- log: [Pirate] next hour: Rain for the hour. · cache hit
- log: [Pirate] minutes in/h: 0.1489 0.1522 0.1555 0.1589 0.1624 0.1659 0.1757 0.1861 0.1972 0.2089 0.2212 0.2343 0.2482 0.2629 0.2785 0.2950 0.2667 0.2412 0.2181 0.1972 0.1783 0.1612 0.1457 0.1318 0.1192 0.1077 0.0981 0.0894 0.0814 0.0741 0.0675 
- radar scan finished
- log: [LineMotion] frames (NEXRAD mosaic): 40°/31mph median of 6 x 20-min pairs (43°/30@5876b, 35°/33@5899b, 58°/13@5852b, 39°/31@5832b, 40°/31@5561b, 44°/33@5367b)
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- startup screen gone
- state {"lat":34.6544804,"lon":-83.6349252,"scanRadius":200,"rawScanPts":69726,"maxDbz":55,"radarSource":"nexrad","wxSource":"AWC·KAJR [GFS+HRRR]","pill":"🟡 12 inbound","inboundMax":45,"directMax":45,"sfcObs":{"kmh":9.26,"dir":80,"gustKmh":27.78,"src":"KAJR","distMi":11.634727778367868,"at":1798027613709,"lat":34.6544804,"lon":-83.6349252},"wind":[9.26,80],"cur":{"t":11.3,"feels":11.300000000000002,"rh":98,"p":1011.9,"cloud":100,"gust":27.78,"obs":{"src":"KAJR","distMi":11.634727778367868,"ageMin":11.884716666666666,"modelFields":[],"at":1798027613709}},"hero":"Moderate–heavy rainLIVE RADAR | Measured · KAJR · 12 mi · 12 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 07:00 · model run time not provided","stormCount":11491,"version":"StormTracker v8.39"}
- scan dump a: 69726 pts
- log: [STcmp] {"T":"52.3°","FL":"52.3 °F","RH":"98%","DP":"51.8 °F","W":"5.8 mph","D":"E (80°)","G":"17.3 mph","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 61° 47° N"}
- sonar card text saved (3989 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟡 12 inbound","inboundMax":45,"inboundN":12,"directN":126,"directMax":45,"windows":"0-43m/42dBZ/35c 46-49m/25dBZ/1c 52-63m/42dBZ/6c 65-138m/42dBZ/51c 201-235m/45dBZ/27c"}

**Console errors (15)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (12)**
- `FAIL net::ERR_ABORTED https://nominatim.openstreetmap.org/search?format=json&q=6725%20Highway%2017%2C%20Clarkesville%2C%20GA%2030523&limit=5&addressdetails=1`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/climo/reports/261223_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.1349,34.1545,-83.1349,35.1545&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51327996366 · ref claude/storm-tracker-lightning-api-ogdk1k @ b1b21ecb3db10d9725164d397287dbaf0ad89f42
