# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-23T22:17:39.724Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.284099`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":14437,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·K18A+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":9.258000000000001,"dir":80,"gustKmh":9.258000000000001,"src":"K18A+KAJR","distMi":28.246073545374337,"at":1798064282466,"lat":34.607286,"lon":-83.506403},"wind":[9.258000000000001,80],"cur":{"t":15.25,"feels":15.25,"rh":95,"p":1005.2,"cloud":100,"gust":9.258000000000001,"obs":{"src":"K18A+KAJR","distMi":28.246073545374337,"ageMin":63.041066666666666,"modelFields":[],"at":1798064282466}},"hero":"Overcast | Measured · K18A+KAJR · 28 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 17:00 · model run time not provided","stormCount":8305,"version":"StormTracker v8.46"}`
- seconds to data: 24
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 49°/61mph · LLJ 2°/21 · downwind(LINE) 58°/110 · upwind 68°/50
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain starting in 13 min. · cache miss
- log: [Pirate] minutes in/h: 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0004 0.0010 0.0017 0.0028 0.0034 0.0040 0.0048 0.0057 0.0068 0.0081 0.0087 0.0093 0.0100 0.0108 0.0116 0.0124 0.0134 0.0144 
- log: [ltg] WarPulse (shared): 83 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 69°/39mph median of 6 x 20-min pairs (76°/26@4177b, 75°/20@4156b, 58°/45@4530b, 58°/47@4444b, 63°/47@4227b, 80°/36@4388b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":14437,"maxDbz":55,"radarSource":"nexrad","wxSource":"NWS·K18A+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":35,"directMax":35,"sfcObs":{"kmh":9.258000000000001,"dir":80,"gustKmh":9.258000000000001,"src":"K18A+KAJR","distMi":28.246073545374337,"at":1798064282466,"lat":34.607286,"lon":-83.506403},"wind":[9.258000000000001,80],"cur":{"t":15.25,"feels":15.25,"rh":95,"p":1005.2,"cloud":100,"gust":9.258000000000001,"obs":{"src":"K18A+KAJR","distMi":28.246073545374337,"ageMin":63.041066666666666,"modelFields":[],"at":1798064282466}},"hero":"Overcast | Measured · K18A+KAJR · 28 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-23 17:00 · model run time not provided","stormCount":8305,"version":"StormTracker v8.46"}
- scan dump a: 14437 pts
- log: [STcmp] {"T":"59.5°","FL":"59.5 °F","RH":"95%","DP":"57.9 °F","W":"5.8 mph","D":"E (80°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/23 🌦️ 💧100% 59° 46° N"}
- log: [STal] {"AL":["Flood Watch to 12-24T13:00"],"BAR":"🌊 NWS: Flood Watch — in effect — ends in 19h:41m:33s│⛈️ SPC: 5% severe-storm chance Today (Marginal)│🌊 WPC: 15%+ flash-flood chance Today 10:00 AM –"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":30,"lastNewAlert":"2026-12-23T21:34:56.777Z","scanEveryMin":5}
- sonar card text saved (3814 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·K18A+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"K18A+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":35,"inboundN":12,"directN":79,"directMax":35,"windows":"22-28m/25dBZ/2c 30-55m/30dBZ/8c 57-64m/25dBZ/2c 66-113m/35dBZ/16c 115-118m/25dBZ/1c 121-133m/30dBZ/5c 135-149m/30dBZ/4c 151-154m/30dBZ/1c 159-162m/25dBZ/1c 166-169m/25dBZ/1c 171-174m/25dBZ/1c 176-224m/35dBZ/26c 234-255m/35dBZ/11c"}

**Console errors (14)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (10)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`
- `FAIL net::ERR_ABORTED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51451351540 · ref claude/storm-tracker-lightning-api-ogdk1k @ 8d2ef505b4ab04a228a5b78f4018ba90568829ad
