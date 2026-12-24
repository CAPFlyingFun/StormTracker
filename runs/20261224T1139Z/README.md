# StormTracker play-test

- target: **live** (https://capflyingfun.github.io/StormTracker/)
- started: 2026-12-24T11:38:34.688Z
- note: v8.02 storms tab check

## API checks

- **200** `https://api.weather.gov/alerts/active?event=Special%20Marine%20Warning,Severe%20Thunderstorm%20Warning,Tornado%20Warning,Special%20Weather%20Statement`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "@vocab": "https://api.weather.gov/ontology#" } ], "type": "FeatureCollection", "features": [ { "id": "https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.7d55fb`
- **200** `https://api.weather.gov/stations/KPNS/observations/latest`
  → `{ "@context": [ "https://geojson.org/geojson-ld/geojson-context.jsonld", { "@version": "1.1", "wx": "https://api.weather.gov/ontology#", "s": "https://schema.org/", "geo": "http://www.opengis.net/ont/geosparql#", "unit": "http://codes.wmo.int/common/unit/", "@vocab": "https://api.weather.gov/ontolog`

## 6725 Highway 17, Clarkesville, GA 30523 · phone

- state: `{"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":18082,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":29,"directMax":29,"sfcObs":{"kmh":16.588,"dir":245,"gustKmh":16.588,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798112331139,"lat":34.607286,"lon":-83.506403},"wind":[16.588,245],"cur":{"t":10.55,"feels":10.550000000000002,"rh":86,"p":1007.55,"cloud":100,"gust":16.588,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":43.83018333333333,"modelFields":[],"at":1798112331139}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 06:00 · model run time not provided","stormCount":4883,"version":"StormTracker v8.55"}`
- seconds to data: 20
- tapped suggestion: Toccoa Highway Clarkesville, Habersham County
- log: [Corfidi] mean 46°/91mph · LLJ 50°/35 · downwind(LINE) 46°/147 · upwind 44°/56
- radar scan finished
- startup screen gone
- log: [Pirate] next hour: Light rain for the hour. · cache miss
- log: [Pirate] minutes in/h: 0.0043 0.0049 0.0056 0.0061 0.0065 0.0070 0.0075 0.0081 0.0087 0.0093 0.0100 0.0108 0.0116 0.0110 0.0105 0.0100 0.0095 0.0090 0.0086 0.0081 0.0077 0.0074 0.0070 0.0077 0.0084 0.0093 0.0102 0.0112 0.0123 0.0135 0.0148 
- log: [LineMotion] rain itself (NEXRAD mosaic): 37°/80mph from 139 blocks, confidence 0.83 (not used)
- log: [ltg] WarPulse (shared): 6 live strikes (quota cost ?)
- log: [LineMotion] frames (NEXRAD mosaic): 37°/69mph median of 3 x 20-min pairs (37°/70@4792b, 86°/11@4563b, 38°/70@4909b)
- state {"lat":34.607286,"lon":-83.506403,"scanRadius":200,"rawScanPts":18082,"maxDbz":54,"radarSource":"nexrad","wxSource":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","pill":"🌧️ inbound","inboundMax":29,"directMax":29,"sfcObs":{"kmh":16.588,"dir":245,"gustKmh":16.588,"src":"KGVL+KAJR","distMi":29.623727318742777,"at":1798112331139,"lat":34.607286,"lon":-83.506403},"wind":[16.588,245],"cur":{"t":10.55,"feels":10.550000000000002,"rh":86,"p":1007.55,"cloud":100,"gust":16.588,"obs":{"src":"KGVL+KAJR","distMi":29.623727318742777,"ageMin":43.83018333333333,"modelFields":[],"at":1798112331139}},"hero":"Overcast | Measured · KGVL+KAJR · 30 mi · 44 min ago | Open-Meteo · downloaded under 1m · valid from 2026-12-24 06:00 · model run time not provided","stormCount":4883,"version":"StormTracker v8.55"}
- scan dump a: 18082 pts
- log: [STcmp] {"T":"51.0°","FL":"51.0 °F","RH":"86%","DP":"46.9 °F","W":"10.3 mph","D":"WSW (245°)","G":"None reported","TD":"16 DAYS swipe ← · tap a day Today 12/24 🌦️ 💧30% 62° 31° NW"}
- log: [STal] {"AL":[],"BAR":"☔ Heads up! Light rain moving toward you (up to 29 dBZ). First cell center ETA ⏱️56m:27s (~6:35 AM). Not dangerous, just wet. 🌂 · 🟡 8 near-miss (6-1"}
- log: [STaw] {"running":true,"ok":true,"lastCheckSec":27,"lastNewAlert":"2026-12-23T21:34:56.777Z","fastPush":true,"lastFastPush":null,"scanEveryMin":5}
- sonar card text saved (4159 chars)
- tab storms: {"active":"storms","vis":"page-storms","w":393,"desk":false}
- stations after retry window: {"src":"NWS·KGVL+AWC·KAJR [GFS+HRRR]","obs":true,"sfc":"KGVL+KAJR"}
- storms tab: {"pill":"🌧️ inbound","inboundMax":29,"inboundN":1,"directN":1,"directMax":29,"windows":"55-58m/29dBZ/1c"}

**Console errors (15)**
- `Failed to load resource: the server responded with a status of 404 ()`
- `Failed to load resource: the server responded with a status of 404 (Not Found)`
- `Failed to load resource: the server responded with a status of 404 ()`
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

**Failed requests (11)**
- `404 https://stormtracker-proxy.joshua-622.workers.dev/weather`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-at.xml`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/index-ep.xml`
- `404 https://www.spc.noaa.gov/climo/reports/261224_rpts_filtered.csv → <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"> <html> <head> <title>Storm Prediction Center: Page Not Found </title> <meta http-equiv=Content-Type content="text/html; charset=windows-1252"> <meta content="NCEP/SPC Web Team"`
- `FAIL net::ERR_FAILED https://www.nhc.noaa.gov/CurrentSurges.json`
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
run: https://github.com/CAPFlyingFun/StormTracker/actions/runs/51577039527 · ref claude/storm-tracker-lightning-api-ogdk1k @ a8846369f0958bea91bfad97a2c579ddb5773a6f
