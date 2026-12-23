# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T13:06:55.008Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.904b1b`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":32697,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 12 inbound","inboundMax":55,"directMax":55,"sfcObs":{"kmh":12.963999999999999,"dir":95,"gustKmh":12.963999999999999,"src":"KAJR","distMi":7.959496767899916,"at":1798031241347,"lat":34.607286,"lon":-83.506403},"wind":[12.963999999999999,95],"cur":{"t":11.7,"feels":11.700000000000001,"rh":96,"p":1011.9,"cloud":100,"gust":12.963999999999999,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":52.254266666666666,"modelFields":[],"at":1798031241347}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 52 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 08:00 · model run time not provided","stormCount":10887,"version":"StormTracker v8.39"}`
- seconds to data: 25
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 37°/51mph · LLJ 356°/48 · downwind(LINE) 62°/73 · upwind 102°/34
- radar scan finished
- startup screen gone
- log: [LineMotion] frames (NEXRAD mosaic): 38°/30mph median of 6 x 20-min pairs (41°/32@6110b, 39°/30@6250b, 33°/33@6543b, 40°/34@6286b, 37°/30@6199b, 38°/27@5993b)
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0263 0.0231 0.0203 0.0178 0.0162 0.0148 0.0135 0.0123 0.0112 0.0102 0.0093 0.0084 0.0077 0.0070 0.0075 0.0081 0.0087 0.0093 0.0100 0.0108 0.0116 0.0124 0.0134 0.0144 0.0145 0.0146 0.0147 0.0148 0.0149 0.0150 0.0151 
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":32697,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🚨 12 inbound","inboundMax":55,"directMax":55,"sfcObs":{"kmh":12.963999999999999,"dir":95,"gustKmh":12.963999999999999,"src":"KAJR","distMi":7.959496767899916,"at":1798031241347,"lat":34.607286,"lon":-83.506403},"wind":[12.963999999999999,95],"cur":{"t":11.7,"feels":11.700000000000001,"rh":96,"p":1011.9,"cloud":100,"gust":12.963999999999999,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":52.254266666666666,"modelFields":[],"at":1798031241347}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 52 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 08:00 · model run time not provided","stormCount":10887,"version":"StormTracker v8.39"}
- scan dump a: 32697 pts
- log: [STcmp] {"T":"53.1°","FL":"53.1 °F","RH":"96%","DP":"52.0 °F","W":"8.1 mph","D":"E (95°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 62° 46° N"}
- sonar card text saved (3669 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🚨 12 inbound","inboundMax":55,"inboundN":12,"directN":111,"directMax":55,"windows":"0-2m/25dBZ/1c 3-6m/25dBZ/1c 31-37m/25dBZ/2c 39-65m/35dBZ/12c 68-71m/25dBZ/1c 110-113m/25dBZ/1c 120-194m/35dBZ/36c 197-236m/42dBZ/26c 238-275m/55dBZ/32c"}

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (9)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51339550683 · ref claude/storm-tracker-lightning-api-ogdk1k @ 6cdc1a6f9b3a0070481e773d72e7a8edba09d6f5
