# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T00:39:27.805Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.03fdbe`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":2082,"maxDbz":45,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":12.044,"dir":85,"gustKmh":12.044,"src":"KAJR","distMi":7.959496767899916,"at":1797986387806,"lat":34.607286,"lon":-83.506403},"wind":[12.044,85],"cur":{"t":13.55,"feels":13.55,"rh":34,"p":1018.4,"cloud":100,"gust":12.044,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":64.78673333333333,"modelFields":[],"at":1797986387806}},"hero":"Overcast | Measured · KAJR · 8 mi · 65 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 19:00 · model run time not provided","stormCount":911,"version":"StormTracker v8.39"}`
- seconds to data: 19
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- radar scan finished
- log: [Corfidi] mean 32°/34mph · LLJ 341°/28 · downwind(LINE) 56°/55 · upwind 86°/27
- startup screen gone
- log: [LineMotion] frames (NEXRAD mosaic): 24°/30mph median of 6 x 20-min pairs (27°/31@616b, 26°/33@585b, 23°/31@573b, 25°/26@525b, 24°/29@527b, 26°/27@527b)
- log: [ltg] WarPulse (shared): 0 live strikes (quota cost ?)
- log: [Pirate] next hour: Rain ending in 41 min, returning 11 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0073 0.0087 0.0117 0.0157 0.0210 0.0283 0.0380 0.0510 0.0685 0.0920 0.1235 0.1659 0.1396 0.1174 0.0988 0.0831 0.0700 0.0589 0.0495 0.0417 0.0351 0.0295 0.0245 0.0203 0.0168 0.0140 0.0116 0.0096 0.0080 0.0066 0.0055 
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":2082,"maxDbz":45,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🟢 12 inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":12.044,"dir":85,"gustKmh":12.044,"src":"KAJR","distMi":7.959496767899916,"at":1797986387806,"lat":34.607286,"lon":-83.506403},"wind":[12.044,85],"cur":{"t":13.55,"feels":13.55,"rh":34,"p":1018.4,"cloud":100,"gust":12.044,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":64.78673333333333,"modelFields":[],"at":1797986387806}},"hero":"Overcast | Measured · KAJR · 8 mi · 65 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-22 19:00 · model run time not provided","stormCount":911,"version":"StormTracker v8.39"}
- scan dump a: 2082 pts
- log: [STcmp] {"T":"56.4°","FL":"56.4 °F","RH":"34%","DP":"28.0 °F","W":"7.5 mph","D":"E (85°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/22 🌦️ 💧100% 58° 31° N"}
- sonar card text saved (4314 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🟢 12 inbound","inboundMax":35,"inboundN":12,"directN":20,"directMax":35,"windows":"11-14m/25dBZ/1c 16-19m/25dBZ/1c 21-24m/30dBZ/1c 29-42m/35dBZ/4c 45-48m/30dBZ/1c 58-61m/25dBZ/1c 196-199m/25dBZ/1c 233-238m/25dBZ/2c 240-243m/25dBZ/1c 245-257m/35dBZ/3c 298-303m/25dBZ/2c 365-368m/25dBZ/1c 370-373m/30dBZ/1c"}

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

**Failed requests (10)**
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `404 https://www.spc.noaa.gov/products/watch/ActiveWW.json → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51210334734 · ref claude/storm-tracker-lightning-api-ogdk1k @ ade3298e505d48cbcfc23a4b5877bb296a922141
