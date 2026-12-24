# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T06:17:15.842Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.b29616`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":39833,"maxDbz":58,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":33,"directMax":33,"sfcObs":{"kmh":10.182,"dir":184.99999999999997,"gustKmh":10.182,"src":"KAJR","distMi":7.959496767899916,"at":1798093064288,"lat":34.607286,"lon":-83.506403},"wind":[10.182,184.99999999999997],"cur":{"t":16.2,"feels":16.2,"rh":99,"p":1004.8,"cloud":100,"gust":10.182,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.556,"modelFields":[],"at":1798093064288}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 01:00 · model run time not provided","stormCount":10456,"version":"StormTracker v8.55"}`
- seconds to data: 30
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 47°/78mph · LLJ 37°/36 · downwind(LINE) 50°/120 · upwind 55°/43
- radar scan finished
- log: [Pirate] next hour: Light rain ending in 53 min, returning 1 min later. · cache miss
- log: [Pirate] minutes in/h: 0.0287 0.0283 0.0279 0.0275 0.0275 0.0275 0.0275 0.0275 0.0275 0.0275 0.0275 0.0275 0.0275 0.0275 0.0273 0.0271 0.0269 0.0267 0.0265 0.0263 0.0261 0.0259 0.0257 0.0255 0.0257 0.0259 0.0261 0.0263 0.0265 0.0267 0.0269 
- log: [LineMotion] rain itself (NEXRAD mosaic): 43°/72mph from 280 blocks, confidence 0.78
- log: [ltg] WarPulse (shared): 4 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 43°/62mph median of 6 x 20-min pairs (44°/61@4669b, 44°/63@4612b, 42°/61@4554b, 43°/63@4649b, 43°/65@4631b, 43°/60@4770b)
- startup screen gone
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":39833,"maxDbz":58,"radarSource":"nexrad","wxSource":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":33,"directMax":33,"sfcObs":{"kmh":10.182,"dir":184.99999999999997,"gustKmh":10.182,"src":"KAJR","distMi":7.959496767899916,"at":1798093064288,"lat":34.607286,"lon":-83.506403},"wind":[10.182,184.99999999999997],"cur":{"t":16.2,"feels":16.2,"rh":99,"p":1004.8,"cloud":100,"gust":10.182,"obs":{"src":"KAJR","distMi":7.959496767899916,"ageMin":62.556,"modelFields":[],"at":1798093064288}},"hero":"Light–moderate rainLIVE RADAR | Measured · KAJR · 8 mi · 63 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 01:00 · model run time not provided","stormCount":10456,"version":"StormTracker v8.55"}
- scan dump a: 39833 pts
- log: [STcmp] {"T":"61.2°","FL":"61.2 °F","RH":"99%","DP":"60.8 °F","W":"6.3 mph","D":"S (185°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌫️ Raining now 61° "}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Moderate rain moving toward you (up to 32 dBZ). ETA ⏱️1m:13s (~12:19 AM). Not dangerous, just wet. 🌂 · 🟡 188 near-miss (6-12 mi) · 🔵 12"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":25,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4297 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KAJR+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":33,"inboundN":12,"directN":35,"directMax":33,"windows":"0-33m/33dBZ/20c 35-38m/26dBZ/1c 42-45m/26dBZ/1c 67-85m/32dBZ/10c 87-90m/28dBZ/1c 104-107m/31dBZ/1c"}

**Console errors (13)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-at.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://www.nhc.noaa.gov/CurrentSurges.json' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Failed to load resource: the server responded with a status of 404 ()`
- `Access to fetch at 'https://www.nhc.noaa.gov/index-ep.xml' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`
- `Access to fetch at 'https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51' from origin 'https://capflyingfun.github.io' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- `Failed to load resource: net::ERR_FAILED`

**Failed requests (9)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/climo/reports/261224_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_ABORTED https://stormtracker-proxy.joshua-622.workers.dev/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_FAILED https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.metoc.navy.mil%2Fjtwc%2Frss%2Fjtwc.rss`
- `FAIL net::ERR_FAILED https://aviationweather.gov/api/data/metar?ids=&format=json&taf=false&hours=3&bbox=33.61,-84.51,35.61,-82.51`
- `FAIL net::ERR_ABORTED https://waterservices.usgs.gov/nwis/iv/?format=json&bBox=-84.0064,34.1073,-83.0064,35.1073&parameterCd=00065&siteStatus=active&siteType=ST`

![6725-highway-17-clarkesville-ga-30523-phone-00-landing.png](6725-highway-17-clarkesville-ga-30523-phone-00-landing.png)
![6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png](6725-highway-17-clarkesville-ga-30523-phone-01-suggestions.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-weather.png](6725-highway-17-clarkesville-ga-30523-phone-10-weather.png)
![6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png](6725-highway-17-clarkesville-ga-30523-phone-20-sonar-200mi.png)
![6725-highway-17-clarkesville-ga-30523-phone-stcmp.png](6725-highway-17-clarkesville-ga-30523-phone-stcmp.png)
![6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png](6725-highway-17-clarkesville-ga-30523-phone-21-sonar-card.png)
![6725-highway-17-clarkesville-ga-30523-phone-10-storms.png](6725-highway-17-clarkesville-ga-30523-phone-10-storms.png)

---
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51525107538 · ref claude/storm-tracker-lightning-api-ogdk1k @ d51dc65b63334bbe586a621c5dbe8999db58e4d8
